export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  image: string;
  features: string[];
  benefits: string[];
}

export const COMPANY_INFO = {
  name: "Clean Sofà Roma",
  brandName: "Clean Sofà Roma",
  tagline: "At-home deep cleaning for sofas and upholstery in Rome",
  phone: "+39 328 188 6455",
  phoneRaw: "+393281886455",
  whatsappUrl: "https://wa.me/393281886455",
  email: "info@cleansofaroma.it",
  serviceArea: "At-home service in Rome."
};

export const SERVICES: ServiceItem[] = [
  {
    id: "sofa-cleaning",
    slug: "sofa-cleaning",
    title: "Sofa & Upholstery Cleaning",
    shortDesc: "At-home cleaning for fabric, leather, and faux-leather sofas and upholstered furniture.",
    fullDesc: "Clean Sofà Roma specializes in the deep cleaning of sofas and upholstered furniture at home in Rome. Services cover fabric, leather, and faux-leather sofas, with a free test of the cleaning result available at home.",
    iconName: "Sofa",
    image: "/service-sofa.jpg",
    features: [
      "Fabric sofa cleaning",
      "Leather sofa cleaning",
      "Faux-leather sofa cleaning",
      "At-home service in Rome"
    ],
    benefits: [
      "Professional care for different sofa materials",
      "A free at-home test lets you see the result",
      "No need to transport your sofa"
    ]
  },
  {
    id: "mattress-cleaning",
    slug: "mattress-cleaning",
    title: "Mattress Cleaning",
    shortDesc: "Deep cleaning and sanitization for mattresses, carried out at your home.",
    fullDesc: "Mattresses are among the upholstery items Clean Sofà Roma cleans at home in Rome. Ask for a quote and arrange a free test of the results before deciding on the service.",
    iconName: "BedDouble",
    image: "/service-mattress.jpg",
    features: [
      "At-home mattress cleaning",
      "Deep cleaning and sanitization",
      "Free test of results at home",
      "Quotes by request"
    ],
    benefits: [
      "Service carried out at your home",
      "Discuss your needs directly with the team",
      "Request a quote before booking"
    ]
  },
  {
    id: "carpet-rug-cleaning",
    slug: "carpet-rug-cleaning",
    title: "Carpet & Rug Cleaning",
    shortDesc: "At-home deep cleaning for carpets and rugs in Rome.",
    fullDesc: "Clean Sofà Roma provides deep cleaning for carpets and rugs as part of its home upholstery care services in Rome. Contact the team for a quote and to discuss the item you need cleaned.",
    iconName: "Layers",
    image: "/service-carpet.jpg",
    features: [
      "Carpet cleaning at home",
      "Rug cleaning at home",
      "Free test of results available",
      "Quotes by request"
    ],
    benefits: [
      "No need to transport large items",
      "Request a tailored quote",
      "Serving homes and hospitality venues in Rome"
    ]
  },
  {
    id: "artificial-grass-cleaning",
    slug: "artificial-grass-cleaning",
    title: "Artificial Grass Cleaning",
    shortDesc: "At-home cleaning for artificial grass in Rome.",
    fullDesc: "Artificial grass is one of the surfaces listed by Clean Sofà Roma. Get in touch to describe your space, request a quote, and arrange a visit in Rome.",
    iconName: "Sparkles",
    image: "/service-specialized.jpg",
    features: [
      "Artificial grass cleaning",
      "Service at your location",
      "Free test of results available",
      "Quotes by request"
    ],
    benefits: [
      "Cleaning at your home or venue",
      "Discuss your needs with the team",
      "Ask for a quote before arranging service"
    ]
  },
  {
    id: "sunbed-cleaning",
    slug: "sunbed-cleaning",
    title: "Sunbed & Lounger Cleaning",
    shortDesc: "Cleaning for sunbeds and loungers at homes and hospitality venues.",
    fullDesc: "Clean Sofà Roma includes sunbeds and loungers among the items it cleans. The team serves private homes, holiday homes, tourist complexes, boats, and hotels in Rome.",
    iconName: "Sun",
    image: "/service-outdoor.jpg",
    features: [
      "Sunbed cleaning",
      "Lounger cleaning",
      "Service for homes and hospitality venues",
      "Quotes by request"
    ],
    benefits: [
      "Arrange service at your location",
      "Suitable for residential and hospitality inquiries",
      "Contact the team for a tailored quote"
    ]
  },
  {
    id: "moquette-cleaning",
    slug: "moquette-cleaning",
    title: "Moquette Cleaning",
    shortDesc: "At-home cleaning for fitted carpet and moquette in Rome.",
    fullDesc: "Moquette is included in Clean Sofà Roma's upholstery and surface cleaning services. Contact the team with details of your space to request a quote and arrange a visit.",
    iconName: "Layers",
    image: "/service-commercial.jpg",
    features: [
      "Moquette cleaning",
      "Service at your location",
      "Free test of results available",
      "Quotes by request"
    ],
    benefits: [
      "No need to remove fitted carpet",
      "Discuss your space with the team",
      "Serving Rome and its hospitality venues"
    ]
  }
];

