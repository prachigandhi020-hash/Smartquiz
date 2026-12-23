
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import iziToast from "izitoast";

export default function ViewCategory() {

  let apiBaseUrl = import.meta.env.VITE_APIBASEPATH;

  let token = useSelector((state) => state.login.admintoken);

  let [categoryData, setCategoryData] = useState([]);


  // View Category

  let getCategory = () => {

    axios.get(`${apiBaseUrl}category/view`, {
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

  useEffect(() => {
    getCategory();
  }, []);


  // Delete Category

  let deleteCategory = (id) => {

    if (window.confirm("Are you sure you want to delete this category?")) {

      axios.delete(`${apiBaseUrl}category/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then((res) => res.data)
      .then((finalRes) => {

        if (finalRes.status === 1 && finalRes.data?.deletedCount === 1) {

          iziToast.success({
            title: "Success",
            message: finalRes.message,
            position: "topRight"
          });

          getCategory();

        } else {

          iziToast.error({
            title: "Error",
            message: finalRes.status === 1
              ? "Category not found"
              : finalRes.message,
            position: "topRight"
          });

          getCategory();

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


  // Change Category Status

  let changeStatus = (id) => {

    let obj = {
      ids: [id]
    };

    axios.put(`${apiBaseUrl}category/changeStatus`, obj, {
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

        getCategory();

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
            Categories
          </h1>

          <p className="mt-2 text-sm text-slate-600">
            Browse your quiz categories.
          </p>
        </div>

        <Link
          to="/categories/add"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-linear-to-r from-[#2563EB] to-[#9333EA] px-4 py-2.5 text-sm font-semibold text-white"
        >
          <Plus size={16} /> Add Category
        </Link>

      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200/70 bg-white shadow-sm">

        <table className="w-full text-left text-sm" aria-label="Categories">

          <thead className="bg-slate-50 text-slate-600">

            <tr>

              <th className="px-5 py-3 font-semibold whitespace-nowrap">
                Category name
              </th>

              <th className="px-5 py-3 font-semibold whitespace-nowrap">
                Status
              </th>

              <th className="px-5 py-3 font-semibold whitespace-nowrap">
                Actions
              </th>

            </tr>

          </thead>

          <tbody className="divide-y divide-slate-100">

            {
              categoryData.length >= 1
              ?
              categoryData.map((v) => {

                return (

                  <tr key={v._id}>

                    <td className="px-5 py-4 font-medium text-slate-900">
                      {v.name}
                    </td>

                    <td className="px-5 py-4 text-slate-600">

                      {
                        v.status
                        ?
                        <button
                          type="button"
                          onClick={() => changeStatus(v._id)}
                          className="inline-flex cursor-pointer rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700"
                        >
                          Active
                        </button>
                        :
                        <button
                          type="button"
                          onClick={() => changeStatus(v._id)}
                          className="inline-flex cursor-pointer rounded-full bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700"
                        >
                          Inactive
                        </button>
                      }

                    </td>

                    <td className="px-5 py-4 text-slate-600">

                      <div className="flex gap-2">

                        <Link
                          to={`/categories/edit/${v._id}`}
                          aria-label="Edit category"
                          className="rounded-lg bg-blue-50 p-2 text-blue-700"
                        >
                          <Pencil size={16} />
                        </Link>

                        <button
                          type="button"
                          onClick={() => deleteCategory(v._id)}
                          aria-label="Delete category"
                          className="cursor-pointer rounded-lg bg-rose-50 p-2 text-rose-700"
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>

                    </td>

                  </tr>

                );

              })
              :
              <tr>

                <td colSpan={3} className="px-5 py-4 text-center">
                  No Category Found
                </td>

              </tr>
            }

          </tbody>

        </table>

      </div>
    </>
  );
}
