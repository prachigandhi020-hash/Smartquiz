import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import iziToast from "izitoast";

export default function ViewResults() {

  let apiBaseUrl = import.meta.env.VITE_APIBASEPATH;
  let admintoken = useSelector((state) => state.login.admintoken);

  let [resultData, setResultData] = useState([]);
  let [loading, setLoading] = useState(true);
  let [error, setError] = useState("");

  let getResult = () => {
    setLoading(true);
    setError("");

    axios.get(`${apiBaseUrl}result/view`, {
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
      .catch((error) => {

  let message =
    error.response?.data?.message ||
    "Unable to load results";

  console.log(message);

  setError(message);

  iziToast.error({
    message: message,
    position: "topRight"
  });

})
      .finally(() => {
        setLoading(false);
      });
  };

 useEffect(() => {

  if (admintoken) {
    getResult();
  } else {
    setLoading(false);
    setError("Please login again");
  }

}, [admintoken]);

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Results
          </h1>

          <p className="mt-2 text-sm text-slate-600">
            Review completed quiz attempts.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200/70 bg-white shadow-sm">

        <table className="w-full text-left text-sm" aria-label="Results">

          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-5 py-3 font-semibold whitespace-nowrap">
                User name
              </th>

              <th className="px-5 py-3 font-semibold whitespace-nowrap">
                Quiz name
              </th>

              <th className="px-5 py-3 font-semibold whitespace-nowrap">
                Score
              </th>

              <th className="px-5 py-3 font-semibold whitespace-nowrap">
                Percentage
              </th>

              <th className="px-5 py-3 font-semibold whitespace-nowrap">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">

            {loading ? (
              <tr>
                <td colSpan={5} className="px-5 py-8 text-center text-slate-500">
                  Loading results...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={5} className="px-5 py-8 text-center text-red-600">
                  {error}
                </td>
              </tr>
            ) : resultData.length > 0 ? (

              resultData.map((v) => {
                return (
                  <tr key={v._id}>

                    <td className="px-5 py-4 font-medium text-slate-900">
                      {v.user?.name || "Unknown User"}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {v.quizName}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {v.score} / {v.totalQuestions}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                        v.percentage >= 75
                          ? "bg-emerald-50 text-emerald-700"
                          : v.percentage >= 50
                          ? "bg-amber-50 text-amber-700"
                          : "bg-rose-50 text-rose-700"
                      }`}>
                        {v.percentage}%
                      </span>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      <Link
                        to={`/results/details/${v._id}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:underline whitespace-nowrap"
                      >
                        View Details <ArrowUpRight size={15} />
                      </Link>
                    </td>

                  </tr>
                );
              })

            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-8 text-center text-slate-500"
                >
                  No completed quiz attempts found.
                </td>
              </tr>
            )}

          </tbody>
        </table>
      </div>
    </>
  );
}