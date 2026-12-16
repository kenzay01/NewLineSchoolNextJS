export default function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "New Study Line",
    alternateName: "New Study Line School",
    url: "https://newstudyline.com.ua",
    logo: "https://newstudyline.com.ua/icon.png",
    description:
      "Школа англійської мови та офіційний підготовчий центр Cambridge English у Борисполі. Курси для дітей, підлітків і дорослих онлайн та офлайн.",
    email: "nnewstudyline@gmail.com",
    telephone: "+380677149862",
    address: {
      "@type": "PostalAddress",
      streetAddress: "вул. Білодідівка 19",
      addressLocality: "Бориспіль",
      addressRegion: "Київська область",
      addressCountry: "UA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 50.3509,
      longitude: 30.955,
    },
    sameAs: [
      "https://www.instagram.com/new_study_line",
      "https://www.tiktok.com/@new_line_school",
      "https://t.me/new_line_school_boryspil",
    ],
    areaServed: {
      "@type": "Country",
      name: "Ukraine",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "UAH",
      price: "340",
      description: "Одне заняття англійської від 340 грн",
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "New Study Line",
    url: "https://newstudyline.com.ua",
    inLanguage: "uk-UA",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
