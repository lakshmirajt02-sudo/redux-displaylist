import { createSlice } from "@reduxjs/toolkit";

const initialState = {
   fruit : []
}

const fruitSlice = createSlice({
   name : 'fruit',
   initialState,
   reducers : {
      setFruits : (state ,  action)=>{
         state.fruit = [...state.fruit , action.payload]
      },
      deleteFruit : (state,  action)=>{
         state.fruit = state.fruit.filter((item, index)=> index!==action.payload)
      }
   }
})

export const {setFruits , deleteFruit} = fruitSlice.actions;
export default fruitSlice.reducer
