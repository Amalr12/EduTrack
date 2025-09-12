import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './Pages/LandingPage'
import Profile from './user/Profile'
import Mark from './user/Mark'
import Course from './user/Course'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/Mark' element={<Mark />} />
        <Route path='/course' element={<Course />} />
        <Route />
      </Routes>
    </>
  )
}

export default App
