import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Cape Breton Auto-Radiator Co. | Radiator & Cooling Specialists | Sydney, NS",
  description:
    "Cape Breton's trusted radiator, cooling system & A/C specialists since 1960. Same-day service, BBB A+ rated. 518 Grand Lake Rd, Sydney, NS. Call (902) 564-6362.",
  keywords: [
    "radiator repair Sydney NS",
    "auto cooling system",
    "air conditioning service Cape Breton",
    "fuel pump repair",
    "heater core replacement",
    "auto radiator Sydney",
  ],
  authors: [{ name: "Cape Breton Auto-Radiator Co." }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Cape Breton Auto-Radiator Co. | Sydney, NS",
    description:
      "Serving Cape Breton since 1960. Expert radiator, A/C, cooling & fuel system repairs. Same-day service available.",
    url: "https://capebretonrad.com",
    siteName: "Cape Breton Auto-Radiator Co.",
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cape Breton Auto-Radiator Co.",
    description:
      "Trusted auto cooling specialists in Sydney, NS since 1960.",
  },
  alternates: {
    canonical: "https://capebretonrad.com",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${oswald.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}