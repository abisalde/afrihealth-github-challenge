exports.sourceNodes = async ({
  actions,
  createNodeId,
  createContentDigest,
}) => {
  const username = process.env.GITHUB_USERNAME;
  const token = process.env.GITHUB_TOKEN;
  if (!username || !token)
    throw new Error("GITHUB_USERNAME and GITHUB_TOKEN are required.");

  const request = async (query) => {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      signal: AbortSignal.timeout(30000),
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query, variables: { username } }),
    });
    const result = await response.json();
    if (!response.ok || result.errors || !result.data?.user) {
      throw new Error("Unable to load GitHub contribution calendars.");
    }
    return result.data.user;
  };

  const profile = await request(`query($username: String!) {
    user(login: $username) { contributionsCollection { contributionYears endedAt } }
  }`);
  const currentYear = new Date(
    profile.contributionsCollection.endedAt,
  ).getUTCFullYear();
  const years = [
    ...new Set([
      currentYear,
      ...profile.contributionsCollection.contributionYears,
    ]),
  ];
  for (const year of years) {
    const result = await request(`query($username: String!) {
      user(login: $username) {
        contributionsCollection(from: "${year}-01-01T00:00:00Z", to: "${year}-12-31T23:59:59Z") {
          contributionCalendar {
            totalContributions
            weeks { contributionDays { contributionCount date weekday } }
          }
        }
      }
    }`);
    const calendar = {
      year,
      ...result.contributionsCollection.contributionCalendar,
    };
    actions.createNode({
      ...calendar,
      id: createNodeId(`contributions-${username}-${year}`),
      parent: null,
      children: [],
      internal: {
        type: "ContributionYear",
        contentDigest: createContentDigest(calendar),
      },
    });
  }
};
