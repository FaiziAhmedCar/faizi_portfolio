import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "./mongodb";
import { getAdminSession } from "./auth";
import { ensureSeeded } from "./seed";
import { normalizeCloudifyDoc } from "./cloudify";

/**
 * Shared admin CRUD handler for portfolio MongoDB collections.
 */
export async function handleAdminCollection(request, collectionName) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = await getDb();
    await ensureSeeded(db);
    const col = db.collection(collectionName);
    const method = request.method;

    if (method === "GET") {
      const items = await col.find({}).sort({ order: 1, createdAt: 1 }).toArray();
      return NextResponse.json({
        items: items.map((doc) =>
          normalizeCloudifyDoc({ ...doc, _id: String(doc._id) })
        ),
      });
    }

    if (method === "POST") {
      const body = await request.json();
      const { _id, ...payload } = body;
      const count = await col.countDocuments();
      const doc = {
        ...payload,
        order: typeof payload.order === "number" ? payload.order : count + 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      const result = await col.insertOne(doc);
      return NextResponse.json(
        { item: normalizeCloudifyDoc({ ...doc, _id: String(result.insertedId) }) },
        { status: 201 }
      );
    }

    if (method === "PUT") {
      const body = await request.json();
      const { _id, createdAt, ...updates } = body;
      if (!_id || !ObjectId.isValid(_id)) {
        return NextResponse.json({ error: "Invalid _id." }, { status: 400 });
      }
      await col.updateOne(
        { _id: new ObjectId(_id) },
        { $set: { ...updates, updatedAt: new Date() } }
      );
      const updated = await col.findOne({ _id: new ObjectId(_id) });
      return NextResponse.json({
        item: updated
          ? normalizeCloudifyDoc({ ...updated, _id: String(updated._id) })
          : null,
      });
    }

    if (method === "DELETE") {
      const { searchParams } = new URL(request.url);
      const id = searchParams.get("id");
      if (!id || !ObjectId.isValid(id)) {
        return NextResponse.json({ error: "Invalid id." }, { status: 400 });
      }
      await col.deleteOne({ _id: new ObjectId(id) });
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  } catch (err) {
    console.error(`Admin ${collectionName} ${request.method} error:`, err);
    return NextResponse.json(
      { error: `Failed to process ${collectionName}.` },
      { status: 500 }
    );
  }
}
