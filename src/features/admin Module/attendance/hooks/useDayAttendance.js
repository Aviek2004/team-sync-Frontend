import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getDayAttendanceApi,
  markAttendanceApi,
} from "../../../employee Module/attendance/api/attendanceApi";

// without a date the server answers with today
export const useDayAttendance = (date) =>
  useQuery({
    queryKey: ["attendance", "day", date || "today"],
    queryFn: () => getDayAttendanceApi(date),
    // people check in during the day
    refetchInterval: 60000,
  });

export const useMarkAttendance = () => {
  let queryClient = useQueryClient();

  return useMutation({
    mutationFn: markAttendanceApi,
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["attendance"] }),
  });
};
