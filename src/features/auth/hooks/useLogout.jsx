import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { logoutApi } from "../apis/authApi";
import { logoutEmployee } from "../state/auth/authSlice";
import { useToast } from "../../../shared/hooks/useToast";

export let useLogout = () => {
  let dispatch = useDispatch();
  let queryClient = useQueryClient();
  let notify = useToast();

  return useMutation({
    mutationFn: logoutApi,
    onSuccess: () => {
      dispatch(logoutEmployee());
      // the next user must not see this user's data
      queryClient.clear();
    },
    // only the server can clear the session cookies, so don't pretend it worked
    onError: () =>
      notify("error", "Couldn't sign you out. Check your connection and try again."),
  });
};
