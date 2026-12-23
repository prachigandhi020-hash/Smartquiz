const mongoose = require("mongoose");

const questionSchema = mongoose.Schema({

    quiz: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "quiz",
        required: true
    },

    question: {
        type: String,
        required: true,
        trim: true
    },

    optionA: {
        type: String,
        required: true
    },

    optionB: {
        type: String,
        required: true
    },

    optionC: {
        type: String,
        required: true
    },

    optionD: {
        type: String,
        required: true
    },

    correctAnswer: {
        type: String,
        enum: ["A", "B", "C", "D"],
        required: true
    }

}, { timestamps: true });

let questionModel = mongoose.model("question", questionSchema);

module.exports = questionModel;