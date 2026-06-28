import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: JSON.parse(localStorage.getItem("users")) || []
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUsers: (state, action) => {
      state.user.push(action.payload);
      localStorage.setItem("users", JSON.stringify(state.user));
    },

    deleteUser: (state, action) => {
      state.user = state.user.filter(
        (item, index) => index !== action.payload
      );
      localStorage.setItem("users", JSON.stringify(state.user));
    }
  }
});

export const { setUsers, deleteUser } = userSlice.actions;
export default userSlice.reducer;