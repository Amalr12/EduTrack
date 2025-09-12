
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaRegUserCircle } from "react-icons/fa";
import axios from "axios";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

function UserForm({register}) {
  return (
    <>
<Header/>
    <div className='grid md:grid-cols-3 w-full  bg-[url("https://www.shutterstock.com/image-photo/cyber-security-smartphone-protection-2fa-260nw-2488382255.jpg")] bg-center bg-cover h-[100vh]'>
                <div></div>
                <div className='p-5'>
                    <form action="" className='bg-transparent shadow-2xl p-10 rounded flex  justify-center items-center flex-col w-full'>
                        <div style={{ width: "70x", height: "70px", borderRadius: "50%", border: "1px solid white" }} className='flex justify-center items-center text-white'>
                            <FaRegUserCircle className='text-7xl' />
                        </div>

                        {register ? <h1 className='text-4xl text-white'> User Register</h1> :
                            <h1 className='text-4xl text-white'> User Login</h1>}
    
                        {register && <div className='my-3 w-full'>
                            <label htmlFor="" className='text-white my-3'>User Name</label>
                            <input type="text" placeholder='Username' className='my-3 rounded p-2 w-full bg-white' />
                        </div>
                        }
                        <div className='my-3 w-full'>
                            <label htmlFor="" className='text-white my-3'>Email Id</label>
                            <input type="text" placeholder='Email Id' className='my-3 rounded p-2 w-full bg-white' />
                        </div>

                        <div className='my-3 w-full'>
                            <label htmlFor="" className='text-white my-3'>Password</label>
                            <input type="text" placeholder='Password' className='my-3 rounded p-2 w-full bg-white' />
                        </div>
                        <div className="my-3 w-full">
                            {register ? <button className='w-full bg-pink-600 p-2 rounded text-white hover:bg-black mb-2'>Register</button> :
                                <Link to={"/profile"}><button className='w-full bg-pink-600 p-2 rounded text-white hover:bg-black mb-2'>Login</button></Link>}
                        </div>
                        <div>
                            {register ? <p className='text-pink-600'>Are you Already a User?<Link
                           to={'/profile'} className='text-blue-600 underline'>Login</Link> </p> :
                                <p className='text-pink-600'>Are you a New User <Link to={'/profile'} className='text-black underline'>Register</Link></p>}
                        </div>

                    </form>
                </div>
                <div></div>
            </div>
            <Footer/>
    </>
  )
}

export default UserForm