const { githubQueryData } = require("./src/utils/API");
const dotenv = require("dotenv");
dotenv.config({ quiet: true });

module.exports = {
  siteMetadata: {
    siteUrl: "https://githubgraphql.abisalde.dev",
    title: "GitHub GraphQL Profile",
    description:
      "Repositories and yearly contributions from GitHub's GraphQL API",
    author: `Isaiah Abiodun`,
    twitterUsername: "@abisalde",
    image: "https://githubgraphql.abisalde.dev/graphql.png",
  },
  plugins: [
    "gatsby-plugin-styled-components",
    "gatsby-plugin-image",
    "gatsby-plugin-react-helmet",
    "gatsby-plugin-sharp",
    "gatsby-transformer-sharp",
    "gatsby-plugin-netlify",
    {
      resolve: "gatsby-source-filesystem",
      options: {
        name: "images",
        path: "./src/assets/images",
      },
      __key: "images",
    },
    {
      resolve: `gatsby-source-github-api`,
      options: {
        token: process.env.GITHUB_TOKEN,
        graphQLQuery: githubQueryData,
        variables: { username: process.env.GITHUB_USERNAME },
      },
    },
  ],
};
