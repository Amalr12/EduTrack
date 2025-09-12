import React, { useState } from 'react'
import Sidebar from '../Components/Sidebar'
import { FaBook, FaUsers, FaUserSecret } from 'react-icons/fa6'
import { FcGraduationCap } from 'react-icons/fc'
import { FaBookReader } from 'react-icons/fa'
import { RiGraduationCapFill } from 'react-icons/ri'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { Link } from 'react-router-dom'

function AdminDash() {
    const [studentdeltails, setStudentDetails] = useState([])
    return (
        <>
       
            <div className="grid md:grid-cols-[1fr_4fr]">
                <div>
                    <Sidebar />
                </div>
                <div>
                 
                    <div className='p-4'>
                        <di className='md:grid grid-cols-3'>
                            <div className="px-5">
                                <div className="grid grid-cols-[1fr_3fr] bg-blue-700 rounded p-4 text-white h-40">
                                    <div className='flex justify-center items-center'>
                                        <FaBookReader className='text-3xl ' /></div>
                                    <div className='text-2xl font-bold'>
                                        <Link to={"/admincourse"} ><h1>Courses</h1></Link>
                                        <h1>6</h1>
                                    </div>
                                </div>
                            </div>
                            <div className="px-5">
                                <div className="grid grid-cols-[1fr_3fr] bg-green-500 rounded p-4 text-white h-40">
                                    <div className='flex justify-center items-center'><FaUsers className='text-3xl' /></div>
                                    <div className='text-2xl font-bold'>
                                        <Link to={"/adminstudents"} ><h1>Students</h1></Link>
                                        <h1>30</h1>
                                    </div>
                                </div>
                            </div>
                            <div className="px-5">
                                <div className="grid grid-cols-[1fr_3fr] bg-orange-400 rounded p-4 text-white h-40">
                                    <div className='flex justify-center items-center'><RiGraduationCapFill className='text-3xl' /></div>
                                    <div className='text-2xl font-bold'>
                                        <h1>Departments</h1>
                                        <h1>6</h1>
                                    </div>
                                </div>
                            </div>
                        </di>
                        <h1 className='text-2xl text-center mt-10 font-bold'>Placement curve</h1>
                        <div className='mt-5'>
                            <img src="/Your paragraph text.jpg" alt="" />
                        </div>
                    </div>
                </div>
            </div>
           

            
        </>
    )
}

export default AdminDash