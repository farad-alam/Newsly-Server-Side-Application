// models/Article.js
const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    image: {
      type: String,
    },
    publisher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Publisher",
      required: true,
    },
    description: {
      type: String,
    },
    longDescription: {
      type: String,
    },
    tags: {
      type: [String],
    },
    isPremium: {
      type: Boolean,
      default: false,
    },
    publishedDate: {
      type: Date,
    },
    readTime: {
      type: String,
    },
    viewCount: {
      type: Number,
      default: 0,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);
const Article = mongoose.model("Article", articleSchema);
module.exports = Article;
