// import { serverURL } from "./serverURL";
// import { commonApi } from "./commonApi";
// import { CommonApi } from "./commonApi";
import { serverURL } from "./ServerURL";

import { commonApi } from "./commonApi";


// // -------------------For User

// // Sign Up -> POST /users
// export const registerAPI = (userData) => {
//   return CommonApi("POST", `${serverURL}/users`, userData);
// };
// export const adminRegisterAPI = (userData) => {
//   return CommonApi("POST", `${serverURL}/admin`, userData);
// };

// // Sign In -> GET /users?email=...&password=...
// export const loginAPI = ({ email, password }) => {
//   const url = `${serverURL}/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)};
//   return commonApi("GET", url);`
// };

// // (Optional) Check if email already exists -> GET /users?email=...
// export const findUserByEmailAPI = (email) => {
//   const url = `${serverURL}/users?email=${encodeURIComponent(email)};
//   return commonApi("GET", url);`
// };
// import { serverURL } from "./serverURL";
// import { commonApi } from "./commonApi";

// -------------------For User

// Sign Up -> POST /users
export const registerAPI = (userData) => {
  return commonApi("POST",` ${serverURL}/users`, userData);
};

// Sign In -> GET /users?email=...&password=...
export const loginAPI = ({ email, password }) => {
  const url = `${serverURL}/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`;
  return commonApi("GET", url);
};

// (Optional) Check if email already exists -> GET /users?email=...
export const findUserByEmailAPI = (email) => {
  const url =` ${serverURL}/users?email=${encodeURIComponent(email)}`;
  return commonApi("GET", url);
};

//add student
export const addStudentAPI = async (reqBody) => {
    return await commonApi("POST", `${serverURL}/students`, reqBody)
}
//get student

export const getStudentAPI = async () => {
    return await commonApi("GET", `${serverURL}/students`, "")
}

//delete student

export const deleteStudentAPI = async (id) => {
    return await commonApi("DELETE", `${serverURL}/students/${id}`, "")
}

//edit student

export const editStudentAPI = async (id) => {
    return await commonApi("GET", `${serverURL}/students/${id}`, "")
}
