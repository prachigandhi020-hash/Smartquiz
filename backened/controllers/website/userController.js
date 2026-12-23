const userModel = require("../../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

let registerUser = async (req, res) => {
    try {
        let { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.send({
                status: 0,
                message: "All fields are required"
            });
        }

        email = email.trim().toLowerCase();

        if (password.length < 6) {
            return res.send({
                status: 0,
                message: "Password must be at least 6 characters"
            });
        }

        let checkEmail = await userModel.findOne({ email });

        if (checkEmail) {
            return res.send({
                status: 0,
                message: "Email already registered"
            });
        }

        let hashPassword = await bcrypt.hash(password, 10);

        let obj = {
            name,
            email,
            password: hashPassword
        };

        await userModel.create(obj);

        res.send({
            status: 1,
            message: "Registration successful"
        });

    } catch (error) {
        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });
    }
};
let loginUser = async (req, res) => {
    try {
        let { email, password } = req.body;

        if (!email || !password) {
            return res.send({
                status: 0,
                message: "All fields are required"
            });
        }

        email = email.trim().toLowerCase();

        let checkEmail = await userModel.findOne({ email });

        if (!checkEmail) {
            return res.send({
                status: 0,
                message: "Invalid email or password"
            });
        }

        let checkPassword = await bcrypt.compare(
            password,
            checkEmail.password
        );

        if (!checkPassword) {
            return res.send({
                status: 0,
                message: "Invalid email or password"
            });
        }

        if (!checkEmail.status) {
            return res.send({
                status: 0,
                message: "Your account has been blocked by admin"
            });
        }

        let token = jwt.sign(
            { id: checkEmail._id, role: "user" },
            process.env.TOKENKEY,
            { expiresIn: "1d" }
        );

        res.send({
            status: 1,
            message: "Login successful",
            data: {
                id: checkEmail._id,
                name: checkEmail.name,
                email: checkEmail.email
            },
            token
        });

    } catch (error) {
        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });
    }
};

module.exports = { registerUser,loginUser };