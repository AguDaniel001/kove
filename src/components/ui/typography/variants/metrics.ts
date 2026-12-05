export const METRICS_TYPO_VARIANTS = {
value: {
    tag: "span",
    size: "sm",
    weight: "bold",
    leading: "normal",
    color: "primary",
    font: "sans",
    className: "tabular-nums",
  },

  valueSm: {
    tag: "span",
    size: "xs",
    weight: "bold",
    leading: "normal",
    color: "primary",
    font: "sans",
  },

  valueMono: {
    tag: "span",
    size: "xs",
    weight: "semibold",
    leading: "normal",
    color: "primary",
    font: "mono",
  },

  price: {
    tag: "span",
    size: "sm",
    weight: "bold",
    leading: "none",
    color: "primary",
    font: "sans",
    className: "tabular-nums",
  },

  priceLg: {
    tag: "span",
    size: "2xl",
    weight: "bold",
    leading: "none",
    color: "primary",
    font: "sans",
    className: "tabular-nums",
  },

  statValue: {
    tag: "span",
    size: "2xl",
    weight: "bold",
    leading: "tight",
    color: "primary",
    font: "sans",
    className: "tabular-nums",
  },
} as const;
