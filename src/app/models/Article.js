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
      default: Date.now,
    },
    readTime: {
      type: String,
      default: 12,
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
    declineReson: {
      type: String,
    },
  },
  { timestamps: true }
);
const Article = mongoose.model("Article", articleSchema);
module.exports = Article;
