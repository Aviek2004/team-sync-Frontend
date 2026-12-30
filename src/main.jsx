import { createRoot } from "react-dom/client";
import "./index.css";
import { Provider } from "react-redux";
import { QueryClientProvider } from "@tanstack/react-query";
import { store } from "./app/store.jsx";
import { queryClient } from "./app/queryClient.js";
import AppRoutes from "./app/routes/AppRoutes.jsx";
import Toaster from "./shared/ui/Toaster.jsx";

createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <Provider store={store}>
      <AppRoutes />
      <Toaster />
    </Provider>
  </QueryClientProvider>,
);
