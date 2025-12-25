import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// 👇 ADD THIS
import "./styles/landing.css";
import "./styles/camera.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
