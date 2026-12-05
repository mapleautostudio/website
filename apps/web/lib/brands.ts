import { SHOP } from "@/lib/content/contact";
import { SERVICES_BY_SLUG } from "@/lib/content/services";
import type { BookingBrand, BookingRow, BookingTimeWindow } from "@/lib/supabase/types";

/**
 * The two shops whose bookings share this table. Akaal AutoHub's website
 * (prairiesites/akaal-autohub) saves into it with brand "akaal"; its facts below
 * come from that repo's lib/content/business.ts and services.ts. Keep in step.
 */

export type ShopInfo = {
  name: string;
  phone: string;
  where: string;
  /** "studio" or "shop", for sentences like "call the studio". */
  place: string;
  /** Where a declined customer goes to rebook. Null: this site. */
  siteUrl: string | null;
};

export const SHOPS: Record<BookingBrand, ShopInfo> = {
  maple: {
    name: SHOP.brand.full,
    phone: SHOP.phone,
    where: `${SHOP.location.line1}, ${SHOP.location.city}`,
    place: "studio",
    siteUrl: null,
  },
  akaal: {
    name: "Akaal AutoHub",
    phone: "(639) 637-0009",
    where: "Unit 10, 331 60th St E, Saskatoon, SK S7K 8C8",
    place: "shop",
    siteUrl: process.env.AKAAL_SITE_URL ?? "https://akaalautohub.ca",
  },
};

const AKAAL_SERVICES: Record<string, string> = {
  diagnostics: "Diagnostics",
  engine: "Engine work",
  transmission: "Transmission swaps",
  brakes: "Brakes",
  "tires-wheels": "Tires & wheels",
  "oil-fluids": "Oil & fluid changes",
  suspension: "Suspension & wheel alignment",
  "heating-ac": "Heating & A/C",
  cooling: "Radiator & cooling",
  "starters-alternators": "Starters & alternators",
  exhaust: "Exhaust",
  "lift-kits": "Lift & levelling kits",
  detailing: "Detailing",
  "not-sure": "Not sure",
};

const AKAAL_TIME_WINDOWS: Record<BookingTimeWindow, string> = {
  morning: "Morning (9:30 – 12)",
  afternoon: "Afternoon (12 – 16)",
  evening: "Evening (16 – 18:30)",
  flexible: "Flexible",
};

export const BRAND_LABEL: Record<BookingBrand, string> = { maple: "Maple", akaal: "Akaal" };

/** Rows written before the brand column existed read as Maple's. */
export const shopFor = (b: Pick<BookingRow, "brand">): ShopInfo => SHOPS[b.brand ?? "maple"];

export function bookingServiceLabel(b: Pick<BookingRow, "brand" | "service">): string {
  if (b.brand === "akaal") return AKAAL_SERVICES[b.service] ?? b.service;
  return SERVICES_BY_SLUG[b.service]?.shortTitle ?? b.service;
}

/** Akaal's windows follow its own hours; Maple keeps the labels its pages already use. */
export function akaalTimeWindowLabel(w: BookingTimeWindow): string {
  return AKAAL_TIME_WINDOWS[w] ?? w;
}

/** `Maple Auto Studio <x@y>` → `Akaal AutoHub <x@y>`: one verified sender, the right shop name. */
export function senderFor(brand: BookingBrand, from: string): string {
  if (brand !== "akaal") return from;
  const address = from.match(/<([^>]+)>/)?.[1] ?? from;
  return `${SHOPS.akaal.name} <${address}>`;
}
