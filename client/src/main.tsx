import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./contexts/AuthContext";
import "./index.css";
import "./styles/design-system.css";
// import { registerSW } from "virtual:pwa-register/sw";


ReactDOM.createRoot(document.getElementById("root")!).render(
<React.StrictMode>
<BrowserRouter>
<AuthProvider>
<App />
</AuthProvider>
</BrowserRouter>
</React.StrictMode>
);

// PWA: enregistrement SW (autoUpdate via vite-plugin-pwa)
// registerSW({ immediate: true });