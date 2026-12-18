import { lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AppCartoCampement from "./app-carto-campement";

const AppAll4Trees = lazy(() => import("./app-all4trees"));
const AppSeed = lazy(() => import("./app-seed"));

export default function GlobalRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={<AppAll4Trees />}
          path="/all4trees/*"
        />
        <Route
          element={<AppSeed />}
          path="/seed/*"
        />
        <Route
          element={<AppCartoCampement />}
          path="/carto-campement/*"
        />
        <Route
          element={<Navigate to="/carto-campement" />}
          index
        />
        <Route
          element={<Navigate to="/carto-campement" />}
          path="*"
        />
      </Routes>
    </BrowserRouter>
  );
}
