import { Html, Head, Main, NextScript } from 'next/document';
import Script from 'next/script';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/initials-180x180.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/initials-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/initials-16x16.png" />
        <link rel="manifest" href="/icons/site.webmanifest" />
        <link rel="shortcut icon" href="/icons/initials.ico" />
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#ffffff" />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
        {/*
          `afterInteractive` keeps the Turnstile API script out of the critical render path while still landing
          before the contact form's mount-time polling budget (~5s) on typical connections. `lazyOnload` would
          push it past that window and leave the widget unrendered.
        */}
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
      </body>
    </Html>
  );
}
