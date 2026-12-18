import { cx } from "class-variance-authority";
import { UsersIcon } from "lucide-react";
import type { FC } from "react";

import type { RenderPopupProps } from "@features/popup/renderPopup";

import { formatDate } from "@shared/lib/utils";
import { useTranslation } from "@i18n";

import { IndicatorPopupHeader } from "../../popup/components/indicator-popup-header";
import { ICON_SIZE_HEADER } from "../components/constants";
import { IndicatorElements } from "../components/indicator-elements";
import { IndicatorScrollContainer } from "../components/indicator-scroll-container";
import type { CartoCampementData } from "./format-data";
import { useCartoCampementIndicatorElements } from "./use-carto-campement-indicator-elements";

type CartoCampementIndicatorProps = RenderPopupProps<CartoCampementData>;

export const CartoCampementIndicator: FC<CartoCampementIndicatorProps> = ({
  data,
  className,
  ...headerProps
}) => {
  const { t } = useTranslation("carto_campement");

  const cartoCampementElements = useCartoCampementIndicatorElements(data);

  const title = t("popup.title", {
    id: data.id,
  });

  return (
    <div className={cx("flex flex-col", className ?? "")}>
      <IndicatorPopupHeader
        icon={<UsersIcon size={ICON_SIZE_HEADER} />}
        subtitle={formatDate(data.report_date)}
        title={title}
        {...headerProps}
      />

      <IndicatorScrollContainer>
        <IndicatorElements elements={cartoCampementElements} />
      </IndicatorScrollContainer>
    </div>
  );
};
