import { configureStore } from "@reduxjs/toolkit";
import TodoReducer from './todoslice'

const store = configureStore({
    reducer:{Todo:TodoReducer}
})

export default store;