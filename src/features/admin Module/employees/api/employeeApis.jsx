import { axiosInstance } from "../../../../config/axiosInstance";
import { escapeRegex } from "../../../../shared/utils/format";

export let getAllEmployees = async ({
  page = 1,
  limit = 20,
  role = "",
  status = "",
  department = "",
  search = "",
} = {}) => {
  let res = await axiosInstance.get("/employee", {
    params: {
      page,
      limit,
      role,
      status,
      department,
      search: escapeRegex(search.trim()),
    },
  });
  return res.data.data;
};

export let createEmployee = async (data) => {
  let res = await axiosInstance.post("/employee/create", data);
  return res.data.data;
};

export let updateEmployee = async ({ empId, data }) => {
  let res = await axiosInstance.patch(`/employee/update/${empId}`, data);
  return res.data.data;
};

export let deleteEmployee = async (empId) => {
  let res = await axiosInstance.delete(`/employee/delete/${empId}`);
  return res.data;
};
