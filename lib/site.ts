export const site = {
  name: "Edtly",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://edtly.microclub.info").replace(
    /\/$/,
    "",
  ),
  ogImage: {
    url: { en: "/og.png", fr: "/og-fr.png" },
    width: 1200,
    height: 630,
  },
  author: { name: "3imad", url: "https://github.com/imadeddineF" },
  colors: {
    primary: "#D03232",
    background: { light: "#FBF6F6", dark: "#0F0709" },
  },
} as const;

export const ogLocales = { en: "en_US", fr: "fr_FR" } as const;
