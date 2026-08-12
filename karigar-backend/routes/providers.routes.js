const express = require("express");
const router = express.Router();

const {
  getAllProviders,
  getProviderById,
  createProvider,
  getCategories
} = require("../controllers/providers.controller");
const { validateProvider } = require("../middleware/validate");

// Order matters: /categories must be declared before /:id, otherwise
// Express treats "categories" as an :id param.
router.get("/categories", getCategories);

router.get("/", getAllProviders);
router.get("/:id", getProviderById);
router.post("/", validateProvider, createProvider);

module.exports = router;
