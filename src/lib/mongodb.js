import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "faizi_portfolio";

let clientPromise;

function getClientPromise() {
  if (!uri) {
    throw new Error("MONGODB_URI is not defined in environment variables.");
  }
  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      const client = new MongoClient(uri);
      global._mongoClientPromise = client.connect();
    }
    return global._mongoClientPromise;
  }
  if (!clientPromise) {
    const client = new MongoClient(uri);
    clientPromise = client.connect();
  }
  return clientPromise;
}

/**
 * Connect and return the configured MongoDB database instance.
 */
export async function getDb() {
  const client = await getClientPromise();
  return client.db(dbName);
}
