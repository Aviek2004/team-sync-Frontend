import { useMutation } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { uploadProfileApi } from "../apis/authApi";
import { addEmployee } from "../state/auth/authSlice";
import { useToast } from "../../../shared/hooks/useToast";
import { getErrorMessage } from "../../../shared/utils/errors";

const MAX_SIZE = 1024 * 1024;

export let useAvatarUpload = () => {
  let dispatch = useDispatch();
  let notify = useToast();
  let { employee } = useSelector((store) => store.auth);

  let upload = useMutation({
    mutationFn: uploadProfileApi,
    onSuccess: ({ avatar }) => {
      dispatch(addEmployee({ ...employee, avatar }));
      notify("success", "Profile photo updated");
    },
    onError: (error) => notify("error", getErrorMessage(error)),
  });

  const handleFile = (file) => {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      return notify("error", "Please choose a PNG, JPG or WebP image.");
    }
    if (file.size > MAX_SIZE) {
      return notify("error", "Please choose an image smaller than 1 MB.");
    }
    upload.mutate(file);
  };

  return { handleFile, isUploading: upload.isPending };
};
