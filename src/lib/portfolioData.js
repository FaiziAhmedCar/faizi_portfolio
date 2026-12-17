import { getDb } from "./mongodb";
import { ensureSeeded } from "./seed";
import { normalizeCloudifyDoc } from "./cloudify";
import { myProjects, clientReviews, workExperiences } from "../constants";

function serialize(docs) {
  return docs.map((doc) =>
    normalizeCloudifyDoc({
      ...doc,
      _id: doc._id ? String(doc._id) : undefined,
      createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
      updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : undefined,
    })
  );
}

/**
 * Fetch portfolio data from MongoDB on the server, falling back to static constants.
 */
export async function getPortfolioData() {
  try {
    const db = await getDb();
    await ensureSeeded(db);

    const [projects, reviews, experiences] = await Promise.all([
      db.collection("projects").find({}).sort({ order: 1, createdAt: 1 }).toArray(),
      db.collection("reviews").find({}).sort({ order: 1, createdAt: 1 }).toArray(),
      db.collection("experiences").find({}).sort({ order: 1, createdAt: 1 }).toArray(),
    ]);

    return {
      projects: serialize(projects),
      reviews: serialize(reviews),
      experiences: serialize(experiences),
    };
  } catch (err) {
    console.error("getPortfolioData fallback:", err);
    return {
      projects: myProjects,
      reviews: clientReviews,
      experiences: workExperiences,
    };
  }
}
