import { Noto_Sans_Thai, Noto_Serif_Thai, Rubik } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const rubik = Rubik({
  subsets: ["latin"]
});

const notoSerifThai = Noto_Serif_Thai({
  subsets: ["latin"]
})

const notoSansThai = Noto_Sans_Thai({
  subsets: ["latin"]
})

export const metadata = {
  title: "Dee-Ice",
  description: ""
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className="m-0 p-0 bg-white scroll-smooth" lang="en">
      <body className={`${notoSansThai.className} antialiased m-0 p-0 bg-white`}>
        {children}
      </body>
    </html>
  )
}
