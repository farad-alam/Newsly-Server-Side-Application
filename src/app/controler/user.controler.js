const express = require("express");
const mongoose = require("mongoose");
const User = require("../models/User");
const checkPremiumExpiry = require("../middlewares/checkPremiumExpiry");

const userRouter = express.Router();

// Response helper
const sendResponse = (res, status, success, message, data = null) => {
  res.status(status).json({
    success,
    message,
    data,
  });
};

// GET all users
userRouter.get("/", async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    sendResponse(res, 200, true, "Users fetched successfully", users);
  } catch (error) {
    sendResponse(res, 500, false, "Error fetching users", error.message);
  }
});

// GET user by ID
userRouter.get("/:id", checkPremiumExpiry , async (req, res) => {
  try {
    const user = await User.findOne({ fitebaseUserID : req.params.id});
    if (!user) return sendResponse(res, 404, false, "User not found");
    sendResponse(res, 200, true, "User fetched successfully", user);
  } catch (error) {
    sendResponse(res, 500, false, "Error fetching user", error.message);
  }
});

// CREATE a user
userRouter.post("/", async (req, res) => {
    console.log(req.body);
  try {
    const {
      name,
      email,
      photo,
      role,
      premiumStatus,
      premiumTaken,
      joinDate,
      fitebaseUserID,
    } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return sendResponse(res, 400, false, "Email already exists");

    const newUser = new User({
      name,
      email,
      photo,
      role,
      premiumStatus,
      premiumTaken,
      joinDate,
      fitebaseUserID,
    });

    await newUser.save();
    console.log(newUser);
    sendResponse(res, 201, true, "User created successfully", newUser);
  } catch (error) {
    sendResponse(res, 500, false, "Error creating user", error.message);
  }
});

// UPDATE a user
userRouter.put("/:id", async (req, res) => {
  try {
    const updates = req.body;
    const updatedUser = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    });

    if (!updatedUser) return sendResponse(res, 404, false, "User not found");

    sendResponse(res, 200, true, "User updated successfully", updatedUser);
  } catch (error) {
    console.log("----------------------------------------",error);
    sendResponse(res, 500, false, "Error updating user", error.message);
  }
});

// UPDATE  user premium status
userRouter.put("/premium/:id", async (req, res) => {
  try {
    const updates = req.body;
    // const { premiumStatus, premiumTaken } = req.body;
    const updatedUser = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    });

    if (!updatedUser) return sendResponse(res, 404, false, "User not found");

    sendResponse(res, 200, true, "User Primium status updated successfully", updatedUser);
  } catch (error) {
    sendResponse(res, 500, false, "Error updating premium user", error.message);
  }
});

// DELETE a user
userRouter.delete("/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) return sendResponse(res, 404, false, "User not found");

    sendResponse(res, 200, true, "User deleted successfully", deletedUser);
  } catch (error) {
    sendResponse(res, 500, false, "Error deleting user", error.message);
  }
});

module.exports = userRouter;
