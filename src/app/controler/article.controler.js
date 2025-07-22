const express = require("express");
const Article = require("../models/Article");
const checkPremiumExpiry = require("../middlewares/checkPremiumExpiry");

const articleRouter = express.Router();

// Helper to format API responses
const sendResponse = (res, status, success, message, data = null) => {
  res.status(status).json({ success, message, data });
};



//  GET approve articles with optional filters
articleRouter.get("/", async (req, res) => {
  try {
    const { publisher, tag, search } = req.query;
    // console.log("Query here",req.query);

    // Build dynamic filter
    const filter = {
      status: "approved",
    };

    if (publisher && publisher !== "All") {
      filter.publisher = publisher;
    }

    if (tag) {
      filter.tags = { $in: tag.split(",") };
    }

    if (search) {
      filter.title = { $regex: search, $options: "i" }; // case-insensitive
    }
   
    // console.log("filter here",filter);
    const articles = await Article.find(filter)
      .populate("publisher", "name logo")
      .populate("author", "name email photo")
      .sort({ createdAt: -1 });

    sendResponse(res, 200, true, "Articles fetched successfully", articles);
  } catch (error) {
    sendResponse(res, 500, false, "Error fetching articles", error.message);
  }
});


// Get all Articles
articleRouter.get("/all", async (req, res) => {
  try {

    // console.log("filter here",filter);
    const articles = await Article.find()
      .populate("publisher", "name logo")
      .populate("author", "name email photo")
      .sort({ createdAt: -1 });

    sendResponse(res, 200, true, "Articles fetched successfully", articles);
  } catch (error) {
    sendResponse(res, 500, false, "Error fetching articles", error.message);
  }
});


// GET article by ID
articleRouter.get("/:id" , async (req, res) => {
  try {
    const article = await Article.findById(req.params.id)
      .populate("publisher", "name logo")
      .populate("author", "name email");

    if (!article) return sendResponse(res, 404, false, "Article not found");
    sendResponse(res, 200, true, "Article fetched successfully", article);
  } catch (error) {
    sendResponse(res, 500, false, "Error fetching article", error.message);
  }
});


// GET article by User ID
articleRouter.get("/byuser/:id", async (req, res) => {
  try {
    const article = await Article.find({ author: req.params.id })
      .populate("publisher", "name logo")
      .populate("author", "name email");

    if (!article) return sendResponse(res, 404, false, "Article not found");
    sendResponse(res, 200, true, "Article fetched successfully", article);
  } catch (error) {
    sendResponse(res, 500, false, "Error fetching article", error.message);
  }
});


// CREATE a new article
articleRouter.post("/", async (req, res) => {
  try {
    const { title, image, publisher, description, tags, author } = req.body;

    const newArticle = new Article({
      title,
      image,
      publisher,
      description,
      // longDescription,
      tags,
      author,
    });

    await newArticle.save();
    console.log(newArticle);
    sendResponse(res, 201, true, "Article created successfully", newArticle);
  } catch (error) {
    sendResponse(res, 500, false, "Error creating article", error.message);
  }
});

// UPDATE an article
articleRouter.put("/:id", async (req, res) => {
  try {
    const updates = req.body;

    const updatedArticle = await Article.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
      }
    )
      .populate("publisher", "name logo")
      .populate("author", "name email");

    if (!updatedArticle)
      return sendResponse(res, 404, false, "Article not found");

    sendResponse(
      res,
      200,
      true,
      "Article updated successfully",
      updatedArticle
    );
  } catch (error) {
    sendResponse(res, 500, false, "Error updating article", error.message);
  }
});

// UPDATE viewCOunt of article
articleRouter.put("/viewcount/:id", async (req, res) => {
  try {
    const updatedArticleViewCount = await Article.findByIdAndUpdate(
      req.params.id,
      {
        $inc: { viewCount: 1 },
      },
      {
        new: true,
      }
    )
      .populate("publisher", "name logo")
      .populate("author", "name email");

    if (!updatedArticleViewCount)
      return sendResponse(res, 404, false, "Article not found");

    sendResponse(
      res,
      200,
      true,
      "Article View Count updated successfully",
      updatedArticleViewCount
    );
  } catch (error) {
    sendResponse(
      res,
      500,
      false,
      "Error updating View Count of article",
      error.message
    );
  }
});

// DELETE an article
articleRouter.delete("/:id", async (req, res) => {
  try {
    const deleted = await Article.findByIdAndDelete(req.params.id);
    if (!deleted) return sendResponse(res, 404, false, "Article not found");

    sendResponse(res, 200, true, "Article deleted successfully", deleted);
  } catch (error) {
    sendResponse(res, 500, false, "Error deleting article", error.message);
  }
});

module.exports = articleRouter;
