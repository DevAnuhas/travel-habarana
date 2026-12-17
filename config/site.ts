const whatsappNumber = "+94 70 206 7423"

export const siteConfig = {
  name: "Ceylon Safari",
  formerNames: [
    "Travel Habarana Jeep Safari & Village Foods",
    "Travel Habarana",
  ],
  description:
    "Private jeep safaris to Minneriya, Kaudulla, and Hurulu Eco Park, plus authentic village experiences led by a local Habarana team.",
  url: "https://www.ceylonsafari.com",
  locale: "en_LK",
  logo: "/assets/ceylon-safari-logo.png",
  logoDark: "/assets/ceylon-safari-logo-white.png",
  ogImage: "/assets/ceylon-safari-opengraph.jpg",
  links: {
    whatsapp: `https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=Hello%2C%20I%E2%80%99m%20interested%20in%20a%20Ceylon%20Safari%20package.%20Could%20you%20share%20pricing%20and%20availability%3F`,
    email: "mailto:habaranatravel@gmail.com",
    facebook:
      "https://facebook.com/people/Jeep-safari-habarana/61557160063166/",
    instagram: "https://www.instagram.com/travel_in_habarana/",
    tiktok: "https://www.tiktok.com/@travel.in.habaran",
    googleMaps: "https://maps.app.goo.gl/jtjd3mUANDnH3rRu5",
    googleReview: "https://g.page/r/CZ1tTFd1xJQtEBM/review",
  },
  author: "Ceylon Safari",
  contact: {
    email: "habaranatravel@gmail.com",
    phone: "+94 76 667 5883",
    phoneE164: "+94766675883",
    whatsapp: whatsappNumber,
    address: "Anuradhapura Road, Habarana 50150, Sri Lanka",
    streetAddress: "Anuradhapura Road",
    addressLocality: "Habarana",
    postalCode: "50150",
    addressCountry: "LK",
  },
  geo: {
    latitude: 8.0448936,
    longitude: 80.7515121,
  },
  openingHours: "Mo-Su 00:00-23:59",
  serviceAreas: [
    "Habarana",
    "Minneriya National Park",
    "Kaudulla National Park",
    "Hurulu Eco Park",
  ],
} as const
