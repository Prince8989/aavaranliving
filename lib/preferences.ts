import "server-only";
import { cookies, headers } from "next/headers";
import { DEFAULT_CURRENCY, SHIP_COUNTRY_COOKIE, isCountryCode } from "@/lib/markets";
import type { Currency } from "@/lib/generated/prisma/enums";

/** The store sells in US dollars only, wherever the visitor is. */
export async function getCurrency(): Promise<Currency> {
  return DEFAULT_CURRENCY;
}

export async function getShipCountry(): Promise<string | null> {
  const c = (await cookies()).get(SHIP_COUNTRY_COOKIE)?.value;
  if (isCountryCode(c)) return c!.toUpperCase();
  const geo = (await headers()).get("x-vercel-ip-country");
  return isCountryCode(geo) ? geo!.toUpperCase() : null;
}
