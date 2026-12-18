import { lazy } from "react";

import { MapProviderCartoCampement } from "@app/providers/map-provider-carto-campement";

import { AppRouterBase } from "./app-router-base";

const MainPage = lazy(() => import("@pages/all4trees/main"));
const DashboardPage = lazy(() => import("@pages/all4trees/dashboard"));

export const AppRouterCartoCampement = () => {
  return (
    <AppRouterBase
      DashboardPage={DashboardPage}
      MainPage={MainPage}
      MapProvider={MapProviderCartoCampement}
      rootLayoutProps={{
        hasDashboard: false,
        logoSrc: "/logo_all4trees.png",
      }}
    />
  );
};
