const express = require("express");

const {
    viewCategory
} = require("../../controllers/website/categoryController");

const router = express.Router();

router.get("/view", viewCategory);

module.exports = router;