// import { configureStore } from "@reduxjs/toolkit";
// import { setUser } from "../Slices/registerSlice";
// import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../Slices/loginSlice";

import { configureStore } from "@reduxjs/toolkit";
import { setUser } from "../Slices/loginSlice";

const store = configureStore({
    reducer: {
        user: userReducer
    },
});

// Rehydrate user from localStorage
const storedUser = localStorage.getItem("jt_user");
if (storedUser) store.dispatch(setUser(JSON.parse(storedUser)));

export default store;