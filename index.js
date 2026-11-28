const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Article = require("./models/Article");
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  console.error("Missing MONGODB_URI environment variable.");
  process.exit(1);
}

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB: ", err);
  });

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/sum/:a/:b", (req, res) => {
  res.send("Sum: " + (Number(req.params.a) + Number(req.params.b)));
});

app.get("/sayHello", (req, res) => {
  res.send("Hello " + req.body.name);
});

app.get("/file", (req, res) => {
  res.render("file.ejs", {
    name: "document",
  });
});

app.get("/articles", async (req, res) => {
  const articles = await Article.find();
  if (articles.length === 0) {
    res.send("No articles found");
    return;
  }
  res.render("articles.ejs", { articles });
});

app.get("/article/:id", async (req, res) => {
  const article = await Article.findById(req.params.id);
  if (!article) {
    res.send("No article found");
    return;
  }
  res.render("article.ejs", { article });
});

app.post("/addArticle", async (req, res) => {
  const newArticle = new Article({
    title: req.body.title,
    content: req.body.content,
    author: req.body.author,
    date: new Date(),
  });
  try {
    await newArticle.save();
    res.redirect("/articles");
  } catch (err) {
    console.error("Error saving article: ", err);
    res.status(500).send("Error saving article");
  }
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});

module.exports = app;
