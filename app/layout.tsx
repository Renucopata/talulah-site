import type { Metadata, Viewport } from "next";
import { Anton, Archivo, JetBrains_Mono } from "next/font/google";
import { INTRO_HEAD_SCRIPT } from "@/lib/intro";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Talulah — Para quienes exploran el mundo",
  description: "Restaurante Talulah, La Paz. Menú, horarios y reservas.",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_HEAD_SCRIPT }} />
      </head>
      <body className={`${anton.variable} ${archivo.variable} ${jetbrains.variable} antialiased`}>
        {children}
        <WhatsAppFab />
      </body>
    </html>
  );
}
