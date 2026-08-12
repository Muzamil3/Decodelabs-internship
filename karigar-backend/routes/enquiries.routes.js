const express = require("express");
const router = express.Router();

const { createEnquiry, getAllEnquiries } = require("../controllers/enquiries.controller");
const { validateEnquiry } = require("../middleware/validate");

router.get("/", getAllEnquiries);
router.post("/", validateEnquiry, createEnquiry);

module.exports = router;
