const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/dbconnection");
const adminRoutes = require("./routes/admin/adminRoutes");
const categoryRoutes = require("./routes/admin/categoryRoutes");
const quizRoutes = require("./routes/admin/quizRoutes");
const questionRoutes = require("./routes/admin/questionRoutes");
const adminUserRoutes = require("./routes/admin/userRoutes");
const resultRoutes = require("./routes/admin/resultRoutes");
const dashboardRoutes = require("./routes/admin/dashboardRoutes");
const userRoutes = require("./routes/website/userRoutes");
const attemptRoutes = require("./routes/website/attemptRoutes");
const webCategoryRoutes = require("./routes/website/categoryRoutes");
const webQuizRoutes = require("./routes/website/quizRoutes");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/admin/auth", adminRoutes);
app.use("/admin/category", categoryRoutes);
app.use("/admin/quiz", quizRoutes);
app.use("/admin/question", questionRoutes);
app.use("/admin/user", adminUserRoutes);
app.use("/admin/result", resultRoutes);
app.use("/admin/dashboard", dashboardRoutes);

app.use("/web/user", userRoutes);
app.use("/web/attempt", attemptRoutes);
app.use("/web/category", webCategoryRoutes);
app.use("/web/quiz", webQuizRoutes);
app.get("/", (req, res) => {
    res.send("QuizMaster Backend is running!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();