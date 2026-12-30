import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  assignEmployeesApi,
  createDepartmentApi,
  getAllDepartmentsApi,
} from "../api/departmentApi";

export const useDepartment = (enabled = true) =>
  useQuery({
    queryKey: ["department"],
    queryFn: getAllDepartmentsApi,
    enabled,
  });

export const useDepartmentMutations = () => {
  let queryClient = useQueryClient();

  const invalidateDepartments = () =>
    queryClient.invalidateQueries({ queryKey: ["department"] });

  let createDepartment = useMutation({
    mutationFn: createDepartmentApi,
    onSuccess: invalidateDepartments,
  });

  let assignEmployees = useMutation({
    mutationFn: assignEmployeesApi,
    onSuccess: invalidateDepartments,
  });

  return { createDepartment, assignEmployees };
};
