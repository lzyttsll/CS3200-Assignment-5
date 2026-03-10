ieeevis2020 Tweets – MongoDB Queries
Node.js scripts that query and transform the ieeevis2020 tweets dataset loaded into MongoDB

# After downloading and unzipping ieeevis2020Tweets.dump.bz2:
mongoimport -h localhost:27017 -d ieeevisTweets -c tweet --file ieeevis2020Tweets.dump

# Install dependencies 
npm install

# Run queries
npm run q1
npm run q2
npm run q3
npm run q4
npm run q5

# Queries
Query 1: counts tweets that are neither retweets nor replies
Query 2: top 10 users by follower count
Query 3: most mentioned user
Query 4: top 10 by average retweets, among users who tweeted more than 3 times
Query 5: separates users into their own collection and replaces embedded user objects with a user_id reference

# Queries and Results
Query 1: Tweets that are NOT retweets or replies: 1117
Query 2: Top 10 screen_names by followers:
  1. @MSFTResearch — 513,811 followers
  2. @darenw — 80,358 followers
  3. @ComputerSociety — 57,455 followers
  4. @AlbertoCairo — 57,407 followers
  5. @visualisingdata — 50,158 followers
  6. @RealGeneKim — 49,293 followers
  7. @dataandme — 45,659 followers
  8. @siggraph — 38,562 followers
  9. @huggingface — 31,273 followers
  10. @WorldProfessor — 29,717 followers
Query 3: Most prolific tweeter: @tmrhyne with 156 tweets
Query 4: Top 10 by average retweets (>3 tweets authored):
  1. @DamonCrockett — avg retweets: 16.8 (5 tweets)
  2. @antarcticdesign — avg retweets: 14 (4 tweets)
  3. @mjskay — avg retweets: 13.83 (6 tweets)
  4. @AlbertoCairo — avg retweets: 13.71 (7 tweets)
  5. @chadstolper — avg retweets: 13.5 (4 tweets)
  6. @miskaknapek — avg retweets: 12.86 (7 tweets)
  7. @SlaveSocieties — avg retweets: 12.57 (7 tweets)
  8. @domoritz — avg retweets: 12.5 (4 tweets)
  9. @flekschas — avg retweets: 12.29 (7 tweets)
  10. @KadekASatriadi — avg retweets: 12 (4 tweets)
Query 5:
 users collection created — 1135 unique users
 tweets_only collection created — 3325 tweets

Sample lookup (tweets_only ⟶ users):
  tweet _id: 69b052df66369aab3548bce1 | user_id: 242904917 | @sgeoviz (Sarah Goodwin)
  tweet _id: 69b052df66369aab3548bce2 | user_id: 1276058041389953024 | @datasciencebot_ (The Data Science Bot)
  tweet _id: 69b052df66369aab3548bce3 | user_id: 1679260675 | @ClausWilke (Claus Wilke)

AI Disclosure:
1. Claude Sonnet 4.6 was used to help create the README.md.
Prompt 1: Provide me a guideline of what should be included in a README and generate query results for me based on my terminal outputs for Query1.js, Query2.js, Query3.js, Query4.js, and Query5.js.
2. Claude Sonnet 4.6 was used to help me unzip the file. 
Prompt 2: Help me unzip this file  https://johnguerra.co/viz/influentials/ieeevis2020/ieeevis2020Tweets.dump.bz2 using the Mac terminal and provide necessary instructions to download Homebrew if needed.
3. Claude Sonnet 4.6 was used to help me in some parts of Query 4.
Prompt 3: Why do we filter out retweets in Query 4 before calculating average retweets?  

