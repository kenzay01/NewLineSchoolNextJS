"use client";
import Script from 'next/script';

// Додаємо типи для gtag
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

const GOOGLE_ADS_ID = 'AW-17007031739';

// Функція для відстеження конверсій
export const trackConversion = (conversionLabel?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'conversion', {
      send_to: `${GOOGLE_ADS_ID}${conversionLabel ? `/${conversionLabel}` : ''}`,
    });
  }
};

// Функція для відстеження подачі заявки на урок
export const trackFreeLessonRequest = () => {
  trackConversion(); // Можна додати конкретний лейбл пізніше, якщо потрібно
};

// Функція для відстеження реєстрації на курс
export const trackCourseRegistration = () => {
  trackConversion(); // Можна додати конкретний лейбл пізніше, якщо потрібно
};

export default function GoogleAds() {
  return (
    <>
      {/* Global site tag (gtag.js) - Google Ads */}
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
      />
      <Script
        id="google-ads-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GOOGLE_ADS_ID}');
          `,
        }}
      />
    </>
  );
} 