const express = require("express");

const { createCategory, viewCategory, getCategoryDetails, updateCategory, deleteCategory, changeStatus } = require("../../controllers/admin/categoryController");
const adminAuth = require("../../middleware/adminAuth");

let categoryRoutes = express.Router();

categoryRoutes.post("/create", adminAuth, createCategory);
categoryRoutes.get("/view",adminAuth,viewCategory)
categoryRoutes.get("/getdetail/:id", adminAuth, getCategoryDetails);
categoryRoutes.put("/update/:id", adminAuth, updateCategory);
categoryRoutes.delete("/delete/:id", adminAuth, deleteCategory);
categoryRoutes.put("/changeStatus", adminAuth, changeStatus);

module.exports = categoryRoutes;