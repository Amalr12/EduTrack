import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../Components/Header'
import Footer from '../Components/Footer'

function Mark() {
    return (
        <>
      
            <div className='p-3'>
                <Link to={"/profile"}>
                    <button className='btn bg-black text-white rounded  p-3'>View Profile</button>

                </Link>
            </div>
            <h1 className='text-3xl text-center'>Marks Obtained</h1>
            <div className='flex justify-center items-center mt-10 bg-white '>
                <div className='rounded-lg shadow-lg overflow-x-auto max-w-xl w-full mb-10'>
                    <table className='table-auto w-full  text-center bg-gray-100'>
                        <thead>
                            <tr>
                                <th className="px-4 py-2 text-white border-b border-gray-300 bg-gray-700">Subject</th>
                                <th className="px-4 py-2 text-white border-b border-gray-300 bg-gray-700">Test 1</th>
                                <th className="px-4 py-2 text-white border-b border-gray-300 bg-gray-700">Test 2</th>
                                <th className="px-4 py-2 text-white border-b border-gray-300 bg-gray-700">Project</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="px-4 py-2 border-b border-gray-200">Subject-1</td>
                                <td className='px-4 py-2 border-b border-gray-200'>50</td>
                                <td className='px-4 py-2 border-b border-gray-200'>30</td>
                                <td className='px-4 py-2 border-b border-gray-200'>45</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 border-b border-gray-200">Subject-2</td>
                                <td className="px-4 py-2 border-b border-gray-200">27</td>
                                <td className="px-4 py-2 border-b border-gray-200">20</td>
                                <td className="px-4 py-2 border-b border-gray-200">41</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 border-b border-gray-200">Subject-3</td>
                                <td className="px-4 py-2 border-b border-gray-200">40</td>
                                <td className="px-4 py-2 border-b border-gray-200">30</td>
                                <td className="px-4 py-2 border-b border-gray-200">39</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 border-b border-gray-200">Subject-4</td>
                                <td className="px-4 py-2 border-b border-gray-200">48</td>
                                <td className="px-4 py-2 border-b border-gray-200">50</td>
                                <td className="px-4 py-2 border-b border-gray-200">35</td>
                            </tr>
                        </tbody>
                    </table>

                </div>

            </div>
           
        </>
    )
}

export default Mark