// Models/Link.js
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const { v4: uuidv4 } = require("uuid");

const linkSchema = new Schema(
  {
    id: {
      type: String,
      default: uuidv4,
      unique: true,
      index: true,
    },
    siteUrl: {
      type: String,
      required: true,
      match: [/^https?:\/\/[^\s$.?#].[^\s]*$/, "Please use a valid URL"],
    },
    title: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    coverImage: {
      type: String,
      required: false,
    },
    description: {
      type: String,
      required: false,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true, }
);

const Link = mongoose.model("Link", linkSchema);
module.exports = Link;
