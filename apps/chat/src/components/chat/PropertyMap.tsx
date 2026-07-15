import { useMemo, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, WMSTileLayer } from 'react-leaflet'
import L from 'leaflet'
import { t } from '@/lib/i18n'
import { rdToWgs84 } from '@/utils/coordinates'

// Fix Leaflet default marker icons broken by bundlers (Vite rewrites asset paths)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl

L.Icon.Default.mergeOptions({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

interface PropertyMapProps {
  coordinatesRd: { x: number; y: number }
  address?: string
}

type MapView = 'kaart' | 'kadastraal'

const PDOK_TILES_URL =
  'https://service.pdok.nl/brt/achtergrondkaart/wmts/v2_0/standaard/EPSG:3857/{z}/{x}/{y}.png'

const BESTEMMINGSPLAN_WMS_URL =
  'https://service.pdok.nl/rwsservicedesk/ruimtelijkeplannen/wms/v1_0'

/**
 * Interactive map with two views:
 * - Kaart: Google Maps iframe showing street/satellite view
 * - Kadastraal: PDOK base map with bestemmingsplan zoning overlay
 */
export function PropertyMap({ coordinatesRd, address }: PropertyMapProps) {
  const [activeView, setActiveView] = useState<MapView>('kaart')

  const position = useMemo(
    () => rdToWgs84(coordinatesRd.x, coordinatesRd.y),
    [coordinatesRd.x, coordinatesRd.y]
  )

  const googleMapsQuery = address
    ? encodeURIComponent(address)
    : `${position.lat},${position.lng}`

  return (
    <div className="mt-4 rounded-lg overflow-hidden border border-border relative" style={{ height: 300 }}>
      {/* Floating toggle pills */}
      <div className="absolute top-3 right-3 z-[1000] flex gap-1 bg-background-white rounded-lg shadow-md p-1">
        <button
          onClick={() => setActiveView('kaart')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors
            ${activeView === 'kaart'
              ? 'bg-foreground text-foreground-light'
              : 'text-foreground-muted hover:text-foreground'}`}
        >
          {t.chat.map.map}
        </button>
        <button
          onClick={() => setActiveView('kadastraal')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors
            ${activeView === 'kadastraal'
              ? 'bg-foreground text-foreground-light'
              : 'text-foreground-muted hover:text-foreground'}`}
        >
          {t.chat.map.cadastral}
        </button>
      </div>

      {/* Map views */}
      <div style={{ height: '100%' }}>
        {activeView === 'kaart' ? (
          <iframe
            title={t.chat.map.googleMaps}
            src={`https://maps.google.com/maps?q=${googleMapsQuery}&z=17&output=embed`}
            style={{ width: '100%', height: '100%', border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <MapContainer
            center={[position.lat, position.lng]}
            zoom={17}
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom={false}
          >
            <TileLayer
              url={PDOK_TILES_URL}
              attribution='Kaartgegevens: &copy; <a href="https://www.kadaster.nl">Kadaster</a>'
              maxZoom={19}
            />
            <WMSTileLayer
              url={BESTEMMINGSPLAN_WMS_URL}
              layers="enkelbestemming"
              format="image/png"
              transparent={true}
              opacity={0.5}
            />
            <Marker position={[position.lat, position.lng]}>
              {address && <Popup>{address}</Popup>}
            </Marker>
          </MapContainer>
        )}
      </div>
    </div>
  )
}
