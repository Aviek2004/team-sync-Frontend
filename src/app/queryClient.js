import { QueryClient } from "@tanstack/react-query";

export let queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30000,
      // a 4xx answer will not change on retry
      retry: (failureCount, error) =>
        !(error?.response?.status < 500) && failureCount < 2,
    },
  },
});
