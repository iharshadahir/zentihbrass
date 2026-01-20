import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "ZenithBrass | Precision Brass Manufacturing",
  description: "ZenithBrass - Engineering Excellence in Every Component. Leading manufacturer of precision brass components with 50+ years of experience.",
  keywords: "brass manufacturing, precision engineering, brass components, industrial brass, quality brass parts",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        {children}
      </body>
    </html>
  );
}
