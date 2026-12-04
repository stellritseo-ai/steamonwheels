interface PageSeoSchemaProps {
  path: string;
  name: string;
  description: string;
  breadcrumbName: string;
  serviceName?: string;
}

export function PageSeoSchema({
  path,
  name,
  description,
  breadcrumbName,
  serviceName,
}: PageSeoSchemaProps) {
  const canonicalUrl = `https://www.steamonwheelsnc.com${path}`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      "url": canonicalUrl,
      "name": name,
      "description": description,
      "isPartOf": {
        "@id": "https://www.steamonwheelsnc.com/#website",
      },
      "about": {
        "@id": "https://www.steamonwheelsnc.com/#business",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.steamonwheelsnc.com/",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": breadcrumbName,
          "item": canonicalUrl,
        },
      ],
    },
  ];

  if (serviceName) {
    graph.push({
      "@type": "Service",
      "name": serviceName,
      "serviceType": serviceName,
      "provider": {
        "@id": "https://www.steamonwheelsnc.com/#business",
      },
      "areaServed": [
        "Huntersville, NC",
        "Davidson, NC",
        "Maiden, NC",
        "Lincoln County, NC",
        "Mooresville, NC",
        "Lake Norman, NC",
        "Denver, NC",
      ],
    });
  }

  const schema = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
