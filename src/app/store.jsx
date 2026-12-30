import { configureStore } from "@reduxjs/toolkit";
import authReducer, { removeEmployee } from "../features/auth/state/auth/authSlice";
import themeReducer from "../shared/state/themeSlice";
import toastReducer, { showToast } from "../shared/state/toastSlice";
import { onSessionExpired } from "../config/axiosInstance";
import { queryClient } from "./queryClient";

export let store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    toast: toastReducer,
  },
});

onSessionExpired(() => {
  // on first load there is no user yet, so there is nothing to expire
  if (!store.getState().auth.employee) return;

  store.dispatch(removeEmployee());
  queryClient.clear();
  store.dispatch(
    showToast({
      type: "error",
      message: "Your session has expired. Please sign in again.",
    }),
  );
});
