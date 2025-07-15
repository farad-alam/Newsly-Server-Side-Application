// models/Publisher.js
const mongoose = require("mongoose");

const publisherSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    logo: {
      type: String,
      required: true
    },
  },
  { timestamps: true }
);
const Publisher = mongoose.model("Publisher", publisherSchema);
module.exports = Publisher
