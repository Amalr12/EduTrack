import React from 'react'
import Sidebar from '../Components/Sidebar'
import { FaHome } from 'react-icons/fa'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { IoIosInformationCircle } from 'react-icons/io'
import { MdManageAccounts, MdOutlineLineStyle, MdOutlineSecurity, MdRoomPreferences, MdSubscriptions } from 'react-icons/md'

function AdminSettings() {
  return (
    <>
      <Header/>
      <div className='grid md:grid-cols-[1fr_4fr]'>
        <div>
          <Sidebar />
        </div>
        <div className='p-5'>
          <h1 className='text-2xl font-bold'> Settings</h1>
          <div className='mt-10'>
            <h1></h1>
            <div className='mb-3 flex'>
            <input type="radio" name='' id='' className='' />
            <label htmlFor="" className='flex ms-5'><IoIosInformationCircle className='me-3 mt-1' />Information</label>
          </div>
          <div className='mb-3 flex'>
            <input type="radio" name='' id='' className='' />
            <label htmlFor="" className='flex ms-5'><MdManageAccounts className='me-3 mt-1' />Manage Accounts</label>
          </div>
          <div className='mb-3 flex'>
            <input type="radio" name='' id='' className='' />
            <label htmlFor="" className='flex ms-5'><MdRoomPreferences className='me-3 mt-1' />Preferences</label>
          </div>
          <div className='mb-3 flex'>
            <input type="radio" name='' id='' className='' />
            <label htmlFor="" className='flex ms-5'><MdOutlineLineStyle className='me-3 mt-1' />Behavior</label>
          </div>
          <div className='mb-3 flex'>
            <input type="radio" name='' id='' className='' />
            <label htmlFor="" className='flex ms-5'><MdSubscriptions className='me-3 mt-1' />Subscription</label>
          </div>
          <br />
          <div className='mb-3 flex'>
            <input type="radio" name='' id='' className='' />
            <label htmlFor="" className='flex ms-5'><MdOutlineSecurity className='me-3 mt-1' />Privacy & Security</label>
          </div>
          <div className='mb-3 flex'>
            <input type="radio" name='' id='' className='' />
            <label htmlFor="" className='flex ms-5'><FaHome className='me-3 mt-1' />Home</label>
          </div>
          
          <br />
          
          </div>
          
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default AdminSettings