import { Brain, ChevronDown, CircleHelp, ClipboardList, Folder, LayoutDashboard, LogOut, Trophy, Users } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { removeToken } from '../../redux/loginSlice'

export default function Sidebar() {

  let dispatch = useDispatch();

  let navigate = useNavigate();

  let logout = () => {

    localStorage.removeItem("adminToken");

    dispatch(removeToken());

    navigate("/login", { replace: true });

  };

  const item = 'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 aria-[current=page]:bg-blue-50 aria-[current=page]:text-blue-700'

  return (
    <aside className="border-b border-slate-200 bg-white p-4 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:overflow-y-auto lg:border-r lg:border-b-0">

      <Link to="/dashboard" className="flex items-center gap-3 px-2 py-1">
        <span className="grid size-10 place-items-center rounded-xl bg-linear-to-br from-[#2563EB] to-[#9333EA] text-white">
          <Brain size={22} aria-hidden="true" />
        </span>

        <span className="text-lg leading-tight font-bold">
          SmartQuiz
          <span className="block text-xs font-medium text-slate-500">
            Admin Panel
          </span>
        </span>
      </Link>

      <nav aria-label="Main navigation" className="mt-4 grid gap-1 sm:grid-cols-2 lg:mt-8 lg:grid-cols-1">

        <NavLink end to="/dashboard" className={item}>
          <LayoutDashboard size={18} /> Dashboard
        </NavLink>

        <details className="group has-[[aria-current=page]]:[&>summary]:font-semibold has-[[aria-current=page]]:[&>summary]:text-blue-700">

          <summary className={item + ' cursor-pointer list-none [&::-webkit-details-marker]:hidden'}>
            <Folder size={18} /> Categories
            <ChevronDown size={15} className="ml-auto group-open:rotate-180" />
          </summary>

          <div className="ml-5 border-l border-slate-200 pl-2">
            <NavLink end to="/categories/add" className={item}>
              Add Category
            </NavLink>

            <NavLink end to="/categories" className={item}>
              View Categories
            </NavLink>
          </div>

        </details>

        <details className="group has-[[aria-current=page]]:[&>summary]:font-semibold has-[[aria-current=page]]:[&>summary]:text-blue-700">

          <summary className={item + ' cursor-pointer list-none [&::-webkit-details-marker]:hidden'}>
            <ClipboardList size={18} /> Quizzes
            <ChevronDown size={15} className="ml-auto group-open:rotate-180" />
          </summary>

          <div className="ml-5 border-l border-slate-200 pl-2">
            <NavLink end to="/quizzes/add" className={item}>
              Add Quiz
            </NavLink>

            <NavLink end to="/quizzes" className={item}>
              View Quizzes
            </NavLink>
          </div>

        </details>

        <details className="group has-[[aria-current=page]]:[&>summary]:font-semibold has-[[aria-current=page]]:[&>summary]:text-blue-700">

          <summary className={item + ' cursor-pointer list-none [&::-webkit-details-marker]:hidden'}>
            <CircleHelp size={18} /> Questions
            <ChevronDown size={15} className="ml-auto group-open:rotate-180" />
          </summary>

          <div className="ml-5 border-l border-slate-200 pl-2">
            <NavLink end to="/questions/add" className={item}>
              Add Question
            </NavLink>

            <NavLink end to="/questions" className={item}>
              View Questions
            </NavLink>
          </div>

        </details>

        <NavLink to="/users" className={item}>
          <Users size={18} /> Users
        </NavLink>

        <NavLink to="/results" className={item}>
          <Trophy size={18} /> Results
        </NavLink>

      </nav>

      <div className="mt-4 border-t border-slate-100 pt-3 lg:mt-auto">

        <button
          type="button"
          onClick={logout}
          className={item + ' w-full cursor-pointer'}
        >
          <LogOut size={18} /> Logout
        </button>

      </div>

    </aside>
  )
}