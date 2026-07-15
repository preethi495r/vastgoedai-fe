import type { PropertyContext } from '@/types/chat'
import { t, interpolate } from '@/lib/i18n'
import { PropertyMap } from './PropertyMap'

interface PropertyContextCardProps {
  context: PropertyContext
}

const euroFormatter = new Intl.NumberFormat('nl-NL', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

const dateFormatter = new Intl.DateTimeFormat('nl-NL', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
})

function formatEuro(value: number): string {
  return euroFormatter.format(value)
}

function formatDate(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return dateFormatter.format(date)
}

export function PropertyContextCard({ context }: PropertyContextCardProps) {
  const monumentTypes = [
    context.is_rijksmonument ? t.chat.property.nationalMonument : null,
    context.is_gemeentelijk_monument ? t.chat.property.municipalMonument : null,
    context.is_beschermd_gezicht ? t.chat.property.protectedTownscape : null,
    context.is_unesco ? t.chat.property.unesco : null,
  ].filter((v): v is string => v !== null)

  const parcelArea = context.parcel_area_m2 ?? context.perceel_oppervlakte_m2

  return (
    <div className="max-w-3xl mx-auto px-4 py-4">
      <div className="bg-background-white border border-border rounded-lg shadow-sm overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3 bg-background-subtle border-b border-border">
          <h3 className="text-sm font-medium text-foreground">
            {t.chat.property.heading}
          </h3>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Address - prominent display */}
          <div className="mb-4">
            <div className="text-base font-medium text-foreground">
              {context.address}
            </div>
            <div className="text-sm text-foreground-muted">
              {context.municipality}
              {context.gemeente_code && ` (${context.gemeente_code})`}
            </div>
          </div>

          {/* Property details grid */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {context.living_area_m2 != null && (
              <PropertyDetail
                label={t.chat.property.livingArea}
                value={`${context.living_area_m2} m²`}
              />
            )}

            {context.footprint_area_m2 != null && (
              <PropertyDetail
                label={t.chat.property.footprintArea}
                value={`${context.footprint_area_m2.toFixed(1)} m²`}
              />
            )}

            {parcelArea != null && (
              <PropertyDetail
                label={t.chat.property.parcelArea}
                value={`${parcelArea.toFixed(1)} m²`}
              />
            )}

            {context.build_year != null && (
              <PropertyDetail
                label={t.chat.property.buildYear}
                value={
                  context.building_age != null
                    ? interpolate(t.chat.property.buildYearWithAge, {
                        year: String(context.build_year),
                        age: String(context.building_age),
                      })
                    : String(context.build_year)
                }
              />
            )}

            {context.woningtype && (
              <PropertyDetail
                label={t.chat.property.propertyType}
                value={context.woningtype}
              />
            )}

            {context.usage_purpose && (
              <PropertyDetail
                label={t.chat.property.usagePurpose}
                value={context.usage_purpose}
              />
            )}

            {context.building_status && (
              <PropertyDetail
                label={t.chat.property.status}
                value={context.building_status}
              />
            )}

            {context.building_count != null && context.building_count > 1 && (
              <PropertyDetail
                label={t.chat.property.buildingCount}
                value={String(context.building_count)}
              />
            )}

            {context.aantal_verblijfsobjecten_in_pand != null && (
              <PropertyDetail
                label={t.chat.property.residenceUnits}
                value={String(context.aantal_verblijfsobjecten_in_pand)}
              />
            )}

            {context.estimated_floors != null && (
              <PropertyDetail
                label={t.chat.property.floors}
                value={context.estimated_floors.toFixed(1)}
              />
            )}

            {context.woz_waarde != null && (
              <PropertyDetail
                label={t.chat.property.wozValue}
                value={formatEuro(context.woz_waarde)}
              />
            )}

            {context.woz_peildatum && (
              <PropertyDetail
                label={t.chat.property.wozReferenceDate}
                value={formatDate(context.woz_peildatum)}
              />
            )}

            {context.geschatte_waarde != null && (
              <PropertyDetail
                label={t.chat.property.estimatedValue}
                value={formatEuro(context.geschatte_waarde)}
              />
            )}

            {context.geschatte_prijs_per_m2 != null && (
              <PropertyDetail
                label={t.chat.property.estimatedPricePerM2}
                value={formatEuro(context.geschatte_prijs_per_m2)}
              />
            )}

            {monumentTypes.length > 0 && (
              <PropertyDetail
                label={t.chat.property.monument}
                value={monumentTypes.join(', ')}
              />
            )}

            {context.monument_type && (
              <PropertyDetail
                label={t.chat.property.monumentType}
                value={context.monument_type}
              />
            )}

            {context.monument_number && (
              <PropertyDetail
                label={t.chat.property.monumentNumber}
                value={context.monument_number}
              />
            )}

            {context.monument_protection_date && (
              <PropertyDetail
                label={t.chat.property.monumentProtectionDate}
                value={formatDate(context.monument_protection_date)}
              />
            )}

            {context.coordinates_rd && (
              <PropertyDetail
                label={t.chat.property.coordinatesRd}
                value={`${context.coordinates_rd.x.toFixed(0)}, ${context.coordinates_rd.y.toFixed(0)}`}
              />
            )}
          </div>

          {/* Embedded map */}
          {context.coordinates_rd && (
            <PropertyMap
              coordinatesRd={context.coordinates_rd}
              address={context.address}
            />
          )}

          {/* External links */}
          {(context.pdok_viewer_link || context.bag_3d_link || context.monument_register_url) && (
            <div className="mt-4 pt-3 border-t border-border flex flex-wrap gap-4">
              {context.pdok_viewer_link && (
                <a
                  href={context.pdok_viewer_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-accent-blue hover:underline"
                >
                  <MapIcon />
                  {t.chat.property.pdokViewer}
                </a>
              )}
              {context.bag_3d_link && (
                <a
                  href={context.bag_3d_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-accent-blue hover:underline"
                >
                  <BuildingIcon />
                  {t.chat.property.bag3dViewer}
                </a>
              )}
              {context.monument_register_url && (
                <a
                  href={context.monument_register_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-accent-blue hover:underline"
                >
                  <BuildingIcon />
                  {t.chat.property.monumentRegisterLink}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

interface PropertyDetailProps {
  label: string
  value: string
}

function PropertyDetail({ label, value }: PropertyDetailProps) {
  return (
    <div className="flex justify-between py-1">
      <span className="text-foreground-muted">{label}</span>
      <span className="text-foreground font-medium">{value}</span>
    </div>
  )
}

function MapIcon() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  )
}

function BuildingIcon() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
      />
    </svg>
  )
}
