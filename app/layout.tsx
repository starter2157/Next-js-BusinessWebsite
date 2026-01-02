import { Rubik } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const rubikSprayPaint = Rubik({
  subsets: ["latin"],
});

export const metadata = {
  title: "Dee-Ice",
  description: ""
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className="m-0 p-0 bg-white scroll-smooth" lang="en">
      <body className={`${rubikSprayPaint.className} antialiased m-0 p-0 bg-white`}>
        {children}
      </body>
    </html>
  )
}
