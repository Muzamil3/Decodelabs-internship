const { CATEGORIES } = require("../data/providers");

const CATEGORY_IDS = CATEGORIES.map((c) => c.id);
const PHONE_REGEX = /^\+?[0-9]{10,15}$/;

/**
 * Validates the body of POST /api/providers
 * "Never trust the client" — every field is re-checked on the server,
 * even though the frontend form already validates it.
 */
function validateProvider(req, res, next) {
  const errors = [];
  const { name, category, area, bio, phone, tags } = req.body;

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    errors.push("name is required and must be at least 2 characters.");
  }

  if (!category || !CATEGORY_IDS.includes(category)) {
    errors.push(`category is required and must be one of: ${CATEGORY_IDS.join(", ")}.`);
  }

  if (!area || typeof area !== "string" || area.trim().length < 2) {
    errors.push("area is required.");
  }

  if (!bio || typeof bio !== "string" || bio.trim().length < 10) {
    errors.push("bio is required and must be at least 10 characters.");
  }

  if (!phone || !PHONE_REGEX.test(phone)) {
    errors.push("phone is required and must be a valid 10-15 digit number (optionally starting with +).");
  }

  if (tags !== undefined && !Array.isArray(tags)) {
    errors.push("tags, if provided, must be an array of strings.");
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  next();
}

/**
 * Validates the body of POST /api/enquiries
 */
function validateEnquiry(req, res, next) {
  const errors = [];
  const { providerId, name, phone, message } = req.body;

  if (providerId === undefined || Number.isNaN(Number(providerId))) {
    errors.push("providerId is required and must be a number.");
  }

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    errors.push("name is required.");
  }

  if (!phone || !PHONE_REGEX.test(phone)) {
    errors.push("phone is required and must be a valid 10-15 digit number.");
  }

  if (!message || typeof message !== "string" || message.trim().length < 5) {
    errors.push("message is required and must be at least 5 characters.");
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  next();
}

module.exports = { validateProvider, validateEnquiry };
