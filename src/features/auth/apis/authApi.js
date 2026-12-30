import { axiosInstance } from "../../../config/axiosInstance";

export const loginApi = async ({ email, password }) => {
  let res = await axiosInstance.post("/auth/login", { email, password });
  return res.data.data;
};

export const registerApi = async ({ name, email, password }) => {
  let res = await axiosInstance.post("/auth/register", { name, email, password });
  return res.data.data;
};

export const currentEmployeeApi = async () => {
  let res = await axiosInstance.get("/auth/me");
  return res.data.user;
};

export const logoutApi = async () => {
  let res = await axiosInstance.post("/auth/logout");
  return res.data;
};

export const uploadProfileApi = async (file) => {
  let formData = new FormData();
  formData.append("avatar", file);
  let res = await axiosInstance.post("/employee/upload-profile", formData, {
    timeout: 60000,
  });
  return res.data.data;
};
