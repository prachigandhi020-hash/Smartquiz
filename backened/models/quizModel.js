const mongoose = require("mongoose");

const quizSchema = mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "category",
        required: true
    },

    difficulty: {
        type: String,
        enum: ["Easy", "Medium", "Hard"],
        required: true
    },

    duration: {
        type: Number,
        required: true,
        min: 1
    },

    questionCount: {
        type: Number,
        required: true,
        min: 1
    },

    status: {
        type: Boolean,
        default: false
    }

}, { timestamps: true });

let quizModel = mongoose.model("quiz", quizSchema);

module.exports = quizModel;