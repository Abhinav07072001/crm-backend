
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createEnquiry,
  getUnclaimedLeads,
  claimLead,
  getMyLeads,
} = require("../controllers/enquiryController");

// Public route - no login required
router.post("/", createEnquiry);

// Protected routes - JWT required
router.get("/unclaimed", authMiddleware, getUnclaimedLeads);
router.get("/my-leads", authMiddleware, getMyLeads);
router.patch("/:id/claim", authMiddleware, claimLead);

module.exports = router;
