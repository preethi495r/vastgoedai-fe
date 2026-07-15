/**
 * PDOK Locatieserver Service
 *
 * Wraps the public PDOK Locatieserver geocoder for address autocomplete.
 * No API key required, CORS-enabled — called directly from the browser.
 *
 * Two endpoints used:
 *   /suggest — type-ahead suggestions (id + display name)
 *   /lookup  — full record by id (postcode, huis_nlt, etc.)
 *
 * The lookup response is normalized to the shape used elsewhere in the app:
 *   - postcode: spaced format ("1082 GB"), matching what the rest of the app stores.
 *   - huisnummer: PDOK's `huis_nlt` (canonical "43" / "43A" / "43-2" / "43A-2").
 *   - weergavenaam: full display string for restoring the input on later loads.
 */

const PDOK_BASE_URL = 'https://api.pdok.nl/bzk/locatieserver/search/v3_1'

// ---------- Types ----------

export interface AddressSuggestion {
  id: string
  weergavenaam: string
}

export interface AddressDetails {
  postcode: string       // spaced: "1082 GB"
  huisnummer: string     // huis_nlt: "43" | "43A" | "43-2" | "43A-2"
  weergavenaam: string   // "Overvoorde 43-2, 1082GB Amsterdam"
}

// PDOK response shapes (only the fields we actually consume)
interface PdokSuggestDoc {
  id: string
  type: string
  weergavenaam: string
}

interface PdokLookupDoc {
  postcode?: string
  huisnummer?: number
  huis_nlt?: string
  weergavenaam?: string
}

interface PdokResponse<T> {
  response: {
    numFound: number
    docs: T[]
  }
}

// ---------- Helpers ----------

// PDOK returns "1082GB"; the rest of the app uses "1082 GB".
function formatPostcodeWithSpace(pc: string): string {
  const cleaned = pc.replace(/\s/g, '').toUpperCase()
  if (cleaned.length === 6) {
    return `${cleaned.slice(0, 4)} ${cleaned.slice(4)}`
  }
  return cleaned
}

// ---------- API ----------

/**
 * Fetch up to 10 address suggestions for a query string.
 * Filters to addresses only; restricts to hoofdadres to avoid duplicate sub-addresses
 * sharing the same physical location. Empty/short queries return [] without calling PDOK.
 */
export async function suggestAddresses(
  q: string,
  signal?: AbortSignal,
): Promise<AddressSuggestion[]> {
  const trimmed = q.trim()
  if (trimmed.length < 3) return []

  const params = new URLSearchParams({
    q: trimmed,
    fq: 'type:adres',
    rows: '10',
    fl: 'id,weergavenaam,type',
  })
  // URLSearchParams collapses repeated keys; append a second fq manually
  const url = `${PDOK_BASE_URL}/suggest?${params.toString()}&fq=adrestype:hoofdadres`

  const res = await fetch(url, { signal })
  if (!res.ok) {
    throw new Error(`PDOK suggest failed: HTTP ${res.status}`)
  }
  const data = (await res.json()) as PdokResponse<PdokSuggestDoc>
  return data.response.docs.map((d) => ({ id: d.id, weergavenaam: d.weergavenaam }))
}

/**
 * Fetch the full record for a suggestion id and normalize it to AddressDetails.
 * Throws if the record cannot be found or is missing required fields.
 */
export async function lookupAddress(
  id: string,
  signal?: AbortSignal,
): Promise<AddressDetails> {
  const params = new URLSearchParams({
    id,
    fl: 'postcode,huis_nlt,huisnummer,weergavenaam',
  })
  const url = `${PDOK_BASE_URL}/lookup?${params.toString()}`

  const res = await fetch(url, { signal })
  if (!res.ok) {
    throw new Error(`PDOK lookup failed: HTTP ${res.status}`)
  }
  const data = (await res.json()) as PdokResponse<PdokLookupDoc>
  const doc = data.response.docs[0]
  if (!doc) {
    throw new Error('PDOK lookup: no record for id')
  }

  // huis_nlt is the canonical combined form; fall back to bare huisnummer if absent.
  const huisnummer = doc.huis_nlt ?? (doc.huisnummer != null ? String(doc.huisnummer) : '')
  const postcode = doc.postcode ? formatPostcodeWithSpace(doc.postcode) : ''
  const weergavenaam = doc.weergavenaam ?? ''

  if (!postcode || !huisnummer) {
    throw new Error('PDOK lookup: record missing postcode or huisnummer')
  }

  return { postcode, huisnummer, weergavenaam }
}

export const pdokService = {
  suggestAddresses,
  lookupAddress,
}
