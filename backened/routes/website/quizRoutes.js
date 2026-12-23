const express = require("express");

const {
    viewQuiz,
    getQuizDetails
} = require("../../controllers/website/quizController");

const router = express.Router();

router.get("/view", viewQuiz);
router.get("/getdetail/:id", getQuizDetails);
module.exports = router;