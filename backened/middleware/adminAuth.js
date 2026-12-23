const jwt = require("jsonwebtoken");
const adminModel = require("../models/adminModel");

let adminAuth = async (req, res, next) => {

    let token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).send({
            message: "Token not found",
            status: 0
        });
    }

    try {

        let verifyToken = jwt.verify(token, process.env.TOKENKEY); //token valid hai ya expired.

        let admin = await adminModel.findById(verifyToken.id);

        if (!admin || !admin.status) {
            return res.status(401).send({
                message: "Unauthorized admin",
                status: 0
            });
        }

        req.admin = verifyToken;

        next(); //Agar saari checking successful hai, toh request ko aage controller ke paas bhejta hai.

    } catch (error) {
        res.status(401).send({
            message: "Invalid or expired token",
            status: 0
        });
    }
};

module.exports = adminAuth;