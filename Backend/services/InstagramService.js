const Instagram = require('instagram-web-api');

let client;

async function getInstagramAnalytics(userId) {
  // Replace with actual login data per user or token storage logic
  if (!client) {
    client = new Instagram({ username: process.env.IG_USERNAME, password: process.env.IG_PASSWORD });
    await client.login();
  }

  const insights = await client.getInsights();
  const followers = await client.getFollowers();

  return {
    followers: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr'],
      data: [followers.count || 0, 120, 130, 150],
    },
    engagement: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr'],
      data: [insights.engagement || 0, 2.5, 3.1, 4.0],
    },
  };
}

module.exports = {
  getInstagramAnalytics,
};