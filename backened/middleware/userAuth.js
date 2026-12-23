const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

let userAuth = async (req, res, next) => {
    let token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).send({
            status: 0,
            message: "Token not found"
        });
    }

    try {
        let verifyToken = jwt.verify(
            token,
            process.env.TOKENKEY
        );

        if (verifyToken.role !== "user") {
            return res.status(401).send({
                status: 0,
                message: "Unauthorized user"
            });
        }

        let user = await userModel.findById(verifyToken.id);

        if (!user) {
            return res.status(401).send({
                status: 0,
                message: "User not found"
            });
        }

        if (!user.status) {
            return res.status(403).send({
                status: 0,
                message: "Your account has been blocked by admin"
            });
        }

        req.user = verifyToken;

        next();

    } catch (error) {
        res.status(401).send({
            status: 0,
            message: "Invalid or expired token"
        });
    }
};

module.exports = userAuth;