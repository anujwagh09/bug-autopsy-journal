import mongoose from "mongoose";
import { normalizeTags, severities, validateTags } from "./bugValidation.js";

const bugSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required."],
      trim: true,
      minlength: [3, "Title must be at least 3 characters."],
      maxlength: [100, "Title cannot exceed 100 characters."],
    },
    symptom: {
      type: String,
      required: [true, "Symptom is required."],
      trim: true,
    },
    rootCause: {
      type: String,
      required: [true, "Root cause is required."],
      trim: true,
    },
    fix: {
      type: String,
      required: [true, "Fix is required."],
      trim: true,
    },
    tags: {
      type: [String],
      set: normalizeTags,
      default: [],
      validate: {
        validator(tags) {
          return validateTags(tags) === null;
        },
        message(props) {
          return validateTags(props.value) || "Invalid tags.";
        },
      },
    },
    severity: {
      type: String,
      enum: {
        values: severities,
        message: "Severity must be low, medium, or high.",
      },
      default: "medium",
    },
  },
  { timestamps: true }
);

const Bug = mongoose.model("Bug", bugSchema);

export default Bug;

