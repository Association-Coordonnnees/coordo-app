import { useTranslation } from "react-i18next";

export type CartoCampementData = {
  id: string;
  nom_asso: string;
  report_date: Date;
  type_maraude: string;
  camp: string;
  camp_commo: string;
  code_postal: string;
  ville: string;
  camp_loc: string;
};

/**
 * Return data in a convenient way for UI rendering, handling units and fixing
 */
export const useFormatCartoCampementData = (data: CartoCampementData) => {
  const { t } = useTranslation("common");
  return Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      key,
      value || t("dataManagement.noData"),
    ]),
  ) as CartoCampementData;
};

export type FormattedData = ReturnType<typeof useFormatCartoCampementData>;
