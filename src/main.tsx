import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "@react-spectrum/s2/page.css";
import App from "./App.tsx";
import { Provider } from "@react-spectrum/s2";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider colorScheme="light">
      <App />
    </Provider>
  </StrictMode>,
);
