import axios from "axios";
import { Brain } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setToken } from "../../redux/loginSlice";

export default function Login() {

  let apiBaseUrl = import.meta.env.VITE_APIBASEPATH;

  let navigate = useNavigate();

  let dispatch = useDispatch();

  let adminlogin = (event) => {

    event.preventDefault();

    let loginData = {
      email: event.target.email.value,
      password: event.target.password.value
    };

    axios.post(`${apiBaseUrl}auth/login`, loginData)
      .then((res) => res.data)
      .then((finalRes) => {

       if (finalRes.status === 1 && finalRes.token) {

  localStorage.setItem("adminToken", finalRes.token);

  dispatch(setToken(finalRes.token));

  alert(finalRes.message);

  navigate("/dashboard");

} else {

  alert(finalRes.status === 1
    ? "Admin token not received"
    : finalRes.message);

}

      })
      .catch((error) => {
        console.log(error);
        alert("Something went wrong");
      });
  };

  return (
    <main className="grid min-h-screen place-items-center bg-[#F5F7FC] p-4 text-[#0F172A]">

      <section className="w-full max-w-md rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm sm:p-9">

        <div className="mb-7 text-center">

          <span className="mx-auto mb-4 grid size-12 place-items-center rounded-xl bg-linear-to-br from-[#2563EB] to-[#9333EA] text-white">
            <Brain size={25} />
          </span>

          <h1 className="text-2xl font-bold tracking-tight">
            SmartQuiz Admin Login
          </h1>

        </div>

        <form onSubmit={adminlogin} className="grid gap-5">

          <label className="grid gap-2 text-sm font-medium">
            Email

            <input
              type="email"
              name="email"
              required
              placeholder="admin@example.com"
              className="rounded-lg border border-slate-200 px-3 py-2.5 font-normal"
            />

          </label>

          <label className="grid gap-2 text-sm font-medium">
            Password

            <input
              type="password"
              name="password"
              required
              placeholder="Enter password"
              className="rounded-lg border border-slate-200 px-3 py-2.5 font-normal"
            />

          </label>

          <button
            type="submit"
            className="rounded-lg bg-linear-to-r from-[#2563EB] to-[#9333EA] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Login
          </button>

        </form>

      </section>

    </main>
  );
}