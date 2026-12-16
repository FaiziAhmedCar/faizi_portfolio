import { getDb } from "../src/lib/mongodb.js";
import { ensureSeeded } from "../src/lib/seed.js";

async function main() {
  const db = await getDb();
  await ensureSeeded(db);
  const counts = {
    admins: await db.collection("admins").countDocuments(),
    projects: await db.collection("projects").countDocuments(),
    reviews: await db.collection("reviews").countDocuments(),
    experiences: await db.collection("experiences").countDocuments(),
    contacts: await db.collection("contacts").countDocuments(),
  };
  console.log("Seeded MongoDB counts:", JSON.stringify(counts));
  process.exit(0);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
