import { axiosInstance } from "../../../../config/axiosInstance";

// files need more time than other requests
const FILE_TIMEOUT = 120000;

export const getDocumentsApi = async ({ page, limit, search, category, status, sort }) => {
  let res = await axiosInstance.get("/documents", {
    params: { page, limit, search, category, status, sort },
  });
  return res.data.data;
};

export const uploadDocumentApi = async ({ file, ...values }) => {
  let formData = new FormData();
  for (let [name, value] of Object.entries(values)) formData.append(name, value);
  formData.append("file", file);

  let res = await axiosInstance.post("/documents", formData, { timeout: FILE_TIMEOUT });
  return res.data.data;
};

export const updateDocumentApi = async ({ documentId, ...data }) => {
  let res = await axiosInstance.patch(`/documents/${documentId}`, data);
  return res.data.data;
};

export const deleteDocumentApi = async (documentId) => {
  await axiosInstance.delete(`/documents/${documentId}`);
};

// the file is private, so it is fetched with the session instead of linked
export const downloadDocumentApi = async (document) => {
  let res = await axiosInstance.get(`/documents/${document._id}/file`, {
    responseType: "blob",
    timeout: FILE_TIMEOUT,
  });
  return { blob: res.data, fileName: document.fileName };
};
