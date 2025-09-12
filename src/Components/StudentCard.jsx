import React, { useState } from 'react'
import { ImCross } from 'react-icons/im'
import { deleteStudentAPI, editStudentAPI } from '../Services/allApi';

function StudentCard({ student, setIsStudentAdded }) {
  console.log(student);
  const[studentdeltails,setStudentDetails]=useState()
  const[studentData,setStudentData]=useState({
    
  })

  const handleDelete = async (id) => {
    console.log(id);

    try {
      const result = await deleteStudentAPI(id)
      console.log(result);
      setIsStudentAdded(result)

    } catch (error) {
      console.log(error);

    }

  }
  const handleEdit=async(id)=>{
    console.log(id);
    try {
      const result= await editStudentAPI(id)
      console.log(result);
      setStudentDetails(result.data)
      setModal(true)
      
    } catch (error) {
      console.log(error);
      
    }
    

  }

  const [modal, setModal] = useState(false)
  return (
    <>
      <div className='rounded shadow'>
        <div style={{ borderRadius: "50%" }} className=' justify-center flex p-3'>
          <img style={{ width: "100px", height: "100px", borderRadius: "80%" }} src={student?.image} alt="" />
        </div>
        <div className='  text-center p-10'>

          <h1>Name :{student?.name}</h1>
          <h1>Email ID: {student?.email}</h1>
          <h1>Phone Number: {student?.phone}</h1>
          <h1>Course: {student?.course}</h1>
          <div className='p-3'>
            {/* <button onClick={() => {setModal(true),handleEdit(student?.id)}}  className='px-4 py-3 bg-blue-500 rounded'>Edit</button> */}
            <button onClick={() => handleDelete(student?.id)} className='px-4 py-3 bg-red-500 rounded ms-5'>Delete</button>
          </div>

        </div>

      </div>
      {modal && <div id="dialog" aria-labelledby="dialog-title" className="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent">
        <div className="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></div>

        <div className="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
          <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all ">
            <div className="flex justify-between bg-black text-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <h1 className='text-xl'>Edit Student</h1>
              <ImCross onClick={() => setModal(false)} />
            </div>

            <div className=' p-4'>
              <div className="md:grid grid-cols-1 ">
                <div className='px-2 '>

                  <div className='mb-3'>
                    <label htmlFor="">Full Name</label>
                    <input onChange={(e) => setStudentData({ ...studentData, name: e.target.value })} type="text" placeholder='Full Name' className='p-2 border border-gray-900 w-full rounded ' value={student?.name}/>
                  </div>
                  <div className='mb-3'>
                    <label htmlFor="">Email ID</label>
                    <input onChange={(e) => setStudentData({ ...studentData, email: e.target.value })} type="text" placeholder='Email Id' className='p-2 border border-gray-900 w-full rounded 'value={student?.email} />
                  </div>
                  <div className='mb-3'>
                    <label htmlFor="">Phone Number</label>
                    <input onChange={(e) => setStudentData({ ...studentData, phone: e.target.value })} type="text" placeholder='Email Id' className='p-2 border border-gray-900 w-full rounded ' value={student?.phone}/>
                  </div>
                  <div className='mb-3'>
                    <label htmlFor="">Course Name</label>
                    <input onChange={(e) => setStudentData({ ...studentData, course: e.target.value })} type="text" placeholder='Email Id' className='p-2 border border-gray-900 w-full rounded ' value={student?.course}/>
                  </div>name
                   <div className="mb-3">
                    <label htmlFor="">Image URL</label>
                    <input onChange={(e) => setStudentData
                      ({ ...studentData, image: e.target.value })} type="text" placeholder='Image URL' className='p-2 border border-gray-900 w-full rounded' value={student?.image}/>

                  </div>

                </div>

              </div>

              <div>
                
                <div className='bg-gray-100 mt-2 px-4 py-3 sm:flex justify-end'>
                  <button className='bg-amber-600 px-4 py-3  text-white inline-flex  rounded-md'>close</button>
                  <button className='bg-green-600 px-4 py-3   text-white ms-2 inline-flex rounded-md'>Update</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>}
    </>
  )
}

export default StudentCard