import { Onest } from 'next/font/google';
import { DefaultLayout } from "@/layout";
import type { Metadata } from "next";
import '../styles/globals.css';

const onest = Onest({ subsets: ['latin', 'cyrillic'] });


export const metadata: Metadata = {
  title: "E-Qalau",
  description: "Информационная система по цифровизации строительной отрасли",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={onest.className}>
        <DefaultLayout>
          {children}
        </DefaultLayout>
      </body>
    </html>
  );
}
