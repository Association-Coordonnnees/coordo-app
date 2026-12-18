import { AppWrapper } from "./app-wrapper";
import { AppRouterCartoCampement } from "./routes/app-router-carto-campement";

import "./styles/globals.css";
import "./styles/all4trees.css";

const AppCartoCampement = () => {
  return (
    <AppWrapper>
      <AppRouterCartoCampement />
    </AppWrapper>
  );
};

export default AppCartoCampement;
