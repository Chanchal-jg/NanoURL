import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  const body = await request.json();
  const client = await clientPromise;
  const db = client.db("nanoURL");
  const collection = db.collection("url");

  //Check if the short url exist
  const doc = await collection.findOne({ shortUrl: body.shortUrl });
  if (doc) {
    return Response.json({
      success: false,
      error: true,
      message: "URL already exist",
    });
  }

  const result = await collection.insertOne({
    url: body.url,
    shortUrl: body.shortUrl,
  });

  return Response.json({
    success: true,
    error: false,
    message: "URL generated successfully",
  });
}
