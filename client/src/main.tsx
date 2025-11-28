// src/main.tsx
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Router from "./router";
import "./index.css";
import Navbar from "./components/layout/Navbar";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Navbar />
        <main className="max-w-3xl mx-auto p-4">
          <Router />
        </main>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);

