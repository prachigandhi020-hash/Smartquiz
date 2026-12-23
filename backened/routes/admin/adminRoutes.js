    const express = require("express");
    const { login } = require("../../controllers/admin/adminController");

    let adminRoutes = express.Router();

    adminRoutes.post("/login", login);

    module.exports = adminRoutes;