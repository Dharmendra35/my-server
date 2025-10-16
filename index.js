require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env | 3000;

const githubData = {
  login: "Dharmendra35",
  id: 157743426,
  node_id: "U_kgDOCWb5Qg",
  avatar_url: "https://avatars.githubusercontent.com/u/157743426?v=4",
  gravatar_id: "",
  url: "https://api.github.com/users/Dharmendra35",
  html_url: "https://github.com/Dharmendra35",
  followers_url: "https://api.github.com/users/Dharmendra35/followers",
  following_url:
    "https://api.github.com/users/Dharmendra35/following{/other_user}",
  gists_url: "https://api.github.com/users/Dharmendra35/gists{/gist_id}",
  starred_url:
    "https://api.github.com/users/Dharmendra35/starred{/owner}{/repo}",
  subscriptions_url: "https://api.github.com/users/Dharmendra35/subscriptions",
  organizations_url: "https://api.github.com/users/Dharmendra35/orgs",
  repos_url: "https://api.github.com/users/Dharmendra35/repos",
  events_url: "https://api.github.com/users/Dharmendra35/events{/privacy}",
  received_events_url:
    "https://api.github.com/users/Dharmendra35/received_events",
  type: "User",
  user_view_type: "public",
  site_admin: false,
  name: "Dharmendra Kumar",
  company: null,
  blog: "",
  location: null,
  email: null,
  hireable: null,
  bio: "NIT Agartala\r\n",
  twitter_username: null,
  public_repos: 19,
  public_gists: 0,
  followers: 0,
  following: 0,
  created_at: "2024-01-25T18:54:43Z",
  updated_at: "2025-10-03T05:41:55Z",
};

app.get("/", (req, res) => {
  res.send("hello world");
});

app.get("/twitter", (req, res) => res.send("twitterdotcom"));

app.get("/login", (req, res) => {
  res.send("<h1>please enter the login details</h1>");
});

app.get("/github", (req, res) => {
  res.json(githubData);
});
app.listen(process.env.PORT, () => {
  console.log(`example app is listening on port : ${PORT}`);
});
