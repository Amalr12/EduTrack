// import React from 'react'
// import { FaRegUserCircle } from "react-icons/fa";
// import { Link } from 'react-router-dom';
// import Header from '../Components/Header';
// import Footer from '../Components/Footer';

// function AdminAuth({ register }) {
//     return (
//         <>
//         <Header/>
//             <div className='grid md:grid-cols-3 w-full  bg-[url("https://www.shutterstock.com/image-photo/cyber-security-smartphone-protection-2fa-260nw-2488382255.jpg")] bg-center bg-cover h-[100vh]'>
//                 <div></div>
//                 <div className='p-5'>
//                     <form action="" className='bg-transparent shadow-2xl p-10 rounded flex  justify-center items-center flex-col w-full'>
//                         <div style={{ width: "70x", height: "70px", borderRadius: "50%", border: "1px solid white" }} className='flex justify-center items-center text-white'>
//                             <FaRegUserCircle className='text-7xl' />
//                         </div>

//                         {register ? <h1 className='text-4xl text-white'>Register</h1> :
//                             <h1 className='text-4xl text-white'>Login</h1>}

//                         {register && <div className='my-3 w-full'>
//                             <label htmlFor="" className='text-white my-3'>User Name</label>
//                             <input type="text" placeholder='Username' className='my-3 rounded p-2 w-full bg-white' />
//                         </div>
//                         }
//                         <div className='my-3 w-full'>
//                             <label htmlFor="" className='text-white my-3'>Email Id</label>
//                             <input type="text" placeholder='Email Id' className='my-3 rounded p-2 w-full bg-white' />
//                         </div>

//                         <div className='my-3 w-full'>
//                             <label htmlFor="" className='text-white my-3'>Password</label>
//                             <input type="text" placeholder='Password' className='my-3 rounded p-2 w-full bg-white' />
//                         </div>
//                         <div className="my-3 w-full">
//                             {register ? <button className='w-full bg-pink-600 p-2 rounded text-white hover:bg-black mb-2'>Register</button> :
//                                 <button className='w-full bg-pink-600 p-2 rounded text-white hover:bg-black mb-2'>Login</button>}
//                         </div>
//                         <div>
//                             {register ? <p className='text-pink-600'>Are you Already a User?<Link to={'/adminlogin'} className='text-blue-600 underline'>Login</Link> </p> :
//                                 <p className='text-pink-600'>Are you a New User <Link to={'/adminregister'} className='text-black underline'>Register</Link></p>}
//                         </div>

//                     </form>
//                 </div>
//                 <div></div>
//             </div>
//             <Footer/>
//         </>
//     )
// }

// export default AdminAuth
// 
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
// import { setUser } from "../redux/userSlice";
// import { registerAPI, loginAPI, findUserByEmailAPI } from "../service/allApi"; // <-- use service APIs
import { toast } from "react-toastify";
import { IoPersonCircle } from "react-icons/io5";
// import { setUser } from "../Redux/Slices/loginSlice";
import {  findUserByEmailAPI, loginAPI, registerAPI } from "../Services/allApi";
import Footer from "../Components/Footer";
import Header from "../Components/Header";

