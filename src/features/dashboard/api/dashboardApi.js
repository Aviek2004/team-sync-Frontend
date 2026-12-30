import { axiosInstance } from "../../../config/axiosInstance";

// totalEmployees in this response counts tasks, so don't show it
export const getDashboardStatsApi = async () => {
  let res = await axiosInstance.get("/dashboard/stats");
  return res.data.data;
};
