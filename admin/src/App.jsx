import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/common/Layout'
import Login from './components/pages/Login'
import Dashboard from './components/pages/Dashboard'
import AddCategory from './components/pages/Category/AddCategory'
import ViewCategory from './components/pages/Category/ViewCategory'
import AddQuiz from './components/pages/Quiz/AddQuiz'
import ViewQuiz from './components/pages/Quiz/ViewQuiz'
import AddQuestion from './components/pages/Question/AddQuestion'
import ViewQuestion from './components/pages/Question/ViewQuestion'
import ViewUsers from './components/pages/Users/ViewUsers'
import ViewResults from './components/pages/Results/ViewResults'
import ResultDetails from './components/pages/Results/ResultDetails'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="categories/add" element={<AddCategory />} />
          <Route path="categories" element={<ViewCategory />} />
          <Route path="categories/edit/:id" element={<AddCategory />} />
          <Route path="quizzes/add" element={<AddQuiz />} />
          <Route path="quizzes" element={<ViewQuiz />} />
          <Route path="quizzes/edit/:id" element={<AddQuiz />} />
          <Route path="questions/add" element={<AddQuestion />} />
          <Route path="questions" element={<ViewQuestion />} />
          <Route path="questions/edit/:id" element={<AddQuestion />} />
          <Route path="users" element={<ViewUsers />} />
          <Route path="results" element={<ViewResults />} />
         <Route path="/results/details/:id" element={<ResultDetails />} />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
