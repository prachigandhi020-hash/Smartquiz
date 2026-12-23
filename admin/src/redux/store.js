import { configureStore } from "@reduxjs/toolkit";
import loginReducer from "./loginSlice";

let store = configureStore({

    reducer: {
        login: loginReducer
    }

});

export default store;