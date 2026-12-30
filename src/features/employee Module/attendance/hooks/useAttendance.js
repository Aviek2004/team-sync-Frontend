import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  checkInApi,
  checkOutApi,
  getMyAttendanceApi,
} from "../api/attendanceApi";

// without a month the server answers with the current one
export const useAttendance = (month) =>
  useQuery({
    queryKey: ["attendance", "me", month || "current"],
    queryFn: () => getMyAttendanceApi(month),
    placeholderData: (prev) => prev,
  });

export const useAttendanceMutations = () => {
  let queryClient = useQueryClient();

  // also after an error, "already checked in" means this page is out of date
  const onSettled = () =>
    queryClient.invalidateQueries({ queryKey: ["attendance"] });

  let checkIn = useMutation({ mutationFn: checkInApi, onSettled });
  let checkOut = useMutation({ mutationFn: checkOutApi, onSettled });

  return { checkIn, checkOut };
};
