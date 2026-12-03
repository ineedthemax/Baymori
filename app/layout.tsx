import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Baymori | Website Design, Hosting & Maintenance",
  description: "Baymori builds websites for businesses and creators and helps with managed hosting, website updates, and ongoing care.",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
