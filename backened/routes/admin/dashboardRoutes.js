const express = require("express");

const adminAuth = require("../../middleware/adminAuth");

const {
    viewDashboard
} = require("../../controllers/admin/dashboardController");

const router = express.Router();

router.get("/view", adminAuth, viewDashboard);

module.exports = router;