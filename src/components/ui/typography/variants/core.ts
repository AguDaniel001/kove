export const CORE_TYPO_VARIANTS = {
headlineLg: {
    tag: "h1",
    size: "2xl",
    weight: "bold",
    leading: "tight",
    color: "primary",
    font: "sans",
    tracking: "tight",
    uppercase: false,
  },

  headlineMd: {
    tag: "h2",
    size: "xl",
    weight: "bold",
    leading: "tight",
    color: "primary",
    font: "sans",
    tracking: "tight",
    uppercase: false,
  },

  titleLg: {
    tag: "h3",
    size: "base",
    weight: "bold",
    leading: "snug",
    color: "primary",
    font: "sans",
  },

  titleMd: {
    tag: "h3",
    size: "xs",
    weight: "semibold",
    leading: "snug",
    color: "primary",
    font: "sans",
  },

  bodyMd: {
    tag: "p",
    size: "xs",
    weight: "normal",
    leading: "normal",
    color: "tertiary",
    font: "sans",
  },

  bodySm: {
    tag: "p",
    size: "2xs",
    weight: "normal",
    leading: "relaxed",
    color: "tertiary",
    font: "sans",
  },

  bodyStrong: {
    tag: "p",
    size: "xs",
    weight: "semibold",
    leading: "normal",
    color: "strong",
    font: "sans",
  },

  label: {
    tag: "label",
    size: "xs",
    weight: "semibold",
    leading: "normal",
    color: "secondary",
    font: "sans",
  },

  caption: {
    tag: "span",
    size: "3xs",
    weight: "normal",
    leading: "normal",
    color: "muted",
    font: "sans",
  },

  captionMono: {
    tag: "span",
    size: "3xs",
    weight: "normal",
    leading: "normal",
    color: "muted",
    font: "mono",
  },

  code: {
    tag: "span",
    size: "3xs",
    weight: "normal",
    leading: "normal",
    color: "soft",
    font: "mono",
  },

  overline: {
    tag: "span",
    size: "2xs",
    weight: "semibold",
    leading: "none",
    color: "brand",
    font: "sans",
    tracking: "wider",
    uppercase: true,
  },

  emphasis: {
    tag: "strong",
    size: "inherit",
    weight: "semibold",
    leading: "inherit",
    color: "strong",
    font: "inherit",
  },
} as const;
