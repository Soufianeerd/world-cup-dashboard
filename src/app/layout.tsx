import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "FIFA World Cup Analytics | Premium Dashboard",
  description: "Plateforme institutionnelle d'analyse des données de la Coupe du Monde FIFA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body className={`font-sans min-h-screen flex bg-background`} style={{ fontFamily: '"Calibri", "Candara", "Segoe UI", "Optima", sans-serif' }}>
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 p-6 overflow-y-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
