import { createSlice, nanoid } from "@reduxjs/toolkit";

let toastSlice = createSlice({
  name: "toast",
  initialState: { toast: null },
  reducers: {
    showToast: {
      reducer: (state, action) => {
        state.toast = action.payload;
      },
      prepare: ({ type, message }) => ({
        payload: { id: nanoid(), type, message },
      }),
    },
    hideToast: (state) => {
      state.toast = null;
    },
  },
});

export let { showToast, hideToast } = toastSlice.actions;
export default toastSlice.reducer;
