import { Link, useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import iziToast from "izitoast";

export default function AddQuestion() {

  let apiBaseUrl = import.meta.env.VITE_APIBASEPATH;
  let token = useSelector((state) => state.login.admintoken);

  let navigate = useNavigate();
  let { id } = useParams();

  let [categoryData, setCategoryData] = useState([]);
  let [quizData, setQuizData] = useState([]);

  let [category, setCategory] = useState("");
  let [quiz, setQuiz] = useState("");
  let [question, setQuestion] = useState("");
  let [optionA, setOptionA] = useState("");
  let [optionB, setOptionB] = useState("");
  let [optionC, setOptionC] = useState("");
  let [optionD, setOptionD] = useState("");
  let [correctAnswer, setCorrectAnswer] = useState("");


  // Get Parent Category

  let getCategory = () => {

    axios.get(`${apiBaseUrl}question/parent`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => res.data)
      .then((finalRes) => {

        if (finalRes.status === 1) {
          setCategoryData(finalRes.data);
        } else {
          iziToast.error({
            title: "Error",
            message: finalRes.message,
            position: "topRight"
          });
        }

      })
      .catch((error) => {
        iziToast.error({
          title: "Error",
          message: "Unable to load categories",
          position: "topRight"
        });
      });

  };


  // Get Category Wise Quiz

  let getQuiz = (categoryId) => {

    axios.get(`${apiBaseUrl}question/parentquiz/${categoryId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => res.data)
      .then((finalRes) => {

        if (finalRes.status === 1) {
          setQuizData(finalRes.data);
        } else {
          iziToast.error({
            title: "Error",
            message: finalRes.message,
            position: "topRight"
          });
        }

      })
      .catch((error) => {
        iziToast.error({
          title: "Error",
          message: "Unable to load quizzes",
          position: "topRight"
        });
      });

  };


  // Get Question Details

  let getQuestionDetails = () => {

    axios.get(`${apiBaseUrl}question/getdetail/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => res.data)
      .then((finalRes) => {

        if (finalRes.status === 1 && finalRes.data.quiz) {

          let data = finalRes.data;

          setCategory(data.quiz.category);
          setQuiz(data.quiz._id);
          setQuestion(data.question);
          setOptionA(data.optionA);
          setOptionB(data.optionB);
          setOptionC(data.optionC);
          setOptionD(data.optionD);
          setCorrectAnswer(data.correctAnswer);

          getQuiz(data.quiz.category);

        } else {

          iziToast.error({
            title: "Error",
            message: "Question or linked quiz not found",
            position: "topRight"
          });

          navigate("/questions");

        }

      })
      .catch((error) => {
        iziToast.error({
          title: "Error",
          message: "Unable to load question details",
          position: "topRight"
        });
      });

  };


  useEffect(() => {

    getCategory();

    if (id) {

      getQuestionDetails();

    } else {

      setCategory("");
      setQuiz("");
      setQuizData([]);
      setQuestion("");
      setOptionA("");
      setOptionB("");
      setOptionC("");
      setOptionD("");
      setCorrectAnswer("");

    }

  }, [id]);


  // Change Category

  let changeCategory = (event) => {

    let categoryId = event.target.value;

    setCategory(categoryId);
    setQuiz("");
    setQuizData([]);

    if (categoryId) {
      getQuiz(categoryId);
    }

  };


  // Add and Update Question

  let saveQuestion = (event) => {

    event.preventDefault();

    let obj = {
      quiz: quiz,
      question: question,
      optionA: optionA,
      optionB: optionB,
      optionC: optionC,
      optionD: optionD,
      correctAnswer: correctAnswer
    };

    if (id) {

      axios.put(`${apiBaseUrl}question/update/${id}`, obj, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
        .then((res) => res.data)
        .then((finalRes) => {

          if (
            finalRes.status === 1 &&
            finalRes.data?.matchedCount === 1
          ) {

            iziToast.success({
              title: "Success",
              message: finalRes.message,
              position: "topRight"
            });

            navigate("/questions");

          } else {

            iziToast.error({
              title: "Error",
              message: finalRes.status === 1
                ? "Question not found"
                : finalRes.message,
              position: "topRight"
            });

          }

        })
        .catch((error) => {

          iziToast.error({
            title: "Error",
            message: error.response?.data?.message ||
              "Something went wrong",
            position: "topRight"
          });

        });

    } else {

      axios.post(`${apiBaseUrl}question/create`, obj, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
        .then((res) => res.data)
        .then((finalRes) => {

          if (finalRes.status === 1) {

            iziToast.success({
              title: "Success",
              message: finalRes.message,
              position: "topRight"
            });

            navigate("/questions");

          } else {

            iziToast.error({
              title: "Error",
              message: finalRes.message,
              position: "topRight"
            });

          }

        })
        .catch((error) => {

          iziToast.error({
            title: "Error",
            message: error.response?.data?.message ||
              "Something went wrong",
            position: "topRight"
          });

        });

    }

  };


  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        {id ? "Edit Question" : "Add Question"}
      </h1>

      <p className="mt-2 text-sm text-slate-600">
        {id
          ? "Update your multiple-choice question."
          : "Add a multiple-choice question to a quiz."}
      </p>

      <form
        onSubmit={saveQuestion}
        className="mt-6 max-w-3xl rounded-2xl border border-slate-200/70 bg-white shadow-sm p-5 sm:p-7"
      >

        <div className="grid gap-5 sm:grid-cols-2">

          {/* Category */}

          <label className="grid min-w-0 gap-2 text-sm font-medium">
            Category

            <select
              name="category"
              value={category}
              onChange={changeCategory}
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


          {/* Quiz */}

          <label className="grid min-w-0 gap-2 text-sm font-medium">
            Quiz

            <select
              name="quiz"
              value={quiz}
              onChange={(e) => setQuiz(e.target.value)}
              disabled={!category}
              required
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal focus:border-blue-500 focus:outline-blue-500 disabled:bg-slate-100"
            >

              <option value="">Select a quiz</option>

              {quizData.map((v) => (
                <option key={v._id} value={v._id}>
                  {v.name}
                </option>
              ))}

            </select>
          </label>


          {/* Question */}

          <label className="grid min-w-0 gap-2 text-sm font-medium sm:col-span-2">
            Question

            <textarea
              name="question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              required
              rows={3}
              placeholder="Enter your question"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal focus:border-blue-500 focus:outline-blue-500"
            />

          </label>


          {/* Option A */}

          <label className="grid min-w-0 gap-2 text-sm font-medium">
            Option A

            <input
              type="text"
              name="optionA"
              value={optionA}
              onChange={(e) => setOptionA(e.target.value)}
              required
              placeholder="Enter option A"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal focus:border-blue-500 focus:outline-blue-500"
            />

          </label>


          {/* Option B */}

          <label className="grid min-w-0 gap-2 text-sm font-medium">
            Option B

            <input
              type="text"
              name="optionB"
              value={optionB}
              onChange={(e) => setOptionB(e.target.value)}
              required
              placeholder="Enter option B"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal focus:border-blue-500 focus:outline-blue-500"
            />

          </label>


          {/* Option C */}

          <label className="grid min-w-0 gap-2 text-sm font-medium">
            Option C

            <input
              type="text"
              name="optionC"
              value={optionC}
              onChange={(e) => setOptionC(e.target.value)}
              required
              placeholder="Enter option C"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal focus:border-blue-500 focus:outline-blue-500"
            />

          </label>


          {/* Option D */}

          <label className="grid min-w-0 gap-2 text-sm font-medium">
            Option D

            <input
              type="text"
              name="optionD"
              value={optionD}
              onChange={(e) => setOptionD(e.target.value)}
              required
              placeholder="Enter option D"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal focus:border-blue-500 focus:outline-blue-500"
            />

          </label>


          {/* Correct Answer */}

          <label className="grid min-w-0 gap-2 text-sm font-medium">
            Correct answer

            <select
              name="correctAnswer"
              value={correctAnswer}
              onChange={(e) => setCorrectAnswer(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal focus:border-blue-500 focus:outline-blue-500"
            >

              <option value="">Select the correct option</option>
              <option value="A">Option A</option>
              <option value="B">Option B</option>
              <option value="C">Option C</option>
              <option value="D">Option D</option>

            </select>

          </label>

        </div>


        <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">

          <Link
            to="/questions"
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-linear-to-r from-[#2563EB] to-[#9333EA] px-4 py-2.5 text-sm font-semibold text-white"
          >
            {id ? "Update Question" : "Add Question"}
          </button>

        </div>

      </form>
    </>
  );
}