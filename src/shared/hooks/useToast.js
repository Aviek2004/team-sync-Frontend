import { useDispatch } from "react-redux";
import { showToast } from "../state/toastSlice";

export const useToast = () => {
  let dispatch = useDispatch();
  return (type, message) => dispatch(showToast({ type, message }));
};
