const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema({
  title: String,
  content: String,
  author: String,
  date: Date,
});

const Article = mongoose.model("Article", articleSchema);

module.exports = Article;
