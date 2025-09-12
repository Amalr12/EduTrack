import React from 'react'
import { FiInstagram } from "react-icons/fi";
import { BsTwitterX } from "react-icons/bs";
import { IoLogoFacebook } from "react-icons/io";

function Footer() {
    return (
        <>
            <div className='bg-gray-950 text-white '>
                <div className="grid md:grid-cols-4 gap-4 p-5">
                    <div className='mt-4'>
                        <h1 className='text-2xl  text-white font-bold flex '>EduTrack</h1>
                        <p className='mt-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque dolor dolores veritatis commodi libero velit corrupti quasi natus ipsam laudantium accusantium molestiae recusandae esse earum ratione facere suscipit, quae aut.</p>
                    </div>
                    <div className='mt-4 ms-8 '>
                        <h1 className='text-2xl  text-white font-bold flex '>Support</h1>

                        <div className='mt-5'>
                            <li>Support Hub</li>
                            <li>Training</li>
                            <li>Services</li>
                            <li>Communities</li>
                        </div>


                    </div>
                    <div className='mt-4'>
                        <h1 className='text-2xl  text-white font-bold flex '>Terms </h1>
                        <div className='mt-5'>
                            <li>Terms of Service</li>
                            <li>Privacy policy</li>
                            <li>SaaS services</li>
                        </div>

                    </div>
                    <div className='mt-4'>
                        <h1 className='text-2xl  text-white font-bold flex '>Contact </h1>
                        <div className='flex justify-between items-center mt-10 mx-4'>
                            <IoLogoFacebook className='text-2xl' />
                            <FiInstagram className='text-2xl' />
                            <BsTwitterX className='text-2xl' />
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}

export default Footer