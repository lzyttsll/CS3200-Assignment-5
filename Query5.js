const { MongoClient } = require("mongodb");

const URI = "mongodb://localhost:27017";
const DB   = "ieeevisTweets";

async function main() {
  const client = new MongoClient(URI);
  try {
    await client.connect();
    const db = client.db(DB);

    const tweetCol     = db.collection("tweet");
    const userCol      = db.collection("users");
    const tweetsOnlyCol = db.collection("tweets_only");

    // ── Step 1: Drop target collections so the script is re-runnable ──────────
    await userCol.drop().catch(() => {});        // ignore "ns not found"
    await tweetsOnlyCol.drop().catch(() => {});

    // ── Step 2: Build the users collection ────────────────────────────────────
    // Use an aggregation to get one doc per unique user.id, then $out to a new collection.
    await tweetCol.aggregate([
      {
        $group: {
          _id: "$user.id",                 // deduplicate by numeric user id
          // $first picks the user object from the first tweet seen for this user
          user: { $first: "$user" },
        },
      },
      {
        $replaceRoot: { newRoot: "$user" }, // promote the user sub-doc to the root
      },
      {
        // Rename the Twitter "id" field to "_id" so Mongo uses it as the PK
        $addFields: { _id: "$id" },
      },
      { $out: "users" },                   // write results into the "users" collection
    ]).toArray();                           // toArray() triggers execution

    const userCount = await userCol.countDocuments();
    console.log(`✔  users collection created — ${userCount} unique users`);

    // ── Step 3: Build the tweets_only collection ───────────────────────────────
    // Copy every tweet, swap the full user object for a lightweight user_id field.
    await tweetCol.aggregate([
      {
        $addFields: {
          user_id: "$user.id",   // reference to users._id
        },
      },
      {
        $unset: "user",          // drop the embedded user object
      },
      { $out: "tweets_only" },
    ]).toArray();

    const tweetCount = await tweetsOnlyCol.countDocuments();
    console.log(`✔  tweets_only collection created — ${tweetCount} tweets`);

    // ── Step 4: Verification — join the two collections and show 3 samples ────
    console.log("\nSample lookup (tweets_only ⟶ users):");
    const samples = await tweetsOnlyCol.aggregate([
      { $limit: 3 },
      {
        $lookup: {
          from:         "users",
          localField:   "user_id",
          foreignField: "_id",
          as:           "user_info",
        },
      },
      { $unwind: "$user_info" },
      {
        $project: {
          _id:                  1,
          text:                 1,
          user_id:              1,
          "user_info.screen_name": 1,
          "user_info.name":        1,
        },
      },
    ]).toArray();

    samples.forEach((t) =>
      console.log(
        `  tweet _id: ${t._id} | user_id: ${t.user_id} ` +
        `| @${t.user_info.screen_name} (${t.user_info.name})`
      )
    );

  } finally {
    await client.close();
  }
}

main().catch(console.error);
