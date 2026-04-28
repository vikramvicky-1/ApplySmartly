import mongoose from "mongoose";

const templateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  thumbnail: String,
  htmlStructure: { type: String, required: true }, // handlesbars or html template
  css: String,
  isPremium: { type: Boolean, default: false }
}, { timestamps: true });

const Template = mongoose.model("Template", templateSchema);
export default Template;
