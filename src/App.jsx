import { useState } from 'react'
// import 'bootstrap/dist/css/bootstrap.min.css';

import './App.css'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './Pages/LandingPage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path='/' element={<LandingPage/>} />
        <Route/>
      </Routes>
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar={false} />
    </>
  )
}

export default App
