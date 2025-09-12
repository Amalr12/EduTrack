import { useState } from 'react'
// import 'bootstrap/dist/css/bootstrap.min.css';

import './App.css'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './Pages/LandingPage'

import AdminAuth from './Pages/AdminAuth'
// import UserAuth from './Pages/UserAuth'
// import Amal from './Pages/Amal'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import UserAuth from './Pages/AdminAuth'
import AdminDash from './Pages/AdminDash'

import AdminCourse from './Pages/AdminCourse'
import AdminStudents from './Pages/AdminStudents'
import AdminSettings from './Pages/AdminSettings'
import AuthForm from './Pages/AuthForm'

import Profile from './user/Profile'
import Mark from './user/Mark'
import Course from './user/Course'
import UserForm from './Pages/UserForm'
import Header from './Components/Header'
import Footer from './Components/Footer'
// >>>>>>> 5ddbbbe175e79cdc5cb66011a616d95db2b900bf

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<LandingPage />} />

        {/* <Route path='/adminregister'  element={<AdminAuth register />} /> */}
        <Route path='/authform' element={<AuthForm/>} />
        <Route path='/adminlogin' element={<AdminAuth />} />
        <Route path='/adminregister' element={<AdminAuth />} />
        <Route path='/userregister' element={<UserAuth register />} />
        <Route path='/userform' element={<UserForm register/>} />
        {/* <Route path='/amal' element={<Amal/>}/> */}
        <Route path='/admindash' element={<AdminDash />} />
        {/* your routes/components */}

        {/* Admin pages */}
        <Route path='/admindash' element={<AdminDash />} />
        <Route path='/admincourse' element={<AdminCourse />} />
        <Route path='/adminstudents' element={<AdminStudents />} />
        <Route path='/adminsettings' element={<AdminSettings />} />



        <Route path='/profile' element={<Profile />} />
        <Route path='/Mark' element={<Mark />} />
        <Route path='/course' element={<Course />} />
        <Route />

      </Routes>
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar={false} />
      <Footer/>
    </>
  )
}

// export default App
// import React from 'react'
// import { Route, Routes } from 'react-router-dom'

// function App() {
//   return (
//     <>
//     <Routes>
//       <Route path='/' element={<LandingPage />} />
//       /         {/* <Route path='/adminregister'  element={<AdminAuth register />} /> */}
// //         <Route path='/authform' element={<AuthForm/>} />
// //         <Route path='/adminlogin' element={<AdminAuth />} />
// //         <Route path='/adminregister' element={<AdminAuth />} />
// //         <Route path='/userregister' element={<UserAuth register />} />
// //         <Route path='/userlogin' element={<UserAuth />} />
// //         {/* <Route path='/amal' element={<Amal/>}/> */}
// //         <Route path='/admindash' element={<AdminDash />} />
// //         {/* your routes/components */}

// //         {/* Admin pages */}
// //         <Route path='/admindash' element={<AdminDash />} />
// //         <Route path='/admincourse' element={<AdminCourse />} />
// //         <Route path='/adminstudents' element={<AdminStudents />} />
// //         <Route path='/adminsettings' element={<AdminSettings />} />
//     </Routes>
//     </>
//   )
// }

export default App