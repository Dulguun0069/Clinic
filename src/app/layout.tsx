import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import DarkModeToggle from "@/components/ui/DarkModeToggle";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Duk's Dental Clinic",
  description: "Professional dental clinic in Mongolia",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn" className="scroll-smooth">
      <body className={`${poppins.variable} font-sans antialiased`}>
        <LanguageProvider>
          <DarkModeToggle />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
