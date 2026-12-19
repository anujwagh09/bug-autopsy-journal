export const severities = ["low", "medium", "high"];

export function normalizeTags(tags) {
  if (!Array.isArray(tags)) return tags;

  return tags
    .map((tag) => String(tag).trim().toLowerCase())
    .filter((tag) => tag.length > 0);
}

export function validateTags(tags = []) {
  if (!Array.isArray(tags)) {
    return "Tags must be an array.";
  }

  const normalizedTags = normalizeTags(tags);
  if (normalizedTags.length > 5) {
    return "A bug can have at most 5 tags.";
  }
  if (new Set(normalizedTags).size !== normalizedTags.length) {
    return "Tags must not contain duplicates.";
  }

  return null;
}

