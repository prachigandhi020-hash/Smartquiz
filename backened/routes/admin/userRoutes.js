const express = require("express");
const adminAuth = require("../../middleware/adminAuth");

const {
    viewUser,
    changeStatus
} = require("../../controllers/admin/userController");

const router = express.Router();

router.get("/view", adminAuth, viewUser);
router.put("/changeStatus", adminAuth, changeStatus);

module.exports = router;