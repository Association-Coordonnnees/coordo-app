import { type FC, useEffect, useState } from "react";

import { type CartoCampementData, CartoCampementIndicator } from "@features/indicators/carto-campement";
import {
  DEFAULT_POPUP_CONFIG,
  getRenderPopupLayer,
} from "@features/popup/renderPopup";

import { useMap } from "@shared/hooks/use-map";
import { useApi } from "@shared/hooks/useApi";

import { MapBase } from "./map-base";

export const MapCartoCampement: FC = () => {
  const { isReady, mapApiRef, mapContainerRef } = useMap();
  // We need to pass the api as prop to the popup content, so we can fetch data from the catalog.
  // We can't call useApi() from inside the popup as it is created dynamically and not part of the React tree.
  const api = useApi();
  const [isMaximizedPopupSize, setIsMaximizedPopupSize] = useState(false);

  useEffect(() => {
    if (!isReady || !mapApiRef.current) return;

    const toggleShiftSize = () => setIsMaximizedPopupSize((prev) => !prev);

    mapApiRef.current.setLayerPopup<CartoCampementData>({
      centerOnClick: true,
      layerId: "carto-campement",
      popupConfig: DEFAULT_POPUP_CONFIG,
      renderCallback: getRenderPopupLayer<CartoCampementData>({
        Element: CartoCampementIndicator,
        toggleShiftSize,
      }),
      trigger: "click",
    });
  }, [isReady, mapApiRef, api]);

  return (
    <MapBase
      isMaximizedPopupSize={isMaximizedPopupSize}
      isReady={isReady}
      mapContainerRef={mapContainerRef}
    />
  );
};
