import type { Metadata, Viewport } from "next";
import { Great_Vibes, Montserrat } from "next/font/google";

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-kundan-script",
  display: "swap",
});

const montserrat = Montserrat({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-kundan-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aditya & Chirag · Wedding Invitation",
  description:
    "Aditya Harpale & Chirag Nagpal — 6–7 March 2027 · Kurukshetra. Interactive ribbon & jhumka wedding invitation.",
};

export const viewport: Viewport = {
  themeColor: "#e7c8a8",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${greatVibes.variable} ${montserrat.variable}`}>
        {children}
      </body>
    </html>
  );
}
