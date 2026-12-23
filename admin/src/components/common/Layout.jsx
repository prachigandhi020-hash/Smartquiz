import { Outlet, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Header from './Header'
import Sidebar from './Sidebar'

export default function Layout() {

  let token = useSelector((state) => state.login.admintoken);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-[#F5F7FC] text-[#0F172A] lg:grid lg:grid-cols-[244px_minmax(0,1fr)]">
      <Sidebar />
      <div className="min-w-0">
        <Header />
        <main className="mx-auto max-w-[1440px] p-4 sm:p-7 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}