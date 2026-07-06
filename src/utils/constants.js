// Chart colors are hex mirrors of the CSS custom properties in styles/globals.css.
// Recharts can't consume CSS variables directly in all browsers for SVG fill/stroke,
// so we keep one source of truth here instead of hardcoding hex values in components.
export const CHART_COLORS = {
  ink: "#1B2A4A",
  inkLight: "#2A3F66",
  slate: "#4C5C7D",
  slateLight: "#8A96AD",
  gold: "#C9A227",
  goldSoft: "#F3E9C7",
  verified: "#2F7A4F",
  verifiedSoft: "#E1F0E6",
  flag: "#D65A4A",
  flagSoft: "#FBE7E3",
  hairline: "#E2E5EC",
};

// Palette used specifically for the basket-distribution area/pie chart,
// so each basket gets a stable, distinguishable color regardless of order.
export const BASKET_COLORS = [
  CHART_COLORS.gold,
  CHART_COLORS.verified,
  CHART_COLORS.ink,
  CHART_COLORS.flag,
  CHART_COLORS.slate,
];

// Total credits required for graduation. In production this comes from the
// student's program/department record — surfaced here as the single constant
// dashboard calculations reference.
export const GRADUATION_REQUIRED_CREDITS = 160;
