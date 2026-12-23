const express = require("express");

const adminAuth = require("../../middleware/adminAuth");

const {
    viewResult,
    getResultDetails
} = require("../../controllers/admin/resultController");

const router = express.Router();

router.get("/view", adminAuth, viewResult);

router.get("/getdetail/:id", adminAuth, getResultDetails);

module.exports = router;