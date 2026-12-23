import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import iziToast from "izitoast";

export default function ResultDetails() {

  let { id } = useParams();

  let apiBaseUrl = import.meta.env.VITE_APIBASEPATH;
  let admintoken = useSelector((state) => state.login.admintoken);

  let [resultData, setResultData] = useState(null);
  let [loading, setLoading] = useState(true);
  let [error, setError] = useState("");

  let getResultDetails = () => {

    setLoading(true);
    setResultData(null);
    setError("");

    axios.get(`${apiBaseUrl}result/getdetail/${id}`, {
      headers: {
        Authorization: `Bearer ${admintoken}`
      }
    })
      .then((res) => res.data)
      .then((finalRes) => {
        if (finalRes.status === 1) {
          setResultData(finalRes.data);
        } else {
          setError(finalRes.message);
          iziToast.error({
            message: finalRes.message,
            position: "topRight"
          });
        }
      })
      .catch(() => {
        setError("Unable to load result details");
        iziToast.error({
          message: "Unable to load result details",
          position: "topRight"
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    getResultDetails();
  }, [id, admintoken]);

  return (
    <>
      <Link
        to="/results"
        className="mb-4 text-sm inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:underline"
      >
        <ArrowLeft size={16} /> Back to Results
      </Link>

      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Result Details
      </h1>

      {loading ? (

        <p className="mt-6 text-sm text-slate-500">
          Loading result details...
        </p>

      ) : resultData ? (

        <>
          <p className="mt-2 text-sm text-slate-600">
            {resultData.user?.name || "Unknown User"} · {resultData.quizName}
          </p>

          <section className="mt-6 rounded-2xl border border-slate-200/70 bg-white shadow-sm p-5 sm:p-6">

            <h2 className="text-lg font-semibold">
              Score Summary
            </h2>

            <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-5">

              <div>
                <dt className="text-sm text-slate-600">Score</dt>
                <dd className="mt-1 font-semibold">
                  {resultData.score} / {resultData.totalQuestions}
                </dd>
              </div>

              <div>
                <dt className="text-sm text-slate-600">Percentage</dt>
                <dd className="mt-1 font-semibold">
                  {resultData.percentage}%
                </dd>
              </div>

              <div>
                <dt className="text-sm text-slate-600">Correct</dt>
                <dd className="mt-1 font-semibold text-emerald-700">
                  {resultData.correctAnswers}
                </dd>
              </div>

              <div>
                <dt className="text-sm text-slate-600">Incorrect</dt>
                <dd className="mt-1 font-semibold text-rose-700">
                  {resultData.incorrectAnswers}
                </dd>
              </div>

              <div>
                <dt className="text-sm text-slate-600">Unanswered</dt>
                <dd className="mt-1 font-semibold text-amber-700">
                  {resultData.unanswered}
                </dd>
              </div>

            </dl>
          </section>

          <section className="mt-6 overflow-x-auto rounded-2xl border border-slate-200/70 bg-white shadow-sm">

            <h2 className="p-5 text-lg font-semibold">
              Answer Details
            </h2>

            <table
              className="w-full text-left text-sm"
              aria-label="Answer details"
            >

              <thead className="bg-slate-50 text-slate-600">
                <tr>

                  <th className="px-5 py-3 font-semibold whitespace-nowrap">
                    Question
                  </th>

                  <th className="px-5 py-3 font-semibold whitespace-nowrap">
                    Submitted answer
                  </th>

                  <th className="px-5 py-3 font-semibold whitespace-nowrap">
                    Correct answer
                  </th>

                  <th className="px-5 py-3 font-semibold whitespace-nowrap">
                    Outcome
                  </th>

                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {resultData.questions.map((v, i) => {
                  return (
                    <tr key={v._id || i}>

                      <td className="px-5 py-4 font-medium text-slate-900">
                        {i + 1}. {v.question}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {v.selectedAnswer
                          ? v.selectedAnswer + ". " + v[`option${v.selectedAnswer}`]
                          : "Not Answered"}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {v.correctAnswer}. {v[`option${v.correctAnswer}`]}
                      </td>

                      <td className="px-5 py-4 text-slate-600">

                        {!v.selectedAnswer ? (

                          <span className="inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                            Unanswered
                          </span>

                        ) : v.selectedAnswer === v.correctAnswer ? (

                          <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                            Correct
                          </span>

                        ) : (

                          <span className="inline-flex rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">
                            Incorrect
                          </span>

                        )}

                      </td>

                    </tr>
                  );
                })}

              </tbody>
            </table>
          </section>
        </>

      ) : (

        <p className="mt-6 text-center text-slate-500">
          {error || "Result not found"}
        </p>

      )}
    </>
  );
}