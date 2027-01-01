import type { Metadata } from "next";
import { Suspense } from "react";
import { Fira_Sans, Fira_Code, Playfair_Display } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { WatchlistProvider } from "@/lib/watchlist-context";
import { AuthProvider } from "@/lib/auth-context";
import { ConsentProvider } from "@/lib/consent-context";
import CookieConsent from "@/components/CookieConsent";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const firaSans = Fira_Sans({
  variable: "--font-fira-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "2ndLook",
  description: "Preise für Streetwear, Sneaker und Nischendüfte im Blick.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${firaSans.variable} ${firaCode.variable} ${playfairDisplay.variable}`}>
      <body className="flex min-h-screen flex-col font-sans text-foreground">
        <ConsentProvider>
        <AuthProvider>
          <WatchlistProvider>
            <Suspense fallback={null}>
              <Nav />
            </Suspense>
            <main className="flex-1">{children}</main>
            <Footer />
          </WatchlistProvider>
        </AuthProvider>
        <CookieConsent />
        </ConsentProvider>
      </body>
    </html>
  );
}
