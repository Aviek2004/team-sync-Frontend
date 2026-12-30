// turns any failed request into a message that is safe to show
export const getErrorMessage = (error) => {
  if (typeof error === "string") return error;

  if (error?.code === "ECONNABORTED" || error?.code === "ETIMEDOUT") {
    return "The server took too long to respond. Please try again.";
  }

  let status = error?.response?.status;
  let message = error?.response?.data?.message || "";

  if (!status) {
    return error?.isAxiosError
      ? "Can't reach the server. Check your connection and try again."
      : "Something went wrong. Please try again.";
  }

  if (message.startsWith("Route not found")) {
    return "This feature isn't available on the server yet.";
  }

  // the backend sends database errors as 500 with a technical message
  if (/E11000|duplicate key/i.test(message)) {
    return "A record with these details already exists.";
  }
  if (/validation failed|Cast to/i.test(message)) {
    return "The server didn't accept some of these details. Check them and try again.";
  }
  if (status >= 500) return "Something went wrong on the server. Please try again.";

  return message || "Something went wrong. Please try again.";
};

export const isRouteMissing = (error) =>
  error?.response?.status === 404 &&
  (error.response.data?.message || "").startsWith("Route not found");
