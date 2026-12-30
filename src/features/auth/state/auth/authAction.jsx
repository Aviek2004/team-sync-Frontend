import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  currentEmployeeApi,
  loginApi,
  logoutApi,
  registerApi,
} from "../../apis/authApi";
import { getErrorMessage } from "../../../../shared/utils/errors";

const INACTIVE_MESSAGE =
  "This account is inactive. Please contact your administrator.";

// the backend still lets inactive accounts sign in, so stop them here
const rejectInactive = async (employee) => {
  if (employee?.status !== "inactive") return;
  await logoutApi().catch(() => {});
  throw INACTIVE_MESSAGE;
};

const login = async (credentials) => {
  try {
    return await loginApi(credentials);
  } catch (error) {
    // don't reveal whether the email exists
    if ([401, 404].includes(error.response?.status)) {
      throw "Invalid email or password.";
    }
    throw error;
  }
};

export const loginEmployee = createAsyncThunk(
  "auth/login",
  async (credentials, thunkApi) => {
    try {
      const employee = await login(credentials);
      await rejectInactive(employee);
      return employee;
    } catch (error) {
      return thunkApi.rejectWithValue(getErrorMessage(error));
    }
  },
);

export const registerEmployee = createAsyncThunk(
  "auth/register",
  async (data, thunkApi) => {
    try {
      await registerApi(data);
      // the cookies from register don't work across domains, the ones from login do
      return await login(data);
    } catch (error) {
      return thunkApi.rejectWithValue(getErrorMessage(error));
    }
  },
);

export const currentLoggedEmployee = createAsyncThunk(
  "auth/me",
  async (_, thunkApi) => {
    try {
      const employee = await currentEmployeeApi();
      await rejectInactive(employee);
      return employee;
    } catch (error) {
      let status = error.response?.status;

      return thunkApi.rejectWithValue({
        message: getErrorMessage(error),
        // no answer or a server fault says nothing about the session
        isServerDown: Boolean(error.isAxiosError) && !(status < 500),
      });
    }
  },
);
