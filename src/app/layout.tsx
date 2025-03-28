import { Onest } from 'next/font/google';
import { DefaultLayout } from "@/layout";
import type { Metadata } from "next";
import '../styles/globals.css';
import { getLocale, getMessages } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';
import Head from 'next/head';

const onest = Onest({ subsets: ['latin', 'cyrillic'] });

export const metadata: Metadata = {
  
  title: "E-Qalau",
  description: "Информационная система по цифровизации строительной отрасли",
  keywords: 'qalau, e-qalau, eqalau, eqala',
  robots: {
    index: true,
    follow: false
  }
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <Head>
     
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_TAG_ID}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-11491619648');
            `,
          }}
        />
        {/* Event snippet for Просмотр страницы conversion page */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              gtag('event', 'conversion', {
                  'send_to': AW-11491619648/Arq_CM3wlvkZEMDm0Ocq',
                  'value': 1.0,
                  'currency': 'USD'
              });
            `,
          }}
        />
      </Head>
      <body className={onest.className}>
        <NextIntlClientProvider messages={messages}>
          <DefaultLayout>
            {children}
          </DefaultLayout>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
