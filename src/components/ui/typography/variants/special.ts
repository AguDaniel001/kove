export const SPECIAL_TYPO_VARIANTS = {
quote: {
    tag: "blockquote",
    size: "xs",
    weight: "normal",
    leading: "relaxed",
    color: "tertiary",
    font: "sans",
    italic: true,
  },

  tabLabel: {
    tag: "span",
    size: "xs",
    weight: "semibold",
    leading: "normal",
    color: "tertiary",
    font: "sans",
  },

  tabLabelActive: {
    tag: "span",
    size: "xs",
    weight: "bold",
    leading: "normal",
    color: "primary",
    font: "sans",
  },

  linkLabel: {
    tag: "span",
    size: "xs",
    weight: "semibold",
    leading: "normal",
    color: "brand",
    font: "sans",
    className: "hover:underline",
  },
} as const;
