const express = require("express");
const Publisher = require("../models/Publisher");

const publisherRouter = express.Router();

// Helper for standard responses
const sendResponse = (res, status, success, message, data = null) => {
  res.status(status).json({
    success,
    message,
    data,
  });
};

// GET all publishers
publisherRouter.get("/", async (req, res) => {
  try {
    const publishers = await Publisher.find().sort({ createdAt: -1 });
    sendResponse(res, 200, true, "Publishers fetched successfully", publishers);
  } catch (error) {
    sendResponse(res, 500, false, "Error fetching publishers", error.message);
  }
});

// GET single publisher by ID
publisherRouter.get("/:id", async (req, res) => {
  try {
    const publisher = await Publisher.findById(req.params.id);
    if (!publisher) return sendResponse(res, 404, false, "Publisher not found");

    sendResponse(res, 200, true, "Publisher fetched successfully", publisher);
  } catch (error) {
    sendResponse(res, 500, false, "Error fetching publisher", error.message);
  }
});

// CREATE a new publisher
publisherRouter.post("/", async (req, res) => {
  try {
    const { name, logo } = req.body;

    const existing = await Publisher.findOne({ name });
    if (existing)
      return sendResponse(res, 400, false, "Publisher name already exists");

    const newPublisher = new Publisher({ name, logo });
    await newPublisher.save();

    sendResponse(
      res,
      201,
      true,
      "Publisher created successfully",
      newPublisher
    );
  } catch (error) {
    sendResponse(res, 500, false, "Error creating publisher", error.message);
  }
});

// UPDATE a publisher
publisherRouter.put("/:id", async (req, res) => {
  try {
    const updates = req.body;
    const updated = await Publisher.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    });

    if (!updated) return sendResponse(res, 404, false, "Publisher not found");

    sendResponse(res, 200, true, "Publisher updated successfully", updated);
  } catch (error) {
    sendResponse(res, 500, false, "Error updating publisher", error.message);
  }
});

// DELETE a publisher
publisherRouter.delete("/:id", async (req, res) => {
  try {
    const deleted = await Publisher.findByIdAndDelete(req.params.id);

    if (!deleted) return sendResponse(res, 404, false, "Publisher not found");

    sendResponse(res, 200, true, "Publisher deleted successfully", deleted);
  } catch (error) {
    sendResponse(res, 500, false, "Error deleting publisher", error.message);
  }
});

module.exports = publisherRouter;
