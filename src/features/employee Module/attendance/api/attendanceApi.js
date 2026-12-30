import { axiosInstance } from "../../../../config/axiosInstance";

export const getMyAttendanceApi = async (month) => {
  let res = await axiosInstance.get("/attendance/me", { params: { month } });
  return res.data.data;
};

// the server sets the time, so nothing is sent
export const checkInApi = async () => {
  let res = await axiosInstance.post("/attendance/check-in");
  return res.data.data;
};

export const checkOutApi = async () => {
  let res = await axiosInstance.post("/attendance/check-out");
  return res.data.data;
};

// admin only
export const getDayAttendanceApi = async (date) => {
  let res = await axiosInstance.get("/attendance", { params: { date } });
  return res.data.data;
};

export const markAttendanceApi = async ({ date, status, employees }) => {
  let res = await axiosInstance.patch("/attendance/mark", { date, status, employees });
  return res.data.data;
};
