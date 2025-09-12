import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaRegUserCircle } from "react-icons/fa";
import axios from "axios";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

function AuthForm({ register }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (register) {
        await axios.post("http://localhost:4000/register", formData);
        alert("Registered successfully! Please login.");
      } else {
        const res = await axios.post("http://localhost:4000/login", formData);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        alert(`Welcome ${res.data.user.name} (${res.data.user.role})`);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Error occurred");
    }
  };

  return (
    // <div className='grid md:grid-cols-3 w-full bg-[url("https://www.shutterstock.com/image-photo/cyber-security-smartphone-protection-2fa-260nw-2488382255.jpg")] bg-center bg-cover h-[100vh]'>
    //   <div></div>
    //   <div className='p-5'>
    //     <form
    //       onSubmit={handleSubmit}
    //       className='bg-transparent shadow-2xl p-10 rounded flex justify-center items-center flex-col w-full'
    //     >
    //       <div
    //         style={{ width: "70px", height: "70px", borderRadius: "50%", border: "1px solid white" }}
    //         className='flex justify-center items-center text-white'
    //       >
    //         <FaRegUserCircle className='text-7xl' />
    //       </div>

    //       {register ? (
    //         <h1 className='text-4xl text-white'>Register</h1>
    //       ) : (
    //         <h1 className='text-4xl text-white'>Login</h1>
    //       )}

    //       {register && (
    //         <div className='my-3 w-full'>
    //           <label className='text-white my-3'>User Name</label>
    //           <input
    //             type='text'
    //             name='name'
    //             placeholder='Username'
    //             onChange={handleChange}
    //             className='my-3 rounded p-2 w-full bg-white'
    //           />
    //         </div>
    //       )}

    //       <div className='my-3 w-full'>
    //         <label className='text-white my-3'>Email Id</label>
    //         <input
    //           type='email'
    //           name='email'
    //           placeholder='Email Id'
    //           onChange={handleChange}
    //           className='my-3 rounded p-2 w-full bg-white'
    //         />
    //       </div>

    //       <div className='my-3 w-full'>
    //         <label className='text-white my-3'>Password</label>
    //         <input
    //           type='password'
    //           name='password'
    //           placeholder='Password'
    //           onChange={handleChange}
    //           className='my-3 rounded p-2 w-full bg-white'
    //         />
    //       </div>

    //       {register && (
    //         <div className='my-3 w-full'>
    //           <label className='text-white my-3'>Role</label>
    //           <select
    //             name='role'
    //             onChange={handleChange}
    //             className='my-3 rounded p-2 w-full bg-white'
    //           >
    //             <option value='user'>User</option>
    //             <option value='admin'>Admin</option>
    //           </select>
    //         </div>
    //       )}

    //       <div className='my-3 w-full'>
    //         <button className='w-full bg-pink-600 p-2 rounded text-white hover:bg-black mb-2'>
    //           {register ? "Register" : "Login"}
    //         </button>
    //       </div>

    //       <div>
    //         {register ? (
    //           <p className='text-pink-600'>
    //             Already a user?{" "}
    //             <Link to='/login' className='text-blue-600 underline'>
    //               Login
    //             </Link>
    //           </p>
    //         ) : (
    //           <p className='text-pink-600'>
    //             New user?{" "}
    //             <Link to='/register' className='text-black underline'>
    //               Register
    //             </Link>
    //           </p>
    //         )}
    //       </div>
    //     </form>
    //   </div>
    //   <div></div>
    // </div>
    <>
    <Header/>
    <div className='grid md:grid-cols-3 w-full  bg-[url("https://www.shutterstock.com/image-photo/cyber-security-smartphone-protection-2fa-260nw-2488382255.jpg")] bg-center bg-cover h-[100vh]'>
                <div></div>
                <div className='p-5'>
                    <form action="" className='bg-transparent shadow-2xl p-10 rounded flex  justify-center items-center flex-col w-full'>
                        <div style={{ width: "70x", height: "70px", borderRadius: "50%", border: "1px solid white" }} className='flex justify-center items-center text-white'>
                            <FaRegUserCircle className='text-7xl' />
                        </div>

                        {register ? <h1 className='text-4xl text-white'>Register</h1> :
                            <h1 className='text-4xl text-white'>Login</h1>}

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
                                <Link to={"/admindash"}><button className='w-full bg-pink-600 p-2 rounded text-white hover:bg-black mb-2'>Login</button></Link>}
                        </div>
                        <div>
                            {register ? <p className='text-pink-600'>Are you Already a User?<Link
                           to={'/admindash'} className='text-blue-600 underline'>Login</Link> </p> :
                                <p className='text-pink-600'>Are you a New User <Link to={'/adminhome'} className='text-black underline'>Register</Link></p>}
                        </div>

                    </form>
                </div>
                <div></div>
            </div>
            <Footer/>
            </>
  );
}

export default AuthForm;