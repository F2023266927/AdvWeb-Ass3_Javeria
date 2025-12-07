import React from "react";
import ReactDOM from "react-dom/client"; // For React 18+ root API
import App from "./App";                 // Import the main App component
import "./index.css";                     // Import global styles

// Create React root and render App inside <div id="root"> from index.html
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);



