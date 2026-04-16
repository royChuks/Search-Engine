const express = require("express");
const { searchController } = require("../controllers/searchController");
const { validateSearchQuery } = require("../middleware/validation");

const router = express.Router();

router.get("/", validateSearchQuery, searchController);

module.exports = router;
