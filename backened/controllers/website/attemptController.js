const mongoose = require("mongoose");
const attemptModel = require("../../models/attemptModel");
const quizModel = require("../../models/quizModel");
const questionModel = require("../../models/questionModel");
const categoryModel = require("../../models/categoryModel");

let startQuiz = async (req, res) => {
    try {
        let { quizId } = req.body;
        let userId = req.user.id;

        // Validate quiz ID
        if (!mongoose.isValidObjectId(quizId)) {
            return res.send({
                status: 0,
                message: "Invalid quiz ID"
            });
        }

        // Check active quiz
        let quiz = await quizModel.findOne({
            _id: quizId,
            status: true
        });

        if (!quiz) {
            return res.send({
                status: 0,
                message: "Quiz not found or inactive"
            });
        }

        // Check active category
        let category = await categoryModel.findOne({
            _id: quiz.category,
            status: true
        });

        if (!category) {
            return res.send({
                status: 0,
                message: "Category is inactive"
            });
        }

        // Check existing running attempt
        let existingAttempt = await attemptModel.findOne({
            user: userId,
            quiz: quizId,
            status: "In Progress",
            endTime: { $gt: new Date() }
        });

        // Resume existing attempt
        if (existingAttempt) {

            let userQuestions = existingAttempt.questions.map((v) => ({
                questionId: v.questionId,
                question: v.question,
                optionA: v.optionA,
                optionB: v.optionB,
                optionC: v.optionC,
                optionD: v.optionD
            }));

            return res.send({
                status: 1,
                message: "Quiz resumed successfully",
                data: {
                    attemptId: existingAttempt._id,
                    quizName: existingAttempt.quizName,
                    totalQuestions: existingAttempt.totalQuestions,
                    duration: existingAttempt.duration,
                    startTime: existingAttempt.startTime,
                    endTime: existingAttempt.endTime,
                    questions: userQuestions
                }
            });
        }

        // Mark old attempts as expired
        await attemptModel.updateMany(
            {
                user: userId,
                quiz: quizId,
                status: "In Progress",
                endTime: { $lte: new Date() }
            },
            {
                $set: { status: "Expired" }
            }
        );

        // Select random questions
        let questions = await questionModel.aggregate([
            {
                $match: {
                    quiz: quiz._id
                }
            },
            {
                $sample: {
                    size: quiz.questionCount
                }
            }
        ]);

        if (questions.length < quiz.questionCount) {
            return res.send({
                status: 0,
                message: "Not enough questions available"
            });
        }

        // Prepare questions for database
        let attemptQuestions = questions.map((v) => ({
            questionId: v._id,
            question: v.question,
            optionA: v.optionA,
            optionB: v.optionB,
            optionC: v.optionC,
            optionD: v.optionD,
            correctAnswer: v.correctAnswer,
            selectedAnswer: ""
        }));

        // Calculate timer
        let startTime = new Date();

        let endTime = new Date(
            startTime.getTime() + quiz.duration * 60 * 1000
        );

        // Save attempt
        let obj = {
            user: userId,
            quiz: quiz._id,
            quizName: quiz.name,
            totalQuestions: quiz.questionCount,
            duration: quiz.duration,
            questions: attemptQuestions,
            unanswered: quiz.questionCount,
            startTime,
            endTime,
            status: "In Progress"
        };

        let attempt = await attemptModel.create(obj);

        // Send questions without correct answers
        let userQuestions = attempt.questions.map((v) => ({
            questionId: v.questionId,
            question: v.question,
            optionA: v.optionA,
            optionB: v.optionB,
            optionC: v.optionC,
            optionD: v.optionD
        }));

        res.send({
            status: 1,
            message: "Quiz started successfully",
            data: {
                attemptId: attempt._id,
                quizName: attempt.quizName,
                totalQuestions: attempt.totalQuestions,
                duration: attempt.duration,
                startTime: attempt.startTime,
                endTime: attempt.endTime,
                questions: userQuestions
            }
        });

    } catch (error) {
        console.log(error);

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });
    }
};


