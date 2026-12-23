const mongoose = require("mongoose");

const attemptSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user",
            required: true
        },

        quiz: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "quiz",
            required: true
        },

        quizName: {
            type: String,
            required: true
        },

        totalQuestions: {
            type: Number,
            required: true
        },

        duration: {
            type: Number,
            required: true
        },

        questions: [
            {
                questionId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "question",
                    required: true
                },

                question: String,
                optionA: String,
                optionB: String,
                optionC: String,
                optionD: String,

                correctAnswer: {
                    type: String,
                    enum: ["A", "B", "C", "D"],
                    required: true
                },

                selectedAnswer: {
                    type: String,
                    enum: ["A", "B", "C", "D", ""],
                    default: ""
                }
            }
        ],

        correctAnswers: {
            type: Number,
            default: 0
        },

        incorrectAnswers: {
            type: Number,
            default: 0
        },

        unanswered: {
            type: Number,
            default: 0
        },

        score: {
            type: Number,
            default: 0
        },

        percentage: {
            type: Number,
            default: 0
        },

        startTime: {
            type: Date,
            default: Date.now
        },

        endTime: {
            type: Date,
            required: true
        },

        submittedAt: {
            type: Date,
            default: null
        },

        status: {
            type: String,
            enum: ["In Progress", "Completed", "Expired"],
            default: "In Progress"
        }
    },
    {
        timestamps: true
    }
);

const attemptModel = mongoose.model("attempt", attemptSchema);

module.exports = attemptModel;