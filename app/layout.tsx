import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dine11 — Your restaurant. Your website. Your rules.",
  description: "Dine11 brings your restaurant website, Swiggy, Zomato, POS, table QR orders and reports into one dashboard.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