let submitQuiz = async (req, res) => {
    try {
        let { attemptId, answers } = req.body;
        let userId = req.user.id;

        // Validate attempt ID
        if (!mongoose.isValidObjectId(attemptId)) {
            return res.send({
                status: 0,
                message: "Invalid attempt ID"
            });
        }

        // Find user's attempt
        let attempt = await attemptModel.findOne({
            _id: attemptId,
            user: userId
        });

        if (!attempt) {
            return res.send({
                status: 0,
                message: "Attempt not found"
            });
        }

        // Check attempt status
        if (attempt.status !== "In Progress") {
            return res.send({
                status: 0,
                message: "Attempt already completed or expired"
            });
        }

        // Check quiz timer
        if (new Date() >= attempt.endTime) {

            await attemptModel.updateOne(
                {
                    _id: attemptId,
                    status: "In Progress"
                },
                {
                    $set: { status: "Expired" }
                }
            );

            return res.send({
                status: 0,
                message: "Quiz time expired"
            });
        }

        // Validate answers
        if (!Array.isArray(answers)) {
            return res.send({
                status: 0,
                message: "Invalid answers"
            });
        }

        // Validate question IDs and selected answers
        let questionIds = attempt.questions.map(
            (v) => String(v.questionId)
        );

        let submittedIds = [];

        for (let answer of answers) {

            if (
                !answer ||
                !questionIds.includes(answer.questionId) ||
                submittedIds.includes(answer.questionId) ||
                !["A", "B", "C", "D", ""].includes(answer.selectedAnswer)
            ) {
                return res.send({
                    status: 0,
                    message: "Invalid answers"
                });
            }

            submittedIds.push(answer.questionId);
        }

        let correctAnswers = 0;
        let incorrectAnswers = 0;
        let unanswered = 0;

        for (let v of attempt.questions) {

            let answer = answers.find(
                (a) => a.questionId === String(v.questionId)
            );

            let selectedAnswer = answer
                ? answer.selectedAnswer
                : "";

            v.selectedAnswer = selectedAnswer;

            if (selectedAnswer === "") {
                unanswered++;
            } else if (selectedAnswer === v.correctAnswer) {
                correctAnswers++;
            } else {
                incorrectAnswers++;
            }
        }

        // Calculate score
        let score = correctAnswers;

        let percentage = Number(
            ((score / attempt.totalQuestions) * 100).toFixed(2)
        );

        // Save result
        let updateRes = await attemptModel.updateOne(
            {
                _id: attemptId,
                user: userId,
                status: "In Progress",
                endTime: { $gt: new Date() }
            },
            {
                $set: {
                    questions: attempt.questions,
                    correctAnswers,
                    incorrectAnswers,
                    unanswered,
                    score,
                    percentage,
                    submittedAt: new Date(),
                    status: "Completed"
                }
            }
        );

        if (updateRes.modifiedCount !== 1) {
            return res.send({
                status: 0,
                message: "Attempt already submitted or expired"
            });
        }

        res.send({
            status: 1,
            message: "Quiz submitted successfully",
            data: {
                attemptId: attempt._id,
                quizName: attempt.quizName,
                totalQuestions: attempt.totalQuestions,
                correctAnswers,
                incorrectAnswers,
                unanswered,
                score,
                percentage
            }
        });

    } catch (error) {
        console.log(error);

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });
    }
};
let getQuizResult = async (req, res) => {
    try {
        let { id } = req.params;
        let userId = req.user.id;

        if (!mongoose.isValidObjectId(id)) {
            return res.send({
                status: 0,
                message: "Invalid attempt ID"
            });
        }

        let result = await attemptModel.findOne({
            _id: id,
            user: userId,
            status: "Completed"
        });

        if (!result) {
            return res.send({
                status: 0,
                message: "Result not found"
            });
        }

        res.send({
            status: 1,
            message: "Quiz result found successfully",
            data: result
        });

    } catch (error) {
        console.log(error);

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });
    }
};
let viewAttemptHistory = async (req, res) => {
    try {
        let userId = req.user.id;

        let history = await attemptModel.find({
            user: userId,
            status: "Completed"
        })
        .select("-questions")
        .sort({ submittedAt: -1 });

        res.send({
            status: 1,
            message: "Attempt history found successfully",
            data: history
        });

    } catch (error) {
        console.log(error);

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });
    }
};
let viewDashboard = async (req, res) => {
    try {
        let userId = req.user.id;

        let attempts = await attemptModel.find({
            user: userId,
            status: "Completed"
        })
        .select("-questions")
        .sort({ submittedAt: -1 });

        let totalQuizzes = attempts.length;

        let totalPercentage = 0;
        let totalCorrect = 0;
        let totalIncorrect = 0;
        let totalUnanswered = 0;

        for (let v of attempts) {
            totalPercentage += v.percentage;
            totalCorrect += v.correctAnswers;
            totalIncorrect += v.incorrectAnswers;
            totalUnanswered += v.unanswered;
        }

        // Calculate average score
        let averageScore = totalQuizzes > 0
            ? Number((totalPercentage / totalQuizzes).toFixed(2))
            : 0;

        // Calculate accuracy
        let totalAnswered = totalCorrect + totalIncorrect;

        let accuracy = totalAnswered > 0
            ? Number(((totalCorrect / totalAnswered) * 100).toFixed(2))
            : 0;

        // Prepare score history
        let scoreHistory = attempts.map((v) => ({
            attemptId: v._id,
            quizName: v.quizName,
            score: v.score,
            totalQuestions: v.totalQuestions,
            percentage: v.percentage,
            submittedAt: v.submittedAt
        })).reverse();

        // Recent 5 attempts
        let recentAttempts = attempts.slice(0, 5);

        res.send({
            status: 1,
            message: "Dashboard data found successfully",
            data: {
                totalQuizzes,
                averageScore,
                accuracy,
                totalCorrect,
                totalIncorrect,
                totalUnanswered,
                scoreHistory,
                recentAttempts
            }
        });

    } catch (error) {
        console.log(error);

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });
    }
};
module.exports = { startQuiz, submitQuiz,getQuizResult,viewAttemptHistory,viewDashboard };