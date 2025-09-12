import { commponApi } from "./commonApi"
import { serverURL } from "./serverUrl"



export const getalldataAPI=async()=>
    {
    return await commponApi("get",`${serverURL}/students`,"")}
//api to get edit student data
export const getEditProfileDataAPI=async(id)=>{
    return await commponApi("get",`${serverURL}/students/${id}`,"")
}

//api to update edit student data
export const updateEditProfileDataAPI=async(id,reqBody)=>{
    return await commponApi("put",`${serverURL}/students/${id}`,reqBody)
}

