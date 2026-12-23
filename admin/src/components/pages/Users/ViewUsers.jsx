import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import iziToast from "izitoast";

export default function ViewUsers() {
  let apiBaseUrl = import.meta.env.VITE_APIBASEPATH;

  let admintoken = useSelector((state) => state.login.admintoken);

  let [userData, setUserData] = useState([]);

  // View Users
  let getUser = () => {
    axios
      .get(`${apiBaseUrl}user/view`, {
        headers: {
          Authorization: `Bearer ${admintoken}`,
        },
      })
      .then((res) => res.data)
      .then((finalRes) => {
        if (finalRes.status === 1) {
          setUserData(finalRes.data);
        }
      })
      .catch(() => {
        iziToast.error({
          title: "Error",
          message: "Unable to load users",
        });
      });
  };

  // Block / Unblock User
let changeStatus = (id) => {
  console.log("User ID:", id);

  axios
    .put(
      `${apiBaseUrl}user/changeStatus`,
      { ids: [id] },
      {
        headers: {
          Authorization: `Bearer ${admintoken}`,
        },
      }
    )
    .then((res) => res.data)
    .then((finalRes) => {
      console.log("Status Response:", finalRes);

      if (finalRes.status === 1) {
        iziToast.success({
          title: "Success",
          message: finalRes.message,
        });

        getUser();
      } else {
        iziToast.error({
          title: "Error",
          message: finalRes.message,
        });
      }
    })
    .catch((error) => {
      console.log("Status Error:", error.response?.data || error.message);

      iziToast.error({
        title: "Error",
        message: "Unable to update user status",
      });
    });
};
  useEffect(() => {
    getUser();
  }, [admintoken]);

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Users
          </h1>

          <p className="mt-2 text-sm text-slate-600">
            View registered participants.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200/70 bg-white shadow-sm">
        <table
          className="w-full text-left text-sm"
          aria-label="Users"
        >
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-5 py-3 font-semibold whitespace-nowrap">
                Name
              </th>

              <th className="px-5 py-3 font-semibold whitespace-nowrap">
                Email
              </th>

              <th className="px-5 py-3 font-semibold whitespace-nowrap">
                Registration Date
              </th>

              <th className="px-5 py-3 font-semibold whitespace-nowrap">
                Status
              </th>

              <th className="px-5 py-3 font-semibold whitespace-nowrap">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {userData.length >= 1 ? (
              userData.map((v) => {
                return (
                  <tr key={v._id}>
                    <td className="px-5 py-4 font-medium text-slate-900">
                      {v.name}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {v.email}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {new Date(v.createdAt).toLocaleDateString("en-IN")}
                    </td>

                    <td className="px-5 py-4">
                      {v.status ? (
                        <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
                          Blocked
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <button
                        onClick={() => changeStatus(v._id)}
                        className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold ${
                          v.status
                            ? "bg-red-50 text-red-600 hover:bg-red-100"
                            : "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                        }`}
                      >
                        {v.status ? "Block" : "Unblock"}
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-6 text-center text-slate-500"
                >
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}