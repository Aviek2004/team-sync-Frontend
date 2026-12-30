import { createSlice, isAnyOf } from "@reduxjs/toolkit";
import {
  currentLoggedEmployee,
  loginEmployee,
  registerEmployee,
} from "./authAction";

// some responses include the password hash and refresh token, keep them out of the store
const toSafeEmployee = (employee) => {
  if (!employee) return null;
  let safe = { ...employee };
  delete safe.password;
  delete safe.refreshToken;
  return safe;
};

let authSlice = createSlice({
  name: "auth",
  initialState: {
    employee: null,
    isLoading: true, // true until the saved session has been checked
    isSubmitting: false,
    error: null,
    sessionError: null,
    hasLoggedOut: false,
  },
  reducers: {
    addEmployee: (state, action) => {
      state.employee = toSafeEmployee(action.payload);
      state.isLoading = false;
    },
    removeEmployee: (state) => {
      state.employee = null;
      state.isLoading = false;
    },
    logoutEmployee: (state) => {
      state.employee = null;
      state.isLoading = false;
      state.hasLoggedOut = true;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(currentLoggedEmployee.pending, (state) => {
        state.isLoading = true;
        state.sessionError = null;
      })
      .addCase(currentLoggedEmployee.fulfilled, (state, action) => {
        state.employee = toSafeEmployee(action.payload);
        state.isLoading = false;
      })
      .addCase(currentLoggedEmployee.rejected, (state, action) => {
        state.employee = null;
        state.isLoading = false;
        state.sessionError = action.payload?.isServerDown
          ? action.payload.message
          : null;
      })
      .addMatcher(
        isAnyOf(loginEmployee.pending, registerEmployee.pending),
        (state) => {
          state.isSubmitting = true;
          state.error = null;
        },
      )
      .addMatcher(
        isAnyOf(loginEmployee.fulfilled, registerEmployee.fulfilled),
        (state, action) => {
          state.employee = toSafeEmployee(action.payload);
          state.isSubmitting = false;
          state.sessionError = null;
          state.hasLoggedOut = false;
        },
      )
      .addMatcher(
        isAnyOf(loginEmployee.rejected, registerEmployee.rejected),
        (state, action) => {
          state.isSubmitting = false;
          state.error = action.payload || "Something went wrong. Please try again.";
        },
      );
  },
});

export let { addEmployee, removeEmployee, logoutEmployee, clearAuthError } =
  authSlice.actions;
export default authSlice.reducer;
