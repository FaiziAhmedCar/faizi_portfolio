import { myProjects, clientReviews, workExperiences } from "../constants/index.js";
import { hashPassword } from "./password.js";

const DEFAULT_ADMIN_EMAIL =
  process.env.ADMIN_EMAIL || "faiziahmedcar@gmail.com";
const DEFAULT_ADMIN_PASSWORD =
  process.env.ADMIN_PASSWORD || "Carnage@619269";

/**
 * Idempotently seed admin user and initial portfolio collections.
 */
export async function ensureSeeded(db) {
  const now = new Date();

  const adminsCol = db.collection("admins");
  const existingAdmin = await adminsCol.findOne({ email: DEFAULT_ADMIN_EMAIL });
  if (!existingAdmin) {
    await adminsCol.insertOne({
      email: DEFAULT_ADMIN_EMAIL,
      passwordHash: hashPassword(DEFAULT_ADMIN_PASSWORD),
      role: "admin",
      createdAt: now,
    });
  }

  const projectsCol = db.collection("projects");
  if ((await projectsCol.countDocuments()) === 0) {
    await projectsCol.insertMany(
      myProjects.map((proj, index) => ({
        ...proj,
        order: index + 1,
        createdAt: now,
      }))
    );
  }

  const reviewsCol = db.collection("reviews");
  if ((await reviewsCol.countDocuments()) === 0) {
    await reviewsCol.insertMany(
      clientReviews.map((rev, index) => ({
        ...rev,
        order: index + 1,
        createdAt: now,
      }))
    );
  }

  const experiencesCol = db.collection("experiences");
  if ((await experiencesCol.countDocuments()) === 0) {
    await experiencesCol.insertMany(
      workExperiences.map((exp, index) => ({
        ...exp,
        order: index + 1,
        createdAt: now,
      }))
    );
  }
}
