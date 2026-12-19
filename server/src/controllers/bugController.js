import mongoose from "mongoose";
import Bug from "../models/Bug.js";
import { escapeRegex } from "../utils/search.js";

function assertValidId(id) {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error("Bug ID is malformed.");
    error.status = 400;
    throw error;
  }
}

export async function listBugs(req, res) {
  const { q, tag, severity } = req.query;
  const filter = {};
if ([q, tag, severity].some(
    (v) => v !== undefined && typeof v !== "string"
)) {
    return res.status(400).json({
        message: "Query parameters must be single values."
    });
}
  if (severity) {
    if (!["low", "medium", "high"].includes(severity)) {
      return res.status(400).json({ message: "Severity must be low, medium, or high." });
    }
    filter.severity = severity;
  }

  if (tag) filter.tags = tag.trim().toLowerCase();
  if (q) {
    const search = new RegExp(escapeRegex(q), "i");
    filter.$or = ["title", "symptom", "rootCause", "fix"].map((field) => ({
      [field]: search,
    }));
  }

  const bugs = await Bug.find(filter).sort({ updatedAt: -1 });
  res.json(bugs);
}

export async function getBug(req, res) {
  assertValidId(req.params.id);
  const bug = await Bug.findById(req.params.id);
  if (!bug) return res.status(404).json({ message: "Bug not found." });
  res.json(bug);
}

export async function createBug(req, res) {
  const bug = await Bug.create(req.body);
  res.status(201).json(bug);
}

export async function updateBug(req, res) {
  assertValidId(req.params.id);
  const bug = await Bug.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!bug) return res.status(404).json({ message: "Bug not found." });
  res.json(bug);
}

export async function deleteBug(req, res) {
  assertValidId(req.params.id);
  const bug = await Bug.findByIdAndDelete(req.params.id);
  if (!bug) return res.status(404).json({ message: "Bug not found." });
  res.status(204).end();
}

export async function getBugStats(_req, res) {
  const [total, severityCounts, tagCounts] = await Promise.all([
    Bug.countDocuments(),
    Bug.aggregate([{ $group: { _id: "$severity", count: { $sum: 1 } } }]),
    Bug.aggregate([
      { $unwind: "$tags" },
      { $group: { _id: "$tags", count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]),
  ]);

  const bySeverity = { low: 0, medium: 0, high: 0 };
  for (const item of severityCounts) bySeverity[item._id] = item.count;
  const byTag = Object.fromEntries(tagCounts.map(({ _id, count }) => [_id, count]));
  res.json({ total, bySeverity, byTag });
}
