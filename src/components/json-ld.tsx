const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: "ALBET",
      url: "https://getalbet.ai",
      description:
        "Capacitación personalizada en inteligencia artificial y automatizaciones para profesionales y negocios.",
      priceRange: "$150 - $500 USD",
      areaServed: {
        "@type": "Country",
        name: "Argentina",
      },
      serviceType: [
        "Capacitación en Inteligencia Artificial",
        "Automatizaciones",
        "Consultoría AI",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "¿Qué incluye la capacitación AI de ALBET?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Una sesión personalizada de 2-3 horas donde te configuramos herramientas de AI, te enseñamos a usarlas con prompts efectivos, y te entregamos una guía personalizada para tu rubro.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cuánto cuesta la capacitación?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Desde $150 USD (paquete Arranque de 2 horas) hasta $500 USD (paquete Premium con seguimiento y automatizaciones adicionales).",
          },
        },
        {
          "@type": "Question",
          name: "¿Es presencial o virtual?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ambas opciones están disponibles. Podés tomar la sesión de forma presencial o virtual, según tu preferencia.",
          },
        },
      ],
    },
    {
      "@type": "WebSite",
      name: "ALBET",
      url: "https://getalbet.ai",
    },
  ],
};

/**
 * JSON-LD structured data for SEO.
 * Uses dangerouslySetInnerHTML which is safe here because
 * structuredData is a hardcoded constant with no user input.
 */
export function JsonLd() {
  const jsonString = JSON.stringify(structuredData);
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonString }} />;
}
