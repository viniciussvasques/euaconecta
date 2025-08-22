'use client';

import Script from 'next/script';

export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const hjId = process.env.NEXT_PUBLIC_HOTJAR_ID;
  const hjSv = process.env.NEXT_PUBLIC_HOTJAR_SV || '6';
  const sentryDsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

  return (
    <>
      {gaId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
            `}
          </Script>
        </>
      )}

      {hjId && (
        <Script id="hotjar" strategy="afterInteractive">
          {`
            (function(h,o,t,j,a,r){
              h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
              h._hjSettings={hjid:${hjId},hjsv:${hjSv}};
              a=o.getElementsByTagName('head')[0];
              r=o.createElement('script');r.async=1;
              r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
              a.appendChild(r);
            })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
          `}
        </Script>
      )}

      {sentryDsn && (
        <>
          <Script src="https://browser.sentry-cdn.com/7.120.1/bundle.tracing.min.js" integrity="sha384-FRzsR1VtG2C4lQqAS4h/1vR9g9u8o3Xzv7y1QyZ0nY+59Q0nKQbD6uOr8o3zY7rP" crossOrigin="anonymous" strategy="afterInteractive" />
          <Script id="sentry-init" strategy="afterInteractive">
            {`
              if (window.Sentry) {
                window.Sentry.init({ dsn: '${sentryDsn}', tracesSampleRate: 0.1 });
              }
            `}
          </Script>
        </>
      )}
    </>
  );
}
