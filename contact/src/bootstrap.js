// bootstrap.js
import React from "react";
import { createRoot } from "react-dom/client";
import Contact from "./Contact"; // 👈 change this per remote (Home, Projects, Contact)

const el = document.getElementById("root");

if (el) {
  const root = createRoot(el);
  root.render(
    <React.StrictMode>
      <Contact /> 
    </React.StrictMode>
  );
}
