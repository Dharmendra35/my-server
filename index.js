require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env | 3000;

app.get("/", (req, res) => {
  res.send("hello world");
});

app.get("/twitter", (req, res) => res.send("twitterdotcom"));

app.get("/login", (req, res) => {
  res.send("<h1>please enter the login details</h1>");
});
app.listen(process.env.PORT, () => {
  console.log(`example app is listening on port : ${PORT}`);
});
