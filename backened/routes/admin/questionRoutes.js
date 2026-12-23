const express = require("express");

const adminAuth = require("../../middleware/adminAuth");

const {
    parentCategory,
    parentQuiz,
    createQuestion,
    viewQuestion,
    getQuestionDetails,
    updateQuestion,
    deleteQuestion
} = require("../../controllers/admin/questionController");

let questionRoutes = express.Router();

questionRoutes.get("/parent", adminAuth, parentCategory);

questionRoutes.get("/parentquiz/:id", adminAuth, parentQuiz);

questionRoutes.post("/create", adminAuth, createQuestion);

questionRoutes.get("/view", adminAuth, viewQuestion);

questionRoutes.get("/getdetail/:id", adminAuth, getQuestionDetails);

questionRoutes.put("/update/:id", adminAuth, updateQuestion);

questionRoutes.delete("/delete/:id", adminAuth, deleteQuestion);

module.exports = questionRoutes;