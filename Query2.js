const { MongoClient } = require("mongodb");

const URI = "mongodb://localhost:27017";
const DB   = "ieeevisTweets";
const COL  = "tweet";

async function main() {
  const client = new MongoClient(URI);
  try {
    await client.connect();
    const collection = client.db(DB).collection(COL);

    const results = await collection.aggregate([
      // 1. Group by user id, keep the screen_name and max follower count
      {
        $group: {
          _id:             "$user.id",
          screen_name:     { $first: "$user.screen_name" },
          followers_count: { $max:   "$user.followers_count" },
        },
      },
      // 2. Sort by followers descending
      { $sort: { followers_count: -1 } },
      // 3. Keep only the top 10
      { $limit: 10 },
      // 4. Clean up the output shape
      {
        $project: {
          _id:             0,
          screen_name:     1,
          followers_count: 1,
        },
      },
    ]).toArray();

    console.log("Top 10 screen_names by followers:");
    results.forEach((u, i) =>
      console.log(`  ${i + 1}. @${u.screen_name} — ${u.followers_count.toLocaleString()} followers`)
    );
  } finally {
    await client.close();
  }
}

main().catch(console.error);
