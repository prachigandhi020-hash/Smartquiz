import { createSlice } from "@reduxjs/toolkit";

let loginSlice = createSlice({

    name: "login",

    initialState: {
        admintoken: localStorage.getItem("adminToken") || null
    },

    reducers: {

        setToken: (state, action) => {
            state.admintoken = action.payload;
        },

        removeToken: (state) => {
            state.admintoken = null;
        }

    }

});

export const { setToken, removeToken } = loginSlice.actions;

export default loginSlice.reducer;