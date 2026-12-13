import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tln-fpv.ee"),
  title: "TLN FPV — FPV-lennud Tallinnas ja üle Eesti",
  description:
    "Kristofer, A1/A3 litsentsiga droonipiloot. FPV-videod hoonetest ja ruumidest ühe sujuva lennuga — Tallinnas ja üle Eesti. Kirjuta, et saada hinnakirja.",
  openGraph: {
    title: "TLN FPV — FPV flights in Tallinn and across Estonia",
    description:
      "FPV videos of buildings and interiors in one smooth flight. Message me to get the price list.",
    url: "https://tln-fpv.ee",
    siteName: "TLN FPV",
    locale: "et_EE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="et">
      <body>{children}</body>
    </html>
  );
}
