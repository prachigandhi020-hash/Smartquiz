const express = require("express");


const adminAuth = require("../../middleware/adminAuth");
const { parentCategory, createQuiz, viewQuiz, getQuizDetails, updateQuiz, deleteQuiz, changeStatus } = require("../../controllers/admin/quizController");

let quizRoutes = express.Router();

quizRoutes.get("/parent", adminAuth, parentCategory);
quizRoutes.post("/create", adminAuth, createQuiz);
quizRoutes.get("/view", adminAuth, viewQuiz);
quizRoutes.get("/getdetail/:id", adminAuth, getQuizDetails);
quizRoutes.put("/update/:id", adminAuth, updateQuiz);
quizRoutes.delete("/delete/:id", adminAuth, deleteQuiz);

quizRoutes.put("/changeStatus", adminAuth, changeStatus);

module.exports = quizRoutes;