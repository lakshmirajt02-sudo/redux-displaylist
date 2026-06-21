import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../slice/userSlice"
import fruitReducer from "../slice/fruitSlice"

export const store = configureStore({
   reducer : {
      users : userReducer,
      fruits : fruitReducer
   }
})