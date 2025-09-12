import React, { useState } from 'react'
import { FaInstagram } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";
import { FaUserAlt } from "react-icons/fa";
import { Link } from 'react-router-dom';

function Header() {
    const[dropDown,setDropDown]=useState(false)
    return (
        <>
            <div className='flex justify-between items-center p-10 bg-gray-950 '  >
                <div className='flex items-center'>
                 <Link to={"/"} >   <img className='text-white' src="/output-onlinepngtools (2).png" alt="" style={{ width: "80px", height: "80px" }} /></Link>
                    <Link to={"/"} ><h1 className='text-2xl  text-white font-bold flex '>EduTrack</h1></Link>
                </div>
                <div className='text-white  md:flex hidden items-center justify-around '>
                    <FaInstagram className='me-5  text-2xl' />
                    <FaXTwitter className='me-5 text-2xl' />
                    <FaFacebookSquare className='me-5 text-2xl' />
                    <button>
                        
                        <div className="relative  md:flex inline-block z-10">
                            <button onClick={()=>setDropDown(!dropDown)} className="inline-flex w-full justify-center gap-x-1.5 rounded-md text-white px-3 py-2  text-sm font-semibold shadow-xs hover:bg-gray-50 border-gray-950 bg-gray-950 hover:text-gray-950 p-3">
                               <FaUserAlt className='me-5 text-2xl'/>
                              
                            </button>

                            {dropDown&&<div anchor="bottom end" popover className=" p-3 absolute right-0 w-56 origin-top-right rounded-md bg-white shadow-lg outline-1 outline-black/5 transition transition-discrete [--anchor-gap:--spacing(2)] data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in top-15">
                                <div className="py-1 ">
                                   <Link to={"/authform"} > <a href="#" className="block px-4 py-2 text-sm text-gray-700 focus:bg-gray-100 focus:text-gray-900 focus:outline-hidden">Admin</a></Link>
                                   <Link to={"/userlogin"} > <a href="#" className="block px-4 py-2 text-sm text-gray-700 focus:bg-gray-100 focus:text-gray-900 focus:outline-hidden">User</a></Link>
                                
                                    <form action="#" method="POST">
                                       <Link to={"/"} > <button type="submit" className="block w-full px-4 py-2 text-center text-sm text-gray-700 focus:bg-gray-100 focus:text-gray-900 focus:outline-hidden">Sign out</button></Link>
                                    </form>
                                </div>
                            </div>}
                        </div>
                    </button>
                </div>
                 <div className='z-10 md:hidden flex justify-between items-center'>
                 <div className="relative  md:flex inline-block">
                            <button onClick={()=>setDropDown(!dropDown)} className="inline-flex w-full justify-center gap-x-1.5 rounded-md text-white  text-sm font-semibold shadow-xs hover:bg-gray-50 border-gray-950 bg-gray-950 hover:text-gray-950 p-3">
                               <FaUserAlt className='me-5 text-2xl'/>
                              
                            </button>

                            {dropDown&&<div anchor="bottom end" popover className=" p-3 absolute right-0 w-56 origin-top-right rounded-md bg-white shadow-lg outline-1 outline-black/5 transition transition-discrete [--anchor-gap:--spacing(2)] data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in">
                                <div className="py-1">
                                   <Link to={"/admindash"} > <a href="#" className="block px-4 py-2 text-center text-sm text-gray-700 focus:bg-gray-100 focus:text-gray-900 focus:outline-hidden">Admin</a></Link>
                                   <Link to={"/userlogin"} > <a href="#" className="block px-4 py-2 text-center text-sm text-gray-700 focus:bg-gray-100 focus:text-gray-900 focus:outline-hidden">User</a></Link>
                                
                                    <form action="#" method="POST">
                                        <button type="submit" className="block w-full px-4 py-2 text-center text-sm text-gray-700 focus:bg-gray-100 focus:text-gray-900 focus:outline-hidden">Sign out</button>
                                    </form>
                                </div>
                            </div>}
                        </div>              

            </div>
            
            </div>
           
        </>
    )
}

export default Header