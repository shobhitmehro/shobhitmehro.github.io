import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

// Default to dark mode unless the user has explicitly chosen light.
const savedTheme = localStorage.getItem("theme");
if (!savedTheme || savedTheme === "dark") {
  document.documentElement.classList.add("dark");
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
