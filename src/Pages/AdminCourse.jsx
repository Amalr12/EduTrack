import React from 'react'
import Sidebar from '../Components/Sidebar'

function AdminCourse() {
    return (
        <>

            <div className='grid md:grid-cols-[1fr_4fr]'>
                <div>
                    <Sidebar />
                </div>
                <div className='mt-10'>
                    <h1 className='text-center text-3xl font-bold'>Courses</h1>
                    <div className="md:grid grid-cols-3 gap-4 m-5">
                        <div className='  shadow-lg rounded p-3'>
                            <img style={{ width: "100%", height: "400px" }} src="https://d3eqn3hw2x95rk.cloudfront.net/course_image/mearn.jpg" alt="" />
                            <div className='p-3 text-center'>
                                <h1 >Mearn Stack Web Development</h1>
                                <button className='px-3 py-2 bg-blue-500 hover:bg-blue-900 rounded mt-2 text-white'>View More</button>
                            </div>
                        </div>
                        <div  className='  shadow-lg rounded p-3'>
                            <img  style={{ width: "100%", height: "400px" }} src="https://d3eqn3hw2x95rk.cloudfront.net/course_image/mearn.jpg" alt="" />
                           <div className='p-3 text-center'>
                                <h1 >Mearn Stack Web Development</h1>
                                <button className='px-3 py-2 bg-blue-500 hover:bg-blue-900 rounded mt-2 text-white'>View More</button>
                            </div>
                        </div>
                        <div  className='  shadow-lg rounded p-3'>
                            <img  style={{ width: "100%", height: "400px" }} src="https://d3eqn3hw2x95rk.cloudfront.net/course_image/mearn.jpg" alt="" />
                           <div className='p-3 text-center'>
                                <h1 >Mearn Stack Web Development</h1>
                                <button className='px-3 py-2 bg-blue-500 hover:bg-blue-900 rounded mt-2 text-white'>View More</button>
                            </div>
                        </div>
                    </div>
                    <div className="md:grid grid-cols-3 gap-4 m-5">
                        <div className='  shadow-lg rounded p-3'>
                            <img style={{ width: "100%", height: "400px" }} src="https://d3eqn3hw2x95rk.cloudfront.net/course_image/mearn.jpg" alt="" />
                           <div className='p-3 text-center'>
                                <h1 >Mearn Stack Web Development</h1>
                                <button className='px-3 py-2 bg-blue-500 hover:bg-blue-900 rounded mt-2 text-white'>View More</button>
                            </div>
                        </div>
                        <div  className='  shadow-lg rounded p-3'>
                            <img  style={{ width: "100%", height: "400px" }} src="https://d3eqn3hw2x95rk.cloudfront.net/course_image/mearn.jpg" alt="" />
                            <div className='p-3 text-center'>
                                <h1 >Mearn Stack Web Development</h1>
                                <button className='px-3 py-2 bg-blue-500 hover:bg-blue-900 rounded mt-2 text-white'>View More</button>
                            </div>
                        </div>
                        <div  className='  shadow-lg rounded p-3'>
                            <img  style={{ width: "100%", height: "400px" }} src="https://d3eqn3hw2x95rk.cloudfront.net/course_image/mearn.jpg" alt="" />
                             <div className='p-3 text-center'>
                                <h1 >Mearn Stack Web Development</h1>
                                <button className='px-3 py-2 bg-blue-500 hover:bg-blue-900 rounded mt-2 text-white'>View More</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AdminCourse