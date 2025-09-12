// import React from 'react'
// import { useState } from 'react';
// import Button from 'react-bootstrap/Button';
// import Modal from 'react-bootstrap/Modal';
// import { ImCross } from 'react-icons/im';

// function ManageStudents() {
// //     const [show, setShow] = useState(false);

// //   const handleClose = () => setShow(false);
// //   const handleShow = () => setShow(true);
//       const [modal, setModal] = useState(false)
//   return (
//     <>
//     {/* <Button variant="primary" onClick={handleShow}>
//         Add Student
//       </Button>

//       <Modal
//         show={show}
//         onHide={handleClose}
//         backdrop="static"
//         keyboard={false}
//       >
//         <Modal.Header closeButton>
//           <Modal.Title>Modal title</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           I will not close if you click outside me. Do not even try to press
//           escape key.
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={handleClose}>
//             Close
//           </Button>
//           <Button variant="primary">Understood</Button>
//         </Modal.Footer>
//       </Modal> */}
//        {/* {modal && <div id="dialog" aria-labelledby="dialog-title" className="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent">
//         <div className="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></div>

//         <div tabindex="0" className="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
//           <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all ">
//             <div className="flex justify-between bg-black text-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
//               <h1 className='text-xl'>Application Form</h1>
//               <ImCross onClick={() => setModal(false)} />
//             </div>

//             <div className=' p-4'>
//               <div className="md:grid grid-cols-2">
//                 <div className='px-2'>
//                   <div className='mb-3'>
//                     <input type="text" placeholder='Full Name' className='p-2 border border-gray-900 w-full rounded ' />
//                   </div>
//                   <div className='mb-3'>
//                     <input type="text" placeholder='Email Id' className='p-2 border border-gray-900 w-full rounded ' />
//                   </div>
//                 </div>
//                 <div>
//                   <div className='mb-3'>
//                     <input type="text" placeholder='Qualification' className='p-2 border border-gray-900 w-full rounded ' />
//                   </div>
//                   <div className='mb-3'>
//                     <input type="text" placeholder='Phone number' className='p-2 border border-gray-900 w-full rounded ' />
//                   </div>
//                 </div>
//               </div>
//               <div className="px-2">
//                 <textarea name="" id="" placeholder='Cover Letter' className='p-2 border border-gray-900 w-full rounded'></textarea>
//               </div>
//               <div>
//                 <h1>Upload Resume :</h1>
//                 <div className="grid grid-cols-[1fr_8fr]">
//                   <button className='bg-gray-500 px-4 py-3 '>Choose File</button>
//                   <input type="file" placeholder='' className='border' />

//                 </div>
//                 <div className='bg-gray-100 mt-2 px-4 py-3 sm:flex justify-end'>
//                   <button className='bg-amber-600 px-4 py-3  text-white inline-flex  rounded-md'>Reset</button>
//                   <button className='bg-green-600 px-4 py-3   text-white ms-2 inline-flex rounded-md'>Submit</button>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>} */}
//     </>
//   )
// }

// export default ManageStudents