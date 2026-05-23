import type { Metadata } from "next";
import { Nunito, League_Spartan, Merriweather } from "next/font/google";
import { LenisProvider } from "@/components/LenisProvider";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});
const spartan = League_Spartan({
  subsets: ["latin"],
  variable: "--font-spartan",
  display: "swap",
  weight: ["700", "800", "900"],
});
const merriweather = Merriweather({
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-merriweather",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Moksh Sharma",
  description: "Portfolio - Data Analysis & Web Development",
  icons: {
    icon: "/assets/images/image.webp",
    apple: "/assets/images/image.webp",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

type LayoutProps = Readonly<{
  children: React.ReactNode;
  params?: Promise<Record<string, string>>;
}>;

export default async function RootLayout({ children, params }: LayoutProps) {
  await (params ?? Promise.resolve({}));
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${spartan.variable} ${merriweather.variable}`}
      suppressHydrationWarning
    >
      <body className="text-white font-nunito bg-[#0a0a0a] antialiased md:cursor-none overflow-x-hidden">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
