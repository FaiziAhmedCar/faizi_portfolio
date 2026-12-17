import { NextResponse } from "next/server";
import { getDb } from "../../../lib/mongodb";
import { ensureSeeded } from "../../../lib/seed";
import { normalizeCloudifyDoc } from "../../../lib/cloudify";
import { myProjects, clientReviews, workExperiences } from "../../../constants";

export const dynamic = "force-dynamic";

function serializeDocs(docs) {
  return docs.map((doc) =>
    normalizeCloudifyDoc({
      ...doc,
      _id: doc._id ? String(doc._id) : undefined,
    })
  );
}

export async function GET() {
  try {
    const db = await getDb();
    await ensureSeeded(db);

    const [projects, reviews, experiences] = await Promise.all([
      db.collection("projects").find({}).sort({ order: 1, createdAt: 1 }).toArray(),
      db.collection("reviews").find({}).sort({ order: 1, createdAt: 1 }).toArray(),
      db.collection("experiences").find({}).sort({ order: 1, createdAt: 1 }).toArray(),
    ]);

    return NextResponse.json({
      projects: serializeDocs(projects),
      reviews: serializeDocs(reviews),
      experiences: serializeDocs(experiences),
    });
  } catch (err) {
    console.error("Portfolio GET fallback:", err);
    return NextResponse.json({
      projects: myProjects,
      reviews: clientReviews,
      experiences: workExperiences,
    });
  }
}
