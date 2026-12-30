import axios from "axios";

export let axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  timeout: 15000,
});

const REFRESH_URL = "/auth/get-accessToken";

// a 401 from these means "wrong credentials" or "no session", not "token expired"
const NO_REFRESH_URLS = ["/auth/login", "/auth/register", "/auth/logout", REFRESH_URL];

let refreshRequest = null;
let handleSessionExpired = () => {};

// the store registers this, so the instance does not have to import the store
export const onSessionExpired = (handler) => {
  handleSessionExpired = handler;
};

// the backend answers 400/401 without a valid cookie and 500 "jwt expired" for an old one.
// anything else (network failure, server down) must not sign the user out
const isSessionOver = (error) =>
  error.response?.status < 500 ||
  /jwt|token|signature/i.test(error.response?.data?.message || "");

// several requests can fail together, they all wait for one refresh
const refreshAccessToken = () => {
  if (!refreshRequest) {
    refreshRequest = axiosInstance.get(REFRESH_URL).finally(() => {
      refreshRequest = null;
    });
  }
  return refreshRequest;
};

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    let { config, response } = error;

    if (response?.status !== 401 || !config || NO_REFRESH_URLS.includes(config.url)) {
      return Promise.reject(error);
    }

    if (config.hasRetried) {
      handleSessionExpired();
      return Promise.reject(error);
    }

    try {
      await refreshAccessToken();
    } catch (refreshError) {
      if (isSessionOver(refreshError)) handleSessionExpired();
      return Promise.reject(error);
    }

    return axiosInstance({ ...config, hasRetried: true });
  },
);
