import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import iziToast from "izitoast";

export default function AddQuiz() {
  let apiBaseUrl = import.meta.env.VITE_APIBASEPATH;
  let token = useSelector((state) => state.login.admintoken);

  let navigate = useNavigate();
  let { id } = useParams();

  let [categoryData, setCategoryData] = useState([]);

  let [quizName, setQuizName] = useState("");
  let [category, setCategory] = useState("");
  let [difficulty, setDifficulty] = useState("");
  let [duration, setDuration] = useState("");
  let [questionCount, setQuestionCount] = useState("");
  let [status, setStatus] = useState(false);

  // Get Parent Category

  let getCategory = () => {
    axios
      .get(`${apiBaseUrl}quiz/parent`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => res.data)
      .then((finalRes) => {
        if (finalRes.status === 1) {
          setCategoryData(finalRes.data);
        } else {
          iziToast.error({
            title: "Error",
            message: finalRes.message,
            position: "topRight",
          });
        }
      })
      .catch((error) => {
        iziToast.error({
          title: "Error",
          message: "Unable to load categories",
          position: "topRight",
        });
      });
  };

  // Get Quiz Details

  let getQuizDetails = () => {
    axios
      .get(`${apiBaseUrl}quiz/getdetail/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => res.data)
      .then((finalRes) => {
        if (finalRes.status === 1) {
          setQuizName(finalRes.data.name);
          setCategory(finalRes.data.category);
          setDifficulty(finalRes.data.difficulty);
          setDuration(finalRes.data.duration);
          setQuestionCount(finalRes.data.questionCount);
          setStatus(finalRes.data.status);
        } else {
          iziToast.error({
            title: "Error",
            message: finalRes.message,
            position: "topRight",
          });

          navigate("/quizzes");
        }
      })
      .catch((error) => {
        iziToast.error({
          title: "Error",
          message: "Unable to load quiz details",
          position: "topRight",
        });

        navigate("/quizzes");
      });
  };

  useEffect(() => {
    getCategory();

    if (id) {
      getQuizDetails();
    } else {
      setQuizName("");
      setCategory("");
      setDifficulty("");
      setDuration("");
      setQuestionCount("");
      setStatus(false);
    }
  }, [id]);

  // Add and Update Quiz

  let saveQuiz = (event) => {
    event.preventDefault();

    let obj = {
      name: quizName,
      category: category,
      difficulty: difficulty,
      duration: Number(duration),
      questionCount: Number(questionCount),
      status: status,
    };

    if (id) {
      // Update Quiz

      axios
        .put(`${apiBaseUrl}quiz/update/${id}`, obj, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => res.data)
        .then((finalRes) => {
          if (finalRes.status === 1 && finalRes.data?.matchedCount === 1) {
            iziToast.success({
              title: "Success",
              message: finalRes.message,
              position: "topRight",
            });

            navigate("/quizzes");
          } else {
            iziToast.error({
              title: "Error",
              message:
                finalRes.status === 1 ? "Quiz not found" : finalRes.message,
              position: "topRight",
            });
          }
        })
        .catch((error) => {
          iziToast.error({
            title: "Error",
            message: error.response?.data?.message || "Something went wrong",
            position: "topRight",
          });
        });
    } else {
      // Create Quiz

      axios
        .post(`${apiBaseUrl}quiz/create`, obj, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => res.data)
        .then((finalRes) => {
          if (finalRes.status === 1) {
            iziToast.success({
              title: "Success",
              message: finalRes.message,
              position: "topRight",
            });

            navigate("/quizzes");
          } else {
            iziToast.error({
              title: "Error",
              message: finalRes.message,
              position: "topRight",
            });
          }
        })
        .catch((error) => {
          iziToast.error({
            title: "Error",
            message: error.response?.data?.message || "Something went wrong",
            position: "topRight",
          });
        });
    }
  };

  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        {id ? "Edit Quiz" : "Add Quiz"}
      </h1>

      <p className="mt-2 text-sm text-slate-600">Enter the quiz details.</p>

      <form
        onSubmit={saveQuiz}
        className="mt-6 max-w-3xl rounded-2xl border border-slate-200/70 bg-white shadow-sm p-5 sm:p-7"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid min-w-0 gap-2 text-sm font-medium">
            Quiz name
            <input
              type="text"
              name="name"
              value={quizName}
              onChange={(e) => setQuizName(e.target.value)}
              required
              placeholder="e.g. Science Basics"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal focus:border-blue-500 focus:outline-blue-500"
            />
          </label>

          <label className="grid min-w-0 gap-2 text-sm font-medium">
            Category
            <select
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal focus:border-blue-500 focus:outline-blue-500"
            >
              <option value="">Select a category</option>

              {categoryData.map((v) => (
                <option key={v._id} value={v._id}>
                  {v.name}
                </option>
              ))}
            </select>
          </label>

          <label className="grid min-w-0 gap-2 text-sm font-medium">
            Difficulty
            <select
              name="difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal focus:border-blue-500 focus:outline-blue-500"
            >
              <option value="">Select difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </label>

          <label className="grid min-w-0 gap-2 text-sm font-medium">
            Duration (minutes)
            <input
              type="number"
              name="duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              required
              min="1"
              step="1"
              placeholder="15"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal focus:border-blue-500 focus:outline-blue-500"
            />
          </label>

          <label className="grid min-w-0 gap-2 text-sm font-medium">
            Question count
            <input
              type="number"
              name="questionCount"
              value={questionCount}
              onChange={(e) => setQuestionCount(e.target.value)}
              required
              min="1"
              step="1"
              placeholder="10"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal focus:border-blue-500 focus:outline-blue-500"
            />
          </label>

          <label className="grid min-w-0 gap-2 text-sm font-medium">
            Status
            <select
              name="status"
              value={String(status)}
              onChange={(e) => setStatus(e.target.value === "true")}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal focus:border-blue-500 focus:outline-blue-500"
            >
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
          </label>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
          <Link
            to="/quizzes"
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-linear-to-r from-[#2563EB] to-[#9333EA] px-4 py-2.5 text-sm font-semibold text-white"
          >
            {id ? "Update Quiz" : "Add Quiz"}
          </button>
        </div>
      </form>
    </>
  );
}
