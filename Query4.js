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
      // 1. Group by user; accumulate tweet count and average retweet_count
      {
        $group: {
          _id:            "$user.screen_name",
          tweet_count:    { $sum: 1 },
          avg_retweets:   { $avg: "$retweet_count" },
        },
      },
      // 2. Keep only users who tweeted more than 3 times
      { $match: { tweet_count: { $gt: 3 } } },
      // 3. Sort by average retweets descending
      { $sort: { avg_retweets: -1 } },
      // 4. Top 10 only
      { $limit: 10 },
      // 5. Round avg for readability
      {
        $project: {
          _id:          0,
          screen_name:  "$_id",
          tweet_count:  1,
          avg_retweets: { $round: ["$avg_retweets", 2] },
        },
      },
    ]).toArray();

    console.log("Top 10 by average retweets (>3 tweets authored):");
    results.forEach((u, i) =>
      console.log(
        `  ${i + 1}. @${u.screen_name} — avg retweets: ${u.avg_retweets} (${u.tweet_count} tweets)`
      )
    );
  } finally {
    await client.close();
  }
}

main().catch(console.error);
