import { Pencil, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import iziToast from "izitoast";

export default function ViewQuestion() {

  let apiBaseUrl = import.meta.env.VITE_APIBASEPATH;
  let token = useSelector((state) => state.login.admintoken);

  let [questionData, setQuestionData] = useState([]);


  // View Questions

  let getQuestion = () => {

    axios.get(`${apiBaseUrl}question/view`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => res.data)
      .then((finalRes) => {

        if (finalRes.status === 1) {

          setQuestionData(finalRes.data);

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
          message: "Unable to load questions",
          position: "topRight"
        });

      });

  };


  useEffect(() => {

    getQuestion();

  }, []);


  // Delete Question

  let deleteQuestion = (id) => {

    if (window.confirm("Are you sure you want to delete this question?")) {

      axios.delete(`${apiBaseUrl}question/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
        .then((res) => res.data)
        .then((finalRes) => {

          if (
            finalRes.status === 1 &&
            finalRes.data?.deletedCount === 1
          ) {

            iziToast.success({
              title: "Success",
              message: finalRes.message,
              position: "topRight"
            });

            getQuestion();

          } else {

            iziToast.error({
              title: "Error",
              message: finalRes.status === 1
                ? "Question not found"
                : finalRes.message,
              position: "topRight"
            });

            getQuestion();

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
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Questions
          </h1>

          <p className="mt-2 text-sm text-slate-600">
            Browse your question bank.
          </p>
        </div>

        <Link
          to="/questions/add"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-linear-to-r from-[#2563EB] to-[#9333EA] px-4 py-2.5 text-sm font-semibold text-white"
        >
          <Plus size={16} /> Add Question
        </Link>

      </div>


      <div className="overflow-x-auto rounded-2xl border border-slate-200/70 bg-white shadow-sm">

        <table className="w-full text-left text-sm" aria-label="Questions">

          <thead className="bg-slate-50 text-slate-600">

            <tr>

              <th scope="col" className="px-5 py-3 font-semibold whitespace-nowrap">
                Question
              </th>

              <th scope="col" className="px-5 py-3 font-semibold whitespace-nowrap">
                Category
              </th>

              <th scope="col" className="px-5 py-3 font-semibold whitespace-nowrap">
                Quiz
              </th>

              <th scope="col" className="px-5 py-3 font-semibold whitespace-nowrap">
                Correct answer
              </th>

              <th scope="col" className="px-5 py-3 font-semibold whitespace-nowrap">
                Actions
              </th>

            </tr>

          </thead>


          <tbody className="divide-y divide-slate-100">

            {questionData.length > 0 ? (

              questionData.map((v) => (

                <tr key={v._id}>

                  <td className="px-5 py-4 font-medium text-slate-900">
                    {v.question}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {v.quiz?.category?.name || "Category not found"}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {v.quiz?.name || "Quiz not found"}
                  </td>

                  <td className="px-5 py-4">

                    <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">

                      {v.correctAnswer}. {v[`option${v.correctAnswer}`]}

                    </span>

                  </td>

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-2">

                      <Link
                        to={`/questions/edit/${v._id}`}
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                        title="Edit Question"
                      >
                        <Pencil size={16} />
                      </Link>

                      <button
                        type="button"
                        onClick={() => deleteQuestion(v._id)}
                        className="cursor-pointer rounded-lg bg-rose-50 p-2 text-rose-600 hover:bg-rose-100"
                        title="Delete Question"
                      >
                        <Trash2 size={16} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan={5}
                  className="px-5 py-8 text-center text-slate-500"
                >
                  No Question Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </>
  );
}