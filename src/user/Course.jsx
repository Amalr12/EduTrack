import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import Header from '../Components/Header';
import Footer from '../Components/Footer';

function Course() {
    const courses = [
        { id: 1, name: "Web Development", description: "Learn HTML, CSS, and JavaScript." },
        { id: 2, name: "Python Programming", description: "Get started with Python programming." },
        { id: 3, name: "Data Science", description: "Analyze data with Python and machine learning." },
        { id: 4, name: "Java", description: "Learn basics and coding." },
        { id: 5, name: "UI/UX", description: "Designing Basics." },
        { id: 6, name: "C++", description: "Get to know all about Object oriented programming." }


    ];

    const [selectedCourse, setSelectedCourse] = useState();

    const handleRegister = (course) => {
        setSelectedCourse(course);
        alert(`You have registered for ${course.name}!`);
    };


    const [filterText, setFilterText] = useState('');
    const [sortBy, setSortBy] = useState('');


    const displayedCourses = courses.filter(course => course.name.toLowerCase().includes(filterText.toLowerCase()))
        .sort((a, b) => {
            if (sortBy === 'name') {
                if (a.name.toLowerCase() < b.name.toLowerCase()) {
                    return -1;
                }
                if (a.name.toLowerCase() > b.name.toLowerCase()) {
                    return 1;
                }
                return 0;
            }

            return 0;
        });

    return (
        <>


            <div className="">
                <h1 className='text-2xl font-bold text-center p-3'>Choose A Course</h1>
                <Link to={"/profile"}>
                    <button className='bg-black text-white rounded p-2 m-3'>Back</button>

                </Link>
                <input
                    type="text"
                    placeholder="Search courses..."
                    value={filterText}
                    onChange={(e) => setFilterText(e.target.value)}
                    className="p-2 mb-4 border rounded"
                />

                <select onChange={(e) => setSortBy(e.target.value)} className="p-2 mb-4 border rounded">
                    <option value="">Sort By</option>
                    <option value="name">Name</option>
                </select>

                <div className='grid md:grid-cols-3 text-center'>
                    {displayedCourses.map((course) => (
                        <div key={course.id} className=" m-5 border rounded-full bg-gray-700 text-white border-blue-950 p-3">
                            <h1 className='text-xl text-center p-2'>{course.name}</h1>
                            <p className='p-2'>{course.description}</p>
                            <button onClick={() => { handleRegister(course) }} className='btn bg-amber-200 text-black rounded px-4 p-2'>Join</button>
                        </div>))}
                </div>
            </div>
          
        </>
    )
}

export default Course