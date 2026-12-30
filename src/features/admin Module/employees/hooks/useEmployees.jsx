import { useEffect, useState } from "react";
import {
  useMutation,
  useQueries,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  createEmployee,
  deleteEmployee,
  getAllEmployees,
  updateEmployee,
} from "../api/employeeApis";
import { EMPLOYEE_LIST_LIMIT } from "../constants/employeeConstants";
import { useDebouncedValue } from "../../../../shared/hooks/useDebouncedValue";

const emptyFilters = { search: "", role: "", department: "", status: "" };

// the backend has no upper limit, this is enough to fill pickers and exports
const ALL_EMPLOYEES_LIMIT = 1000;

export let useEmployee = () => {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState(emptyFilters);

  let queryFilters = { ...filters, search: useDebouncedValue(filters.search) };

  let { data, isPending, isFetching, isError, error, refetch } = useQuery({
    queryKey: ["employees", "list", page, queryFilters],
    queryFn: () =>
      getAllEmployees({ page, limit: EMPLOYEE_LIST_LIMIT, ...queryFilters }),
    placeholderData: (prev) => prev,
  });

  // deleting the last employee on the last page leaves that page empty
  let totalPages = data?.pagination?.totalPages;
  useEffect(() => {
    if (totalPages && page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const handlePageChange = (newPage) => {
    if (newPage < 1) return;

    if (newPage > totalPages) return;

    setPage(newPage);
  };

  let handleSearchFilters = (name, value) => {
    setPage(1);

    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  let resetFilters = () => {
    setPage(1);
    setFilters(emptyFilters);
  };

  // everything that matches the filters, not only the visible page
  const getEmployeesForExport = async () => {
    let result = await getAllEmployees({
      limit: ALL_EMPLOYEES_LIMIT,
      ...filters,
    });
    return result.employees;
  };

  return {
    isPending,
    data,
    isFetching,
    isError,
    error,
    refetch,
    handlePageChange,
    filters,
    handleSearchFilters,
    resetFilters,
    getEmployeesForExport,
  };
};

// totals come from the pagination info, so one record per request is enough
export let useEmployeeCounts = (enabled = true) => {
  let counts = {
    total: {},
    active: { status: "active" },
    inactive: { status: "inactive" },
    admins: { role: "admin" },
  };

  return useQueries({
    queries: Object.entries(counts).map(([name, filter]) => ({
      queryKey: ["employees", "count", name],
      queryFn: async () => {
        let result = await getAllEmployees({ limit: 1, ...filter });
        return result.pagination.total;
      },
      enabled,
    })),
    combine: (results) => ({
      isPending: results.some((result) => result.isPending),
      isError: results.some((result) => result.isError),
      data: Object.fromEntries(
        Object.keys(counts).map((name, index) => [name, results[index].data]),
      ),
    }),
  });
};

// active employees to pick from in tasks and departments (admin only)
export const useAssignableEmployees = (enabled = true) =>
  useQuery({
    queryKey: ["employees", "assignable"],
    queryFn: () =>
      getAllEmployees({ limit: ALL_EMPLOYEES_LIMIT, status: "active" }),
    enabled,
  });

export let useEmployeeMutations = () => {
  let queryClient = useQueryClient();

  // names and members are also shown in departments, tasks and the dashboard
  const invalidateEmployees = () => {
    for (let key of ["employees", "department", "tasks", "dashboard"]) {
      queryClient.invalidateQueries({ queryKey: [key] });
    }
  };

  let addEmployee = useMutation({
    mutationFn: createEmployee,
    onSuccess: invalidateEmployees,
  });

  let editEmployee = useMutation({
    mutationFn: updateEmployee,
    onSuccess: invalidateEmployees,
  });

  let removeEmployee = useMutation({
    mutationFn: deleteEmployee,
    onSuccess: invalidateEmployees,
  });

  return { addEmployee, editEmployee, removeEmployee };
};
