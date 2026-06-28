import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  fruit: JSON.parse(localStorage.getItem("fruits")) || []
};

const fruitSlice = createSlice({
  name: "fruit",
  initialState,
  reducers: {
    setFruits: (state, action) => {
      state.fruit.push(action.payload);
      localStorage.setItem("fruits", JSON.stringify(state.fruit));
    },

    deleteFruit: (state, action) => {
      state.fruit = state.fruit.filter(
        (item, index) => index !== action.payload
      );
      localStorage.setItem("fruits", JSON.stringify(state.fruit));
    }
  }
});

export const { setFruits, deleteFruit } = fruitSlice.actions;
export default fruitSlice.reducer;