import proj4 from 'proj4'

// Define the Dutch Rijksdriehoekstelsel (RD New) projection
proj4.defs(
  'EPSG:28992',
  '+proj=sterea +lat_0=52.1561605555556 +lon_0=5.38763888888889 +k=0.9999079 +x_0=155000 +y_0=463000 +ellps=bessel +towgs84=565.4171,50.3319,465.5524,-0.398957,0.343988,-1.87740,4.0725 +units=m +no_defs'
)

/**
 * Convert RD (EPSG:28992) coordinates to WGS84 (EPSG:4326) lat/lng
 */
export function rdToWgs84(x: number, y: number): { lat: number; lng: number } {
  const [lng, lat] = proj4('EPSG:28992', 'EPSG:4326', [x, y])
  return { lat, lng }
}
