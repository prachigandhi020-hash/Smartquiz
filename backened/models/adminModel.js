const mongoose = require("mongoose");

const adminSchema =mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

let adminModel = mongoose.model("admin", adminSchema);

module.exports = adminModel;