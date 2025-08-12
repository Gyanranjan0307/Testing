import React from "react";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { BrowserRouter } from "react-router-dom";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

import "@fontsource/ubuntu-sans/400.css";
import "@fontsource/ubuntu-sans/500.css";
import "@fontsource/ubuntu-sans/600.css";
import "@fontsource/ubuntu-sans/700.css";
import "./index.css";

import App from "./App.jsx";

const root = createRoot(document.getElementById("root"));

root.render(
  <StrictMode>
    <BrowserRouter>
      <DndProvider backend={HTML5Backend}>
        <App />
      </DndProvider>
    </BrowserRouter>
  </StrictMode>
);
