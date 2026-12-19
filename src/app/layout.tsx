import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { getSettings } from "@/lib/data";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "The Wellness Club Gym Xpress | Gyms & Franchise in India and Nepal",
    template: "%s | The Wellness Club Gym Xpress",
  },
  description:
    "Cardio, strength, yoga and pilates at The Wellness Club Gym Xpress. Find a gym near you or explore franchise opportunities across India and Nepal.",
  openGraph: {
    type: "website",
    siteName: SITE.name,
    images: [SITE.heroImage],
  },
};

export const viewport: Viewport = { themeColor: "#0a0a0b" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-brand focus:px-4 focus:py-2">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer contact={settings.contact} />
        <FloatingContact contact={settings.contact} />
      </body>
    </html>
  );
}
