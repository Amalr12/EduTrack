import React, { useEffect, useState } from 'react'
import { getalldataAPI, getEditProfileDataAPI, updateEditProfileDataAPI } from '../Service_user/allApi';
import { MdCancel } from 'react-icons/md';
import Header from '../Components/Header';
import Footer from '../Components/Footer';

function Manageprofile({ ProfileId, setProfile  }) {
    console.log(ProfileId);

      const [storedata, setStoredata] = useState([])

    const [modalstatus, setModalStatus] = useState(false)

    const [ProfileData, setProfileData] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
    })
    console.log(ProfileData);

    const [IsProfileUpdated, setIsProfileUpdated] = useState()
    useEffect(() => {
        getdata()
    }, [IsProfileUpdated])

    const getdata = async () => {
        try {
            const result = await getalldataAPI()
            setStoredata(result.data)

        } catch (error) {
            console.log(error)
        }
    }

    const handleUpdateProfile = async () => {

        try {
            const result = await updateEditProfileDataAPI(ProfileId, ProfileData)
            console.log(result);
            setProfileData(result.data)
            setProfile(result.data);      
            handleClose()

        } catch (error) {
            console.log(error);

        }

    }

    const getEditProfileData = async () => {
        try {
            const result = await getEditProfileDataAPI(ProfileId)
            console.log(result);
            setProfileData(result.data)
            
        } catch (error) {
            console.log(error);
        }
    }


    const handleClose = () => setModalStatus(false);
    const handleShow = () => {
        getEditProfileData()
        setModalStatus(true);
    }

    return (
        <>
        
            <button onClick={handleShow} className="bg-black text-white p-2 rounded" >
                Edit Profile
            </button>


            {/* ............... */}
            {modalstatus &&
                <div id="dialog" aria-labelledby="dialog-title" class="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent">
                    <div className="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></div>

                    <div tabindex="0" className="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
                        <div class="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-closed:translate-y-4 sm:w-full sm:max-w-lg">
                            <div className="bg-black text-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4 flex justify-between">
                                <h1 className='text-center'>Edit details</h1>
                                <MdCancel onClick={() => setModalStatus(false)} className='text-xl' />

                            </div>

                            <div className="bg-white px-4 pt-3 pb-1 sm:p-6 sm:pb-4 text-center">
                                <div className="">
                                    <label htmlFor="">Name: </label>
                                    <input value={ProfileData?.name} onChange={(e) => setProfileData({ ...ProfileData, name: e.target.value })} type="text" className='form-control mt-2 border border-gray-400' />
                                </div>
                                <div className="">
                                    <label htmlFor="">E-mail: </label>
                                    <input value={ProfileData?.email} onChange={(e) => setProfileData({ ...ProfileData, email: e.target.value })} type="text" className='form-control mt-2 border border-gray-400' />
                                </div>
                                <div className="">
                                    <label htmlFor="">Phone : </label>
                                    <input value={ProfileData?.phone} onChange={(e) => setProfileData({ ...ProfileData, phone: e.target.value })} type="text" className='form-control mt-2 border border-gray-400' />
                                </div>
                                <div className="">
                                    <label htmlFor="">Address : </label>
                                    <input value={ProfileData?.address} onChange={(e) => setProfileData({ ...ProfileData, address: e.target.value })} type="text" className='form-control mt-2 border border-gray-400' />
                                </div>
                            </div>

                            <div className='px-4 py-3 flex flex-cols gap-2 justify-end'>
                                <button onClick={handleUpdateProfile} className=' rounded justify-center bg-orange-500 p-2'>Update</button>
                            </div>


                        </div>
                    </div>
                </div>}

              
        </>
    )
}

export default Manageprofile