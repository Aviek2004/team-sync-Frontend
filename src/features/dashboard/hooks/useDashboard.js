import { useQuery } from "@tanstack/react-query";
import { getDashboardStatsApi } from "../api/dashboardApi";
import { getAllEmployees } from "../../admin Module/employees/api/employeeApis";

export const useDashboardStats = () =>
  useQuery({
    queryKey: ["dashboard", "stats"],
    queryFn: getDashboardStatsApi,
  });

export const useRecentEmployees = () =>
  useQuery({
    queryKey: ["employees", "recent"],
    queryFn: () => getAllEmployees({ limit: 5 }),
  });
