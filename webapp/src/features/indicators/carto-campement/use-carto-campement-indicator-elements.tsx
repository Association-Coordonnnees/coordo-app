import { useTranslation } from "@i18n";

import { IndicatorRawValue } from "../components/indicator-raw-value";
import type { UseIndicatorReturnType } from "../components/types";
import type { CartoCampementData } from "./format-data";

export const useCartoCampementIndicatorElements = (
  data: CartoCampementData,
): UseIndicatorReturnType => {
  const { t } = useTranslation("carto_campement");

  return [
    {
      children: (
        <>
          <IndicatorRawValue
            dataName={t("indicator.asso")}
            value={data.nom_asso}
          />
          <IndicatorRawValue
            dataName={t("indicator.camp")}
            value={data.camp}
          />
          <IndicatorRawValue
            dataName={t("indicator.typeMaraude")}
            value={data.type_maraude}
          />
        </>
      ),
      identifier: "indicator-carto-campement",
      title: t("indicator.title"),
      type: "section",
    },
  ];
};
