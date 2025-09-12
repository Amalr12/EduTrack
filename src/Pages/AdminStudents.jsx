import React, { useEffect, useState } from 'react'
import Sidebar from '../Components/Sidebar'
import { ImCross } from 'react-icons/im'
import StudentCard from '../Components/StudentCard'
import { addStudentAPI, deleteStudentAPI, getStudentAPI } from '../Services/allApi'

function AdminStudents() {
  const [modal, setModal] = useState(false)

  const [studentdeltails, setStudentDetails] = useState([])
  const [isStudentAdded, setIsStudentAdded] = useState()

  const [studentData, setStudentData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    image: ""
  })
  console.log(studentData);

  const handleAddStudent = async () => {
    const { name, email, phone, course, image } = studentData
    console.log(studentData);

    if (!name || !email || !phone || !course || !image) {
      alert(`Fill the Details`)
    } else {
      try {
        const result = await addStudentAPI(studentData)
        console.log(result);
        setIsStudentAdded(result)


      } catch (error) {
        console.log(error);

      }
    }
  }

  const getAllStudents = async () => {
    try {
      const result = await getStudentAPI()
      console.log(result);
      setStudentDetails(result.data)
      setModal(false)


    } catch (error) {
      console.log(error);

    }
  }
  console.log(studentdeltails);


  useEffect(() => {
    getAllStudents()
  }, [isStudentAdded])

 





  return (
    <>

      <div className='grid md:grid-cols-[1fr_4fr]'>
        <div>
          <Sidebar />
        </div>
        <div className='p-5'>
          <h1 className='text-center text-3xl font-bold'>Students</h1>
          <div className='md:grid grid-cols-[8fr_1fr] m-10 items-center flex'>
            <div>
              <h1 className='font-bold'>Total No.of Students : <span>{studentdeltails?.length}</span></h1>
            </div>
            <div>
              <button onClick={() => setModal(true)} className='bg-blue-500 text-white font-bold px-4 py-3 rounded '>Add Student</button>
            </div>

          </div>
          <div className="md:grid grid-cols-3 gap-4 p-5">

            {
              studentdeltails?.length > 0 ? (
                studentdeltails.map((student) => (
                  <div>
                    <StudentCard setIsStudentAdded={setIsStudentAdded} setStudentDetails={setStudentDetails} student={student} />
                  </div>
                ))
              ) : <h1 className='text-red-700 text-2xl'>No Students added</h1>

            }


          </div>

          <div>

          </div>
        </div>
      </div>

      {modal && <div id="dialog" aria-labelledby="dialog-title" className="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent">
        <div className="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></div>

        <div className="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
          <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all ">
            <div className="flex justify-between bg-black text-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <h1 className='text-xl'>Add Student</h1>
              <ImCross onClick={() => setModal(false)} />
            </div>

            <div className=' p-4'>
              <div className="md:grid grid-cols-1">
                <div className='px-2'>

                  <div className='mb-3'>
                    <label htmlFor="">Full Name</label>
                    <input onChange={(e) => setStudentData({ ...studentData, name: e.target.value })} type="text" placeholder='Full Name' className='p-2 border border-gray-900 w-full rounded ' />
                  </div>
                  <div className='mb-3'>
                    <label htmlFor="">Email ID</label>
                    <input onChange={(e) => setStudentData({ ...studentData, email: e.target.value })} type="text" placeholder='Email Id' className='p-2 border border-gray-900 w-full rounded ' />
                  </div>
                  <div className='mb-3'>
                    <label htmlFor="">Phone Number</label>
                    <input onChange={(e) => setStudentData({ ...studentData, phone: e.target.value })} type="text" placeholder='Email Id' className='p-2 border border-gray-900 w-full rounded ' />
                  </div>
                  <div className='mb-3'>
                    <label htmlFor="">Course Name</label>
                    <input onChange={(e) => setStudentData({ ...studentData, course: e.target.value })} type="text" placeholder='Email Id' className='p-2 border border-gray-900 w-full rounded ' />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="">Image URL</label>
                    <input onChange={(e) => setStudentData({ ...studentData, image: e.target.value })} type="text" placeholder='Image URL' className='p-2 border border-gray-900 w-full rounded' />

                  </div>

                </div>

              </div>

              <div>
                

                <div className='bg-gray-100 mt-2 px-4 py-3 sm:flex justify-end'>
                  <button className='bg-amber-600 px-4 py-3  text-white inline-flex  rounded-md'>Update</button>
                  <button onClick={handleAddStudent} className='bg-green-600 px-4 py-3   text-white ms-2 inline-flex rounded-md'>Add</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>}
    </>
  )
}

export default AdminStudents