export const TRUST_POINTS = [
  {
    quote: "A team of trained professionals with experience in upholstery cleaning.",
    author: "Clean Sofà Roma",
    role: "Experienced team",
    company: "Rome"
  },
  {
    quote: "The service uses certified, eco-friendly cleaning products.",
    author: "Clean Sofà Roma",
    role: "Products and quality",
    company: "Rome"
  },
  {
    quote: "A free test of the cleaning result is available at home.",
    author: "Clean Sofà Roma",
    role: "Free at-home test",
    company: "Rome"
  },
  {
    quote: "The official website says form enquiries receive a reply within 24 hours; WhatsApp photo quotes are also available.",
    author: "Clean Sofà Roma",
    role: "Quotes and enquiries",
    company: "Rome"
  }
];

export const FAQS = [
  {
    question: "What does Clean Sofà Roma clean?",
    answer: "The service includes fabric, leather, and faux-leather sofas, mattresses, carpets, rugs, artificial grass, sunbeds, loungers, and moquette."
  },
  {
    question: "Where do you provide the service?",
    answer: "Clean Sofà Roma provides at-home service in Rome and works with private homes, holiday homes, tourist complexes, boats, and hotels."
  },
  {
    question: "Can I see the cleaning result before deciding?",
    answer: "Yes. A free test of the results at home is available. Contact the team to arrange it."
  },
  {
    question: "How do I get a quick quote?",
    answer: "Send a photo of your sofa via WhatsApp to +39 328 188 6455. The official Clean Sofà Roma website says form enquiries receive a reply within 24 hours; this preview form is not connected."
  },
  {
    question: "What products do you use?",
    answer: "The team is trained and uses certified, eco-friendly products."
  },
  {
    question: "How can I contact Clean Sofà Roma?",
    answer: "Call or message +39 328 188 6455, send a WhatsApp message, or email info@cleansofaroma.it."
  }
];

export const SPECIALS = [
  {
    id: "free-test",
    title: "Free At-Home Cleaning Test",
    discount: "FREE TEST",
    subtitle: "See the result before deciding",
    description: "Ask for a free test of the cleaning result at home before deciding on a full service.",
    code: "FREE AT-HOME TEST",
    validity: "Contact the team to arrange a visit in Rome",
    badge: "At Home"
  },
  {
    id: "photo-quote",
    title: "Quick Quote by WhatsApp",
    discount: "PHOTO QUOTE",
    subtitle: "Send a photo of your sofa",
    description: "Send a photo of your sofa via WhatsApp to +39 328 188 6455 to request a quote.",
    code: "WHATSAPP PHOTO",
    validity: "Available through the official WhatsApp contact",
    badge: "Quick & Easy"
  },
  {
    id: "hospitality",
    title: "Home & Hospitality Cleaning",
    discount: "TAILORED QUOTES",
    subtitle: "For homes, hotels, boats & more",
    description: "At-home upholstery cleaning for private homes, holiday homes, tourist complexes, boats, and hotels in Rome.",
    code: "ROME SERVICE",
    validity: "Contact the team to discuss your service",
    badge: "Service Options"
  }
];
