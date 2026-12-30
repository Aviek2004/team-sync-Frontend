import { axiosInstance } from "../../../../config/axiosInstance";

export const createDepartmentApi = async (data) => {
  let res = await axiosInstance.post("/departments/create", data);
  return res.data.data;
};

export const getAllDepartmentsApi = async () => {
  let res = await axiosInstance.get("/departments");
  return res.data.data;
};

// adds to the current members, it does not replace them
export const assignEmployeesApi = async ({ departmentId, employees }) => {
  let res = await axiosInstance.patch(`/departments/assign/${departmentId}`, {
    employees,
  });
  return res.data.data;
};
