import React from 'react'
import { FaHome } from 'react-icons/fa'
import { FaUsers } from 'react-icons/fa6'
import { FcGraduationCap } from 'react-icons/fc'
import { IoMdSettings } from 'react-icons/io'
import { PiBooksFill } from 'react-icons/pi'
import { RiGraduationCapFill } from 'react-icons/ri'
import { useNavigate } from 'react-router-dom'

function Sidebar() {

    const navigate=useNavigate()
    const filter=(data)=>{
        if(data=="home"){
            navigate("/admindash")
        }else if(data=="courses"){
            navigate("/admincourse")
        }else if(data=="students"){
            navigate("/adminstudents")
        }
        else if(data=="settings"){
            navigate("/adminsettings")
        }else{
            navigate("*")
        }

    }
    return (
        <>
            <div className='flex w-full bg-gray-300 md:h-full items-center flex-col'>
                <h1>Admin Portal</h1>
                <div className='my-10'>
                    <img src="https://www.shareicon.net/data/256x256/2016/04/14/492851_admin_256x256.png" alt="" style={{ width: "170px", height: "170px", borderRadius: "50%" }} />
                </div>
                <h1 className='text-3xl'>Welcome <span className='font-bold'> Admin</span></h1>

               <div className='mt-10'>
                    <div className='mb-3 flex' onClick={()=>filter("home")}>
                        <input type="radio" name='' id='' className='' />
                        <label htmlFor="" className='flex ms-5'><FaHome className='me-3 mt-1' />Home</label>
                    </div>
                    <div className='mb-4 flex'  onClick={()=>filter("courses")}>
                        <input type="radio" name='' id='' className='' />
                        <label htmlFor="" className='flex ms-5'><RiGraduationCapFill className='me-3 mt-1' />Courses</label>
                    </div>
                    <div className='mb-4 flex'  onClick={()=>filter("students")}>
                        <input type="radio" name='' id='' className='' />
                        <label htmlFor="" className='flex ms-5'><FaUsers className='me-3 mt-1' />Students</label>
                    </div>
                    <div className='mb-4 flex'  onClick={()=>filter("settings")}>
                        <input type="radio" name='' id='' className='' />
                        <label htmlFor="" className='flex ms-5'><IoMdSettings className='me-3 mt-1' />Settings</label>
                    </div>
                </div>

            </div>

        </>
    )
}

export default Sidebar