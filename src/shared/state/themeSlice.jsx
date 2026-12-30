import { createSlice } from "@reduxjs/toolkit";

export let themeSlice = createSlice({
  name: "theme",
  initialState: {
    mode: localStorage.getItem("theme") === "light" ? "light" : "dark",
  },
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "dark" ? "light" : "dark";
      localStorage.setItem("theme", state.mode);
    },
    setTheme: (state, action) => {
      state.mode = action.payload;
      localStorage.setItem("theme", state.mode);
    },
  },
});

export let { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
