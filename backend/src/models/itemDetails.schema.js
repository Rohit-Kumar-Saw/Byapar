import mongoose from "mongoose";

export const itemDetailsSchema = new mongoose.Schema({
  itemType: {
    type: String,
    enum: ["Product", "Services"],
    default: "Services",
  },
  category: {
    type: String,
    required: [true, "Category is required"],
  },
  itemName
});
