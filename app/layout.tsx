import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Paris Business School | Top Business & Management School in Paris",
  description:
    "Master in Management and 3-year Bachelor programs at Paris Business School. Work-study tracks with multiple specializations. Business School in Paris.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${raleway.variable} h-full antialiased scroll-smooth`}
    >
      <body
        className={`${raleway.className} min-h-full flex flex-col bg-white text-black overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
