// 1️⃣ ALL imports first (no exceptions)
import * as Cesium from "cesium";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "cesium/Build/Cesium/Widgets/widgets.css";

// 2️⃣ THEN global Cesium config
window.CESIUM_BASE_URL = "/Cesium";

// 3️⃣ Render React app
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
