import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/ui";
import { PreviewGate } from "@/components/PreviewGate";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  title: "Australian Hydronics | Hydronic Heating Supplies, Australia Wide",
  description:
    "Heat pumps, underfloor heating, radiators, valves and pumps. Supply only for trade and homeowners, with system design and quotes, shipped Australia wide from Carrum Downs, VIC.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" className={`${inter.variable} ${archivo.variable}`}>
      <body>
        <SmoothScroll />
        {children}
        <PreviewGate site="australian-hydronics" staffPath="/staff-48bea6" clientName="Australian Hydronics" cta="call" />
      </body>
    </html>
  );
}
