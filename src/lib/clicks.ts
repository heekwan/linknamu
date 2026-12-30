import { MongoClient } from "mongodb";

let client: MongoClient | undefined;

/** 링크의 클릭 수를 1 올린다. MONGODB_URI가 없으면 아무것도 하지 않는다. */
export async function recordClick(id: string) {
  const uri = process.env.MONGODB_URI;
  if (!uri) return;

  client ??= new MongoClient(uri, { serverSelectionTimeoutMS: 3000 });
  await client
    .db("linknamu")
    .collection<{ _id: string; count: number }>("clicks")
    .updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });
}
