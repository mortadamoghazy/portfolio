import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  title: "Mortada MOGHAZY | Robotics & AI",
  description: "Portfolio of Mortada Moghazy, M2 graduate in Mobile Autonomous Robotic Systems seeking a PhD in Robotics, AI & Control.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
