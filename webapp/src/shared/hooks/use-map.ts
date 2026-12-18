import { useContext } from "react";

import { MapContext } from "@shared/contexts/default-map-context";

export function useMap() {
  const context = useContext(MapContext);
  if (!context) {
    throw new Error("useMap must be used within a default context provider");
  }
  return context;
}
