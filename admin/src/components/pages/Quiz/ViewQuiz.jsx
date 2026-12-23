import { Plus, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import iziToast from "izitoast";

export default function ViewQuiz() {

  let apiBaseUrl = import.meta.env.VITE_APIBASEPATH;
  let token = useSelector((state) => state.login.admintoken);

  let [quizData, setQuizData] = useState([]);

  // View Quiz

  let getQuiz = () => {

    axios.get(`${apiBaseUrl}quiz/view`, {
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

  useEffect(() => {

    getQuiz();

  }, []);

  // Delete Quiz

  let deleteQuiz = (id) => {

    if (window.confirm("Are you sure you want to delete this quiz?")) {

      axios.delete(`${apiBaseUrl}quiz/delete/${id}`, {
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

            getQuiz();

          } else {

            iziToast.error({
              title: "Error",
              message: finalRes.status === 1
                ? "Quiz not found"
                : finalRes.message,
              position: "topRight"
            });

            getQuiz();

          }

        })
        .catch((error) => {

          iziToast.error({
            title: "Error",
            message: error.response?.data?.message || "Something went wrong",
            position: "topRight"
          });

        });

    }

  };

  // Change Status

  let changeStatus = (id) => {

    let obj = {
      ids: [id]
    };

    axios.put(`${apiBaseUrl}quiz/changeStatus`, obj, {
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

          getQuiz();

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
          message: error.response?.data?.message || "Something went wrong",
          position: "topRight"
        });

      });

  };

  return (
    <>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Quizzes
          </h1>

          <p className="mt-2 text-sm text-slate-600">
            Browse quizzes and their settings.
          </p>

        </div>

        <Link
          to="/quizzes/add"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-linear-to-r from-[#2563EB] to-[#9333EA] px-4 py-2.5 text-sm font-semibold text-white"
        >
          <Plus size={16} /> Add Quiz
        </Link>

      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200/70 bg-white shadow-sm">

        <table className="w-full text-left text-sm" aria-label="Quizzes">

          <thead className="bg-slate-50 text-slate-600">

            <tr>

              <th
                scope="col"
                className="px-5 py-3 font-semibold whitespace-nowrap"
              >
                Quiz name
              </th>

              <th
                scope="col"
                className="px-5 py-3 font-semibold whitespace-nowrap"
              >
                Category
              </th>

              <th
                scope="col"
                className="px-5 py-3 font-semibold whitespace-nowrap"
              >
                Difficulty
              </th>

              <th
                scope="col"
                className="px-5 py-3 font-semibold whitespace-nowrap"
              >
                Duration
              </th>

              <th
                scope="col"
                className="px-5 py-3 font-semibold whitespace-nowrap"
              >
                Questions
              </th>

              <th
                scope="col"
                className="px-5 py-3 font-semibold whitespace-nowrap"
              >
                Status
              </th>

              <th
                scope="col"
                className="px-5 py-3 font-semibold whitespace-nowrap"
              >
                Actions
              </th>

            </tr>

          </thead>

          <tbody className="divide-y divide-slate-100">

            {quizData.length >= 1 ? (

              quizData.map((v) => (

                <tr key={v._id}>

                  <td className="px-5 py-4 font-medium text-slate-900">
                    {v.name}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {v.category?.name || "Category not found"}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {v.difficulty}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {v.duration} min
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {v.questionCount}
                  </td>

                  <td className="px-5 py-4 text-slate-600">

                    <button
                      type="button"
                      onClick={() => changeStatus(v._id)}
                      className={`inline-flex cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold ${
                        v.status
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-50 text-slate-700"
                      }`}
                    >
                      {v.status ? "Active" : "Inactive"}
                    </button>

                  </td>

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-2">

                      <Link
                        to={`/quizzes/edit/${v._id}`}
                        aria-label="Edit quiz"
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                      >
                        <Pencil size={16} />
                      </Link>

                      <button
                        type="button"
                        onClick={() => deleteQuiz(v._id)}
                        aria-label="Delete quiz"
                        className="cursor-pointer rounded-lg bg-rose-50 p-2 text-rose-600 hover:bg-rose-100"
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
                  colSpan="7"
                  className="px-5 py-8 text-center text-slate-500"
                >
                  No Quiz Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </>
  );
}