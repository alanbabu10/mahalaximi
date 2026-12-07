// Company contact details and office locations, used by the home page,
// contact page and structured data. Edit here rather than in the JSX.

export type Location = {
  id: string;
  unit: string;
  label: string;
  name?: string; // business name; leave out if not known
  addressLines: string[];
  locality: string;
  region: string;
  postalCode: string;
  phoneDisplay?: string;
  phoneHref?: string;
  email?: string;
  // Google Business Profile. Links and the map fall back to the address without it.
  google?: { placeId: string; cid: string };
};

function mapsQuery(loc: Location) {
  return encodeURIComponent(
    [...(loc.google && loc.name ? [loc.name] : []), ...loc.addressLines, `${loc.locality}, ${loc.region} ${loc.postalCode}`].join(", ")
  );
}

export function mapsSearchUrl(loc: Location) {
  return `https://www.google.com/maps/search/?api=1&query=${mapsQuery(loc)}${
    loc.google ? `&query_place_id=${loc.google.placeId}` : ""
  }`;
}

export function mapsDirectionsUrl(loc: Location) {
  return `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery(loc)}${
    loc.google ? `&destination_place_id=${loc.google.placeId}` : ""
  }`;
}

// Google Business Profile page (reviews, photos, hours).
export function googleProfileUrl(loc: Location) {
  return loc.google && `https://www.google.com/maps?cid=${loc.google.cid}`;
}

export function mapsEmbedUrl(loc: Location) {
  const place = loc.google ? `cid=${loc.google.cid}` : `q=${mapsQuery(loc)}`;
  return `https://maps.google.com/maps?${place}&z=15&output=embed`;
}

export const mumbaiUnit = {
  id: "mumbai",
  unit: "Unit 1",
  label: "Corporate Office · Mumbai",
  name: "Laxmi Die Works",
  addressLines: [
    "Gala No. 23, 24 & 25, Sai Compound",
    "CTS No. 149, Survey No. 29, Hissa No. 13",
    "Laxmi Nagar, Charkop Village",
  ],
  locality: "Mumbai",
  region: "Maharashtra",
  postalCode: "400067",
  phoneDisplay: "+91 98692 35732",
  phoneHref: "tel:+919869235732",
  email: "laxmidieworks@rediffmail.com",
  google: {
    placeId: "ChIJXTzwybm25zsRy3_SdhwtYeQ",
    cid: "16456484113664344011",
  },
} satisfies Location;

// Next door to Unit 1, so the addresses overlap (both include Gala No. 25).
// No separate phone or email.
export const kandivliUnit: Location = {
  id: "kandivli",
  unit: "Unit 2",
  label: "Mumbai",
  name: "Laxmi Mill Tech Engineering",
  addressLines: [
    "CTS No. 149, Laxmi Nagar, Charkop Village",
    "Gala No. 25, Sai Compound",
    "MG Road, Kandivli West",
  ],
  locality: "Mumbai",
  region: "Maharashtra",
  postalCode: "400067",
};

export const keralaUnit = {
  id: "kerala",
  unit: "Unit 3",
  label: "Manufacturing Works · Keralam",
  name: "Mahalaxmi Tools & Plastic Industries LLP",
  addressLines: [
    "Plot No. 57, KSIDC Industrial Growth Centre",
    "KSIDC Road, Kelamangalam, Pallipuram",
  ],
  locality: "Cherthala",
  region: "Keralam",
  postalCode: "688541",
  phoneDisplay: "+91 98201 13605",
  phoneHref: "tel:+919820113605",
  email: "accounts@mahalaxmitoolsandplastic.com",
  google: {
    placeId: "ChIJg7W0gvV7CDsRfDH5uCComzg",
    cid: "4079038746009874812",
  },
} satisfies Location;

// In unit order: 1, 2, 3.
export const locations: Location[] = [mumbaiUnit, kandivliUnit, keralaUnit];

// WhatsApp enquiries go to the Kerala unit, which this site represents.
export const whatsappNumber = "919820113605";

export function whatsappUrl(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
