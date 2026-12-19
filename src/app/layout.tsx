import type { Metadata } from "next";
import { Geist, Inter, Manrope } from "next/font/google";
import { AnnouncerProvider } from "@/components/ui/Announcer";
import { AppStateProvider } from "@/lib/app-state";
import "./globals.css";

// Only the weights used in the design (DESIGN.md §2.3).
const geist = Geist({
  variable: "--font-geist-loaded",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter-loaded",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope-loaded",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Creators.app",
  description: "Creator sign-in and bookings",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${inter.variable} ${manrope.variable}`}>
      <body>
        <AppStateProvider>
          <AnnouncerProvider>{children}</AnnouncerProvider>
        </AppStateProvider>
      </body>
    </html>
  );
}
