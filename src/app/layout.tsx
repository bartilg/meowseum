import type { Metadata } from "next";
import { Bungee, Mochiy_Pop_One, Nunito } from "next/font/google";
import "./globals.css";

const bungee = Bungee({ variable: "--font-bungee", weight: "400", subsets: ["latin"] });
const mochiy = Mochiy_Pop_One({ variable: "--font-mochiy", weight: "400", subsets: ["latin"] });
const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"], weight: ["400", "700", "800", "900"] });

export const metadata: Metadata = {
  title: "MEOWSEUM ∞ Under-the-Counter Club",
  description: "A superflat, speed-racing museum membership game. Visit more, unlock live dinosaurs, Bigfoot and the Holy Grail.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bungee.variable} ${mochiy.variable} ${nunito.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
