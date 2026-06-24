import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientProvider from "@/utils/ClientProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Form Template Builder",
  description:
    "A drag-and-drop builder for reusable, multi-section form templates — design forms, then fill them out and capture submissions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable}`}
        suppressHydrationWarning
      >
        <ClientProvider>{children}</ClientProvider>
      </body>
    </html>
  );
}
