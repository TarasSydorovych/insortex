import localFont from "next/font/local";

const adminFont = localFont({
  src: [
    { path: "../font/monrope/Manrope-Regular.woff2", weight: "400" },
    { path: "../font/monrope/Manrope-Semibold.woff2", weight: "600" },
    { path: "../font/monrope/Manrope-Bold.woff2", weight: "700" },
    { path: "../font/monrope/Manrope-ExtraBold.woff2", weight: "800" },
  ],
  display: "swap",
});

export default adminFont;