function UserAuth() {
  // const [isSignUp, setIsSignUp] = useState(true);
  // const [formData, setFormData] = useState({ name: "", email: "", password: "", profilePic: "" });
  // const dispatch = useDispatch();
  // const navigate = useNavigate();

  // const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   // signup
  //   if (isSignUp) {
  //     // Optional: prevent duplicate email
  //     const existing = await findUserByEmailAPI(formData.email);
  //     if (existing?.status === 200 && Array.isArray(existing.data) && existing.data.length > 0) {
  //       toast.warn("Email already registered. Please LOGIN.");
  //       setIsSignUp(false);
  //       return;
  //     }

  //     const res = await adminRegisterAPI(formData);
  //     if (res?.status >= 200 && res.status < 300) {
  //       toast.success("Sign up successful! Please LOGIN.");
  //       setIsSignUp(false);
  //     } else {
  //       toast.error("Sign up failed!");
  //     }
  //   } else {  //login
  //     const res = await loginAPI({ email: formData.email, password: formData.password });
  //     if (res?.status === 200 && Array.isArray(res.data) && res.data.length > 0) {
  //       console.log("Login success:", res.data[0]); // <---shows logged-in user details
  //       const user = res.data[0];
  //       dispatch(setUser(user));
  //       toast.success(`Login successful! Welcome ${user.name}.`);
  //       // optional persistence so refresh keeps you logged in
  //       localStorage.setItem("jt_user", JSON.stringify(user));
  //       navigate("/amal");
  //     } else {
  //       // console.log("Login failed");
  //       toast.error("Invalid credentials!");
  //     }
  //   }
  // };
  const [isSignUp, setIsSignUp] = useState(true);
const [formData, setFormData] = useState({
  name: "",
  email: "",
  password: "",
  profilePic: "",
});
const dispatch = useDispatch();
const navigate = useNavigate();

const handleChange = (e) => {
  setFormData({ ...formData, [e.target.name]: e.target.value });
};

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (isSignUp) {
      // ✅ Check if email already exists
      const existing = await findUserByEmailAPI(formData.email);
      if (existing?.status === 200 && existing.data?.length > 0) {
        toast.warn("Email already registered. Please LOGIN.");
        setIsSignUp(false);
        return;
      }

      // ✅ Register new user
      const res = await adminRegisterAPi(formData);
      if (res?.status >= 200 && res.status < 300) {
        toast.success("Sign up successful! Please LOGIN.");
        setIsSignUp(false);
        setFormData({ name: "", email: "", password: "", profilePic: "" });
      } else {
        toast.error("Sign up failed! Please try again.");
      }
    } else {
      // ✅ Login
      const res = await loginAPI({
        email: formData.email,
        password: formData.password,
      });

      if (res?.status === 200 && res.data?.length > 0) {
        const user = res.data[0];
        dispatch(setUser(user));
        toast.success(`Login successful! Welcome ${user.name}.`);
        localStorage.setItem("jt_user", JSON.stringify(user));
        navigate("/");
      } else {
        toast.error("Invalid credentials!");
      }
    }
  } catch (err) {
    console.error("Error in handleSubmit:", err);
    toast.error("Something went wrong. Please try again.");
  }
};

  return (
    <>
    <Header/>
    <div className='min-h-screen bg-gray-900 flex items-center justify-center bg-[url("https://www.shutterstock.com/image-photo/cyber-security-smartphone-protection-2fa-260nw-2488382255.jpg")] bg-center bg-cover h-[100vh]'>
      <div className="flex w-[710px] h-110 shadow-lg md:mx-0 mx-4">
        {/* Left / Sign Up */}
        {isSignUp ? (
          <div className="w-full md:w-1/2bg-transparent p-8 flex flex-col justify-center rounded-lg md:rounded-r-none">
            <div className=" flex md:hidden justify-center text-7xl mb-4">
              <IoPersonCircle  />
            </div>
            <h2 className="text-xl text-white font-bold mb-4">SIGN UP</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" name="name" placeholder="Name"
                className="w-full p-2 2 bg-white text-gray-600 rounded"
                onChange={handleChange} required />
              <input type="email" name="email" placeholder="Email"
                className="w-full p-2 bg-white text-gray-600 border rounded"
                autoComplete="username"
                onChange={handleChange} required />
              <input type="password" name="password" placeholder="Password"
                autoComplete="current-password"
                className="w-full p-2  bg-white text-gray-600 border  rounded"
                onChange={handleChange} required />
              <button type="submit"
                className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200">
                SIGN UP
              </button>
               <p className="flex md:hidden">Are you already a User?<span onClick={() => setIsSignUp(false)} className="text-blue-600 ml-1 underline">Sign In</span></p>
            </form>
          </div>
        ) : (
          <div className="w-1/2 hidden md:flex flex-col justify-center bg-white text-black p-8  rounded-l-lg">
            <h2 className="text-xl font-bold mb-2">HELLO, FRIEND!</h2>
            <p className="text-sm text-gray-600 mb-4">
              Enter your personal details and start your journey with us.
            </p>
            <button onClick={() => setIsSignUp(true)}
              className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800">
              SIGN UP
            </button>
          </div>
        )}

        {/* Right / Sign In */}
        {isSignUp ? (
          <div className="w-1/2 hidden md:flex flex-col justify-center text-white bg-black p-8 rounded-r-lg">
            <h2 className="text-xl font-bold mb-2">WELCOME BACK!</h2>
            <p className="text-sm text-gray-600 mb-4">
              To keep connected with us, please login with your personal info.
            </p>
            <button onClick={() => setIsSignUp(false)}
              className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800">
              SIGN IN
            </button>
          </div>
        ) : (
          <div className="w-full md:w-1/2 flex flex-col justify-center bg-black text-white p-8 border border-white rounded-lg md:rounded-l-none">
            <div className=" flex md:hidden justify-center text-7xl mb-6">
              <IoPersonCircle  />
            </div>
            <h2 className="text-xl font-bold mb-4">SIGN IN</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="email" name="email" placeholder="Email"
                autoComplete="username"
                className="w-full p-2 bg-white text-gray-600 rounded"
                onChange={handleChange} required />
              <input type="password" name="password" placeholder="Password"
                autoComplete="current-password"
                className="w-full p-2 bg-white text-gray-600 rounded"
                onChange={handleChange} required />
              <button type="submit"
                className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200">
                SIGN IN
              </button>
              <p className="flex md:hidden">Are you a new User?<span onClick={() => setIsSignUp(true)} className="text-blue-600 ml-1 underline">Sign Up</span></p>
            </form>
          </div>
        )}
      </div>
    </div>
    <Footer/>
    </>
  );
}

export default UserAuth