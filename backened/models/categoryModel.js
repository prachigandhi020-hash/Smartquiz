let mongoose = require("mongoose");

let categorySchema = mongoose.Schema({

    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    status: {
        type: Boolean,
        default: true
    }

}, { timestamps: true });

let categoryModel = mongoose.model("category", categorySchema);

module.exports = categoryModel;