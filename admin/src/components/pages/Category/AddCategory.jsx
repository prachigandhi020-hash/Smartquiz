
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import iziToast from "izitoast";

export default function AddCategory() {

  let apiBaseUrl = import.meta.env.VITE_APIBASEPATH;

  let token = useSelector((state) => state.login.admintoken);

  let navigate = useNavigate();

  let { id } = useParams();

  let [categoryName, setCategoryName] = useState("");
  let [status, setStatus] = useState(true);

  // Get Category Details

  let getCategoryDetails = () => {

    axios.get(`${apiBaseUrl}category/getdetail/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then((res) => res.data)
    .then((finalRes) => {

      if (finalRes.status === 1) {

        setCategoryName(finalRes.data.name);
        setStatus(finalRes.data.status);

      } else {

        iziToast.error({
          title: "Error",
          message: finalRes.message,
          position: "topRight"
        });

        navigate("/categories");

      }

    })
    .catch((error) => {

      iziToast.error({
        title: "Error",
        message: "Unable to load category",
        position: "topRight"
      });

      navigate("/categories");

    });

  };

  useEffect(() => {

    if (id) {
      getCategoryDetails();
    } else {
      setCategoryName("");
      setStatus(true);
    }

  }, [id]);


  // Add and Update Category

  let saveCategory = (event) => {

    event.preventDefault();

    let obj = {
      name: categoryName,
      status: status
    };
    console.log(obj);
    
    if (id) {

      // Update Category

      axios.put(`${apiBaseUrl}category/update/${id}`, obj, {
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

          navigate("/categories");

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

    } else {

      // Add Category

      axios.post(`${apiBaseUrl}category/create`, obj, {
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

          navigate("/categories");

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

    }

  };

  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        {id ? "Edit Category" : "Add Category"}
      </h1>

      <p className="mt-2 text-sm text-slate-600">
        Set a name and status for the category.
      </p>

      <form
        onSubmit={saveCategory}
        className="mt-6 max-w-3xl rounded-2xl border border-slate-200/70 bg-white shadow-sm p-5 sm:p-7"
      >

        <div className="grid gap-5 sm:grid-cols-2">

          <label className="grid min-w-0 gap-2 text-sm font-medium">
            Category name

            <input
              type="text"
              name="name"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              required
              placeholder="e.g. Science"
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
            to="/categories"
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-linear-to-r from-[#2563EB] to-[#9333EA] px-4 py-2.5 text-sm font-semibold text-white"
          >
            {id ? "Update Category" : "Add Category"}
          </button>

        </div>

      </form>
    </>
  );
}
