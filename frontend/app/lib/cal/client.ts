import { CAL } from "../site";

/**
 * Cliente mínimo de Cal.com API v2 (solo servidor).
 * Requiere `CAL_API_KEY` en el entorno. Nunca importar desde Client Components.
 */

export function getCalApiKey(): string | undefined {
  const key = process.env.CAL_API_KEY?.trim();
  return key || undefined;
}

type CalFetchOptions = {
  path: string;
  searchParams?: Record<string, string | number | undefined>;
  /** Cabecera cal-api-version (cambia según recurso). */
  apiVersion: string;
};

export async function calFetchJson<T>({
  path,
  searchParams,
  apiVersion,
}: CalFetchOptions): Promise<T | null> {
  const key = getCalApiKey();
  if (!key) return null;

  const url = new URL(`${CAL.apiBaseUrl}${path}`);
  if (searchParams) {
    for (const [k, v] of Object.entries(searchParams)) {
      if (v === undefined || v === "") continue;
      url.searchParams.set(k, String(v));
    }
  }

  const res = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${key}`,
      "cal-api-version": apiVersion,
      "Content-Type": "application/json",
    },
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    console.error(`[cal] ${res.status} ${path}`);
    return null;
  }

  return (await res.json()) as T;
}
