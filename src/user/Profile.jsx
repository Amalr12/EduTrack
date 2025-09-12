import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import Manageprofile from './Manageprofile';
import Footer from '../Components/Footer';

function Profile({ setIsProfileUpdated }) {

  const [profile, setProfile] = useState({
    id: "1",
    name: " Amal",
    email: " amal@gmail.com",
    phone: " +91 9876543210",
    address: " Mala,Thrissur",
    course: " MEARN",
    joinDate: " 1-5-2025",
    duration: " 6 Months",
    fees: " 50,000"
  });

  return (
    <>

      <div className="p-5 ">
        <h2 className=' text-4xl font-bold text-center'>PROFILE</h2>
        <h4 className='text-xl p-3'>WELCOME <span className='text-blue-700'>{profile.name},</span></h4>
      </div>
      <div className='shadow bg-gray-400 pe-5 md:me-30 md:ms-30'>
        <div className="flex justify-center  p-5 ">
          <img src="https://media.istockphoto.com/id/1337144146/vector/default-avatar-profile-icon-vector.jpg?s=612x612&w=0&k=20&c=BIbFwuv7FxTWvh5S3vB6bkT0Qv8Vn8N5Ffseq84ClGI=" className='w-40 h-40 rounded-full' alt="" />
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 md:text-center items-center'>
          <div className='p-5'>
            <h1 className='text-xl p-2 mb-3'>PERSONAL INFORMATION</h1>
            <div className="mb-2 grid grid-cols-2">
              <label htmlFor="">Name :</label>
              <input value={profile.name} className='border border-blue-200 ' type="text" />
            </div>
            <div className=" mb-2 grid grid-cols-2">
              <label htmlFor="">E-mail :</label>
              <input value={profile.email} className='border border-blue-200 w-full' type="text" />
            </div>
            <div className=" mb-2 grid grid-cols-2">
              <label htmlFor="">Phone :</label>
              <input value={profile.phone} className='border border-blue-200 w-full' type="text" />
            </div>
            <div className=" mb-2 grid grid-cols-2">
              <label htmlFor="">Address :</label>
              <input value={profile.address} className='border border-blue-200 w-full' type="text" />
            </div>
          </div>
          <div className='p-5'>
            <h1 className='text-xl p-2 mb-3'>ACADEMIC DETAILS</h1>
            <div className=" mb-2 grid grid-cols-2">
              <label htmlFor="">Course Selected :</label>
              <input value={profile.course} className='border border-blue-200 w-full' type="text" />
            </div>
            <div className=" mb-2 grid grid-cols-2">
              <label htmlFor="">Date of Joining :</label>
              <input value={profile.joinDate} className='border border-blue-200 w-full' type="text" />
            </div>
            <div className="mb-2 grid grid-cols-2">
              <label htmlFor=""> Course duration:</label>
              <input value={profile.duration} className='border border-blue-200 ' type="text" />
            </div>
            <div className=" mb-2 grid  grid-cols-2">
              <label htmlFor="">Course fees :</label>
              <input value={profile.fees} className='border border-blue-200 w-full' type="text" />
            </div>
          </div>
        </div>
        <div className="text-center p-2 mb-5 pb-5 flex justify-evenly">
          <Link to={"/course"}>
            <button className='bg-black rounded p-2 text-white '>Course Registration </button>

          </Link>
          <Link to={"/Mark"}>  <button className='btn bg-black rounded p-2 text-white'>View Marks</button></Link>
          <Manageprofile ProfileId={profile.id} setProfile={setProfile} setIsProfileUpdated={setIsProfileUpdated} />
          {/* <button className='bg-black text-white rounded p-2'>Update Profile</button> */}
        </div>
      </div>
   </>
  )
}

export default Profile