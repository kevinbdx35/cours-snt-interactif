const UNSPLASH_API_URL = 'https://api.unsplash.com';
const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

const getHeaders = () => ({
  'Authorization': `Client-ID ${ACCESS_KEY}`,
  'Content-Type': 'application/json'
});

export interface UnsplashImage {
  id: string;
  urls: {
    raw: string;
    full: string;
    regular: string;
    small: string;
    thumb: string;
  };
  alt_description?: string;
  user: {
    name: string;
    username: string;
    links: {
      html: string;
    };
  };
  description?: string;
  width: number;
  height: number;
  color: string;
  downloads: number;
}

export const CHAPTER_THEMES = {
  internet: 'network,server,data center,cables',
  web: 'website,coding,browser,html',
  'reseaux-sociaux': 'social media,communication,smartphone,network',
  geolocalisation: 'gps,satellite,map,location',
  'objets-connectes': 'iot,smart home,sensors,connected devices',
  cartographie: 'map,geography,satellite,gis',
  'photo-numerique': 'photography,camera,digital,pixels',
  general: 'technology,computer,digital,innovation'
} as const;

// Seeds Picsum fixes par thème pour des images cohérentes sans API key
const PICSUM_SEEDS: Record<string, number> = {
  internet: 1051,
  web: 180,
  'reseaux-sociaux': 239,
  geolocalisation: 370,
  'objets-connectes': 430,
  cartographie: 547,
  'photo-numerique': 614,
  technology: 1020,
};

/**
 * Génère une URL Picsum Photos stable pour un thème donné.
 * Utilise un seed numérique pour garantir la même image à chaque chargement.
 */
export const getUnsplashImage = (
  theme: keyof typeof CHAPTER_THEMES | string,
  width: number = 800,
  height: number = 600
): string => {
  const seed = PICSUM_SEEDS[theme as string] ?? Math.abs(
    [...theme].reduce((acc, c) => acc + c.charCodeAt(0), 0)
  ) % 1000 + 1;
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
};

export const searchUnsplashImages = async (
  query: string,
  page: number = 1,
  perPage: number = 10
): Promise<{
  results: UnsplashImage[];
  total: number;
  totalPages: number;
}> => {
  if (!ACCESS_KEY || ACCESS_KEY === 'demo_access_key') {
    throw new Error('Clé API Unsplash non configurée. Définissez VITE_UNSPLASH_ACCESS_KEY dans .env');
  }

  const response = await fetch(
    `${UNSPLASH_API_URL}/search/photos?query=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}&orientation=landscape`,
    { headers: getHeaders() }
  );

  if (!response.ok) {
    throw new Error(`API Unsplash error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return {
    results: data.results || [],
    total: data.total || 0,
    totalPages: data.total_pages || 0
  };
};

export const getRandomUnsplashImage = async (
  query?: string,
  width?: number,
  height?: number
): Promise<UnsplashImage> => {
  if (!ACCESS_KEY || ACCESS_KEY === 'demo_access_key') {
    throw new Error('Clé API Unsplash non configurée');
  }

  let url = `${UNSPLASH_API_URL}/photos/random?orientation=landscape`;
  if (query) url += `&query=${encodeURIComponent(query)}`;
  if (width && height) url += `&w=${width}&h=${height}`;

  const response = await fetch(url, { headers: getHeaders() });

  if (!response.ok) {
    throw new Error(`API Unsplash error: ${response.status}`);
  }

  return response.json();
};

export const getSpecificUnsplashImage = (
  imageId: string,
  width: number = 800,
  height: number = 600
): string => {
  return `https://picsum.photos/seed/${imageId}/${width}/${height}`;
};

export const PREDEFINED_IMAGES = {
  internet: '1581471509002-f4ce31890140',
  web: '1555066931-4365d14beb8f',
  'reseaux-sociaux': '1611224923853-80b023f02d71',
  geolocalisation: '1569025743431-e66b5cecbde6',
  'objets-connectes': '1518709268805-4e9042af2dfd',
  cartographie: '1559739743-4e0ad89c2e89',
  'photo-numerique': '1502920917128-1aa500764cbd',
} as const;

export const getChapterCoverImage = (
  chapter: keyof typeof PREDEFINED_IMAGES,
  width: number = 1200,
  height: number = 400
): string => {
  const imageId = PREDEFINED_IMAGES[chapter];
  if (imageId) {
    return getSpecificUnsplashImage(imageId, width, height);
  }
  return getUnsplashImage(chapter, width, height);
};

export const getThumbnailImage = (theme: string): string => getUnsplashImage(theme, 300, 200);
export const getBackgroundImage = (theme: string): string => getUnsplashImage(theme, 1920, 1080);
