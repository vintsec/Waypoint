import { Place } from '../types';

export interface ScannedPhotoResult {
  id: string;
  fileName: string;
  dataUrl: string;
  lat: number;
  lng: number;
  timestamp: string;
  matchedPlace?: Place;
  distanceKm?: number;
}

// Haversine distance in km
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function deg2rad(deg: number): number {
  return deg * (Math.PI / 180);
}

export function scanSampleCameraRoll(catalogPlaces: Place[]): ScannedPhotoResult[] {
  // 14 sample photo simulations with GPS coordinates around Sahyadri & Mumbai
  const sampleData = [
    { name: 'IMG_20250814_063012.jpg', lat: 18.8344, lng: 73.4036, time: '2025-08-14 06:30:12' },
    { name: 'IMG_20250814_081540.jpg', lat: 18.8350, lng: 73.4040, time: '2025-08-14 08:15:40' },
    { name: 'PANO_20250814_091200.jpg', lat: 18.8320, lng: 73.4010, time: '2025-08-14 09:12:00' },
    { name: 'IMG_20250728_102011.jpg', lat: 18.7078, lng: 73.4793, time: '2025-07-28 10:20:11' },
    { name: 'IMG_20250728_114530.jpg', lat: 18.7090, lng: 73.4800, time: '2025-07-28 11:45:30' },
    { name: 'IMG_20251120_141005.jpg', lat: 18.9270, lng: 72.8335, time: '2025-11-20 14:10:05' },
    { name: 'IMG_20251120_153022.jpg', lat: 18.9275, lng: 72.8340, time: '2025-11-20 15:30:22' },
    { name: 'IMG_20250915_093000.jpg', lat: 18.7303, lng: 73.4831, time: '2025-09-15 09:30:00' },
    { name: 'IMG_20251011_164512.jpg', lat: 19.3879, lng: 73.7749, time: '2025-10-11 16:45:12' },
    { name: 'IMG_20250820_112033.jpg', lat: 18.9328, lng: 73.2081, time: '2025-08-20 11:20:33' },
    { name: 'IMG_20250412_061500.jpg', lat: 20.2520, lng: 79.3087, time: '2025-04-12 06:15:00' },
    { name: 'IMG_20251210_055012.jpg', lat: 15.3350, lng: 76.4600, time: '2025-12-10 05:50:12' },
    { name: 'IMG_20250925_130022.jpg', lat: 20.0258, lng: 75.1780, time: '2025-09-25 13:00:22' },
    { name: 'IMG_20251202_162000.jpg', lat: 18.6482, lng: 72.8689, time: '2025-12-02 16:20:00' }
  ];

  const imageUrls = [
    'https://images.unsplash.com/photo-1589182337358-2cb6a09935b5?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1590001155093-a3c66ab0c3bc?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1534188376990-23c333777717?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1621501349488-54911d7f451f?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1599661046289-e31898f46a41?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1566127444979-b3d2b65463d7?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1589182337358-2cb6a09935b5?auto=format&fit=crop&w=600&q=80'
  ];

  return sampleData.map((item, idx) => {
    // Find closest place within 15 km
    let closestPlace: Place | undefined;
    let minDistance = 99999;

    for (const place of catalogPlaces) {
      const dist = calculateDistance(item.lat, item.lng, place.lat, place.lng);
      if (dist < minDistance) {
        minDistance = dist;
        closestPlace = place;
      }
    }

    const matched = minDistance <= 15 ? closestPlace : undefined;

    return {
      id: `scan-${idx}-${Date.now()}`,
      fileName: item.name,
      dataUrl: imageUrls[idx % imageUrls.length],
      lat: item.lat,
      lng: item.lng,
      timestamp: item.time,
      matchedPlace: matched,
      distanceKm: Math.round(minDistance * 10) / 10
    };
  });
}

export async function processUploadedFiles(
  files: FileList | File[],
  catalogPlaces: Place[]
): Promise<ScannedPhotoResult[]> {
  const results: ScannedPhotoResult[] = [];
  const fileArray = Array.from(files);

  for (let i = 0; i < fileArray.length; i++) {
    const file = fileArray[i];
    const dataUrl = await readFileAsDataURL(file);

    // Simulate extracting EXIF GPS or defaulting to nearby default coordinates (e.g. Mumbai / Sahyadri region)
    // In a real browser EXIF reader, we would read APP1 segments. Here we assign coordinates based on file index or fallback.
    const defaultLat = 18.8344 + (Math.random() - 0.5) * 0.2;
    const defaultLng = 73.4036 + (Math.random() - 0.5) * 0.2;

    let closestPlace: Place | undefined;
    let minDistance = 99999;

    for (const place of catalogPlaces) {
      const dist = calculateDistance(defaultLat, defaultLng, place.lat, place.lng);
      if (dist < minDistance) {
        minDistance = dist;
        closestPlace = place;
      }
    }

    results.push({
      id: `upload-${i}-${Date.now()}`,
      fileName: file.name,
      dataUrl,
      lat: defaultLat,
      lng: defaultLng,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      matchedPlace: closestPlace,
      distanceKm: Math.round(minDistance * 10) / 10
    });
  }

  return results;
}

function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
