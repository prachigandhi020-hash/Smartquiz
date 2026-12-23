const express = require("express");

const userAuth = require("../../middleware/userAuth");

const {
    startQuiz,
    submitQuiz,
    getQuizResult,
    viewAttemptHistory,
    viewDashboard
} = require("../../controllers/website/attemptController");

const router = express.Router();

router.post("/start", userAuth, startQuiz);
router.post("/submit", userAuth, submitQuiz);
router.get("/result/:id", userAuth, getQuizResult);
router.get("/history", userAuth, viewAttemptHistory);
router.get("/dashboard", userAuth, viewDashboard);
module.exports = router;