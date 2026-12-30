import { axiosInstance } from "../../../config/axiosInstance";

export const chatStreamUrl = `${import.meta.env.VITE_API_URL}/chats/stream`;

export const getConversationsApi = async () => {
  let res = await axiosInstance.get("/chats");
  return res.data.data;
};

export const getPeopleApi = async () => {
  let res = await axiosInstance.get("/chats/people");
  return res.data.data;
};

// { isGroup, name, members }, a direct chat that exists is returned again
export const createConversationApi = async (data) => {
  let res = await axiosInstance.post("/chats", data);
  return res.data.data;
};

export const addMembersApi = async ({ conversationId, members }) => {
  let res = await axiosInstance.patch(`/chats/${conversationId}/members`, { members });
  return res.data.data;
};

export const getMessagesApi = async ({ conversationId, before }) => {
  let res = await axiosInstance.get(`/chats/${conversationId}/messages`, {
    params: { before },
  });
  return res.data.data;
};

export const sendMessageApi = async ({ conversationId, text }) => {
  let res = await axiosInstance.post(`/chats/${conversationId}/messages`, { text });
  return res.data.data;
};

export const markAsReadApi = async (conversationId) => {
  await axiosInstance.patch(`/chats/${conversationId}/read`);
};
