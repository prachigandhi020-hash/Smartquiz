import {
  ArrowRight,
  Brain,
  CircleHelp,
  ClipboardList,
  Folder,
  ListChecks,
  Target,
  Trophy,
  Users,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import iziToast from "izitoast";

export default function Dashboard() {

  let apiBaseUrl = import.meta.env.VITE_APIBASEPATH;

  let admintoken = useSelector(
    (state) => state.login.admintoken
  );

  let [dashboardData, setDashboardData] = useState({
    totalUsers: 0,
    totalCategories: 0,
    totalQuizzes: 0,
    totalQuestions: 0,
    totalAttempts: 0,
    averageScore: 0,
    recentResults: []
  });

  let [loading, setLoading] = useState(true);
  let [error, setError] = useState("");

  let getDashboard = () => {

    setLoading(true);
    setError("");

    axios.get(`${apiBaseUrl}dashboard/view`, {
      headers: {
        Authorization: `Bearer ${admintoken}`
      }
    })
      .then((res) => res.data)
      .then((finalRes) => {

        if (finalRes.status === 1) {
          setDashboardData(finalRes.data);
        } else {
          setError(finalRes.message);

          iziToast.error({
            message: finalRes.message,
            position: "topRight"
          });
        }

      })
      .catch(() => {

        setError("Unable to load dashboard data");

        iziToast.error({
          message: "Unable to load dashboard data",
          position: "topRight"
        });

      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    getDashboard();
  }, [admintoken]);

  return (
    <div className="grid gap-6">

      {/* Welcome Section */}

      <section className="flex min-h-36 items-center justify-between gap-4 rounded-2xl bg-linear-to-r from-[#2563EB] to-[#9333EA] px-5 py-7 text-white shadow-sm sm:px-8">

        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Welcome to SmartQuiz
          </h1>

          <p className="mt-2 text-sm text-blue-50 sm:text-base">
            Manage your quizzes, questions, and results.
          </p>
        </div>

        <span className="hidden size-18 shrink-0 place-items-center rounded-2xl bg-white/15 sm:grid">
          <Brain size={38} strokeWidth={1.5} />
        </span>

      </section>

      {error && (
        <p className="text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Dashboard Statistics */}

      <section
        aria-label="Dashboard statistics"
        className="grid grid-cols-1 gap-4 min-[380px]:grid-cols-2 xl:grid-cols-3"
      >

        {/* Total Users */}

        <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white shadow-sm p-4 sm:p-5">

          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700">
            <Users size={22} />
          </span>

          <div>
            <p className="text-sm text-slate-600">
              Total Users
            </p>

            <p className="mt-1 text-2xl leading-none font-bold tracking-tight">
              {loading || error ? "--" : dashboardData.totalUsers}
            </p>
          </div>

        </div>

        {/* Total Categories */}

        <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white shadow-sm p-4 sm:p-5">

          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-violet-50 text-violet-700">
            <Folder size={22} />
          </span>

          <div>
            <p className="text-sm text-slate-600">
              Categories
            </p>

            <p className="mt-1 text-2xl leading-none font-bold tracking-tight">
              {loading || error ? "--" : dashboardData.totalCategories}
            </p>
          </div>

        </div>

        {/* Total Quizzes */}

        <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white shadow-sm p-4 sm:p-5">

          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
            <ClipboardList size={22} />
          </span>

          <div>
            <p className="text-sm text-slate-600">
              Quizzes
            </p>

            <p className="mt-1 text-2xl leading-none font-bold tracking-tight">
              {loading || error ? "--" : dashboardData.totalQuizzes}
            </p>
          </div>

        </div>

        {/* Total Questions */}

        <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white shadow-sm p-4 sm:p-5">

          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-700">
            <CircleHelp size={22} />
          </span>

          <div>
            <p className="text-sm text-slate-600">
              Questions
            </p>

            <p className="mt-1 text-2xl leading-none font-bold tracking-tight">
              {loading || error ? "--" : dashboardData.totalQuestions}
            </p>
          </div>

        </div>

        {/* Total Attempts */}

        <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white shadow-sm p-4 sm:p-5">

          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-pink-50 text-pink-700">
            <ListChecks size={22} />
          </span>

          <div>
            <p className="text-sm text-slate-600">
              Attempts
            </p>

            <p className="mt-1 text-2xl leading-none font-bold tracking-tight">
              {loading || error ? "--" : dashboardData.totalAttempts}
            </p>
          </div>

        </div>

        {/* Average Score */}

        <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white shadow-sm p-4 sm:p-5">

          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-700">
            <Target size={22} />
          </span>

          <div>
            <p className="text-sm text-slate-600">
              Average Score
            </p>

            <p className="mt-1 text-2xl leading-none font-bold tracking-tight">
              {loading || error
                ? "--"
                : `${dashboardData.averageScore}%`}
            </p>
          </div>

        </div>

      </section>

      {/* Quick Actions */}

      <section className="rounded-2xl border border-slate-200/70 bg-white shadow-sm p-5 sm:p-6">

        <h2 className="mb-4 text-lg font-semibold">
          Quick Actions
        </h2>

        <div className="grid gap-3 sm:grid-cols-2 min-[1350px]:grid-cols-4">

          <Link
            to="/categories/add"
            className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 text-sm font-semibold hover:border-blue-200 hover:bg-blue-50/40"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-violet-50 text-violet-700">
              <Folder size={17} />
            </span>

            Add Category

            <ArrowRight
              size={15}
              className="ml-auto shrink-0 text-slate-400"
            />
          </Link>

          <Link
            to="/quizzes/add"
            className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 text-sm font-semibold hover:border-blue-200 hover:bg-blue-50/40"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-700">
              <ClipboardList size={17} />
            </span>

            Add Quiz

            <ArrowRight
              size={15}
              className="ml-auto shrink-0 text-slate-400"
            />
          </Link>

          <Link
            to="/questions/add"
            className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 text-sm font-semibold hover:border-blue-200 hover:bg-blue-50/40"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-amber-50 text-amber-700">
              <CircleHelp size={17} />
            </span>

            Add Question

            <ArrowRight
              size={15}
              className="ml-auto shrink-0 text-slate-400"
            />
          </Link>

          <Link
            to="/results"
            className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 text-sm font-semibold hover:border-blue-200 hover:bg-blue-50/40"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-700">
              <Trophy size={17} />
            </span>

            View Results

            <ArrowRight
              size={15}
              className="ml-auto shrink-0 text-slate-400"
            />
          </Link>

        </div>

      </section>

      {/* Recent Results */}

      <section className="rounded-2xl border border-slate-200/70 bg-white shadow-sm">

        <div className="flex items-center justify-between gap-3 p-5">

          <h2 className="text-lg font-semibold">
            Recent Results
          </h2>

          <Link
            to="/results"
            className="text-sm inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:underline"
          >
            View all <ArrowRight size={16} />
          </Link>

        </div>

        <div className="overflow-x-auto">

          <table
            className="w-full text-left text-sm"
            aria-label="Recent Results"
          >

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

              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {loading ? (

                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-8 text-center text-slate-500"
                  >
                    Loading results...
                  </td>
                </tr>

              ) : error ? (

                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-8 text-center text-red-600"
                  >
                    {error}
                  </td>
                </tr>

              ) : dashboardData.recentResults.length > 0 ? (

                dashboardData.recentResults.map((v) => {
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

                    </tr>
                  );
                })

              ) : (

                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-8 text-center text-slate-500"
                  >
                    No completed quiz attempts found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
}