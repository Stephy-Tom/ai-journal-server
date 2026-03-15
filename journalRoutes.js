const express = require("express");
const router = express.Router();

const {
createEntry,
getEntries,
analyzeText,
getInsights
} = require("../controllers/journalController");

router.post("/",createEntry);
router.get("/:userId",getEntries);
router.post("/analyze",analyzeText);
router.get("/insights/:userId",getInsights);

module.exports = router;