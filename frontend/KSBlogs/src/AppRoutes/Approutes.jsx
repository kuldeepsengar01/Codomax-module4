import React from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet
} from 'react-router-dom'

import Navbar from '../Components/Navbar'

import HomePage from '../Pages/HomePage'
import Login from '../Pages/Login'
import Register from '../Pages/Register'
import CreateBlog from '../Pages/CreateBlog'
import Profile from '../Pages/Profile'


// ================= PROTECTED ROUTE =================

const ProtectedRoute = () => {

  const token = localStorage.getItem('isLoggedIn')

  if (!token) {
    return <Navigate to='/login' replace />
  }

  return <Outlet />
}


// ================= MAIN LAYOUT =================

const MainLayout = () => {

  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}


// ================= APP ROUTES =================

const Approutes = () => {

  return (

    <BrowserRouter>

      <Routes>

        {/* ================= LOGIN ================= */}

        <Route
          path='/login'
          element={<Login />}
        />


        {/* ================= REGISTER ================= */}

        <Route
          path='/register'
          element={<Register />}
        />


        {/* ================= PROTECTED PAGES ================= */}

        <Route element={<ProtectedRoute />}>

          <Route element={<MainLayout />}>

            <Route
              path='/'
              element={<HomePage />}
            />

            <Route
              path='/create-blog'
              element={<CreateBlog />}
            />

            <Route
              path='/profile'
              element={<Profile />}
            />

          </Route>

        </Route>


        {/* ================= UNKNOWN URL ================= */}

        <Route
          path='*'
          element={<Navigate to='/' replace />}
        />

      </Routes>

    </BrowserRouter>

  )
}

export default Approutes