import { CAMP_IMAGES } from '../data/campData';

export const WP_URL = 'https://sub.gopeaks.coach/wp-json/wp/v2';

export interface WPCamp {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  featured_media: number;
  acf: {
    banner: any; 
    image_banner?: string;
    location: string;
// ... (lines 14-46 unchanged) ...
  };
  _embedded?: {
    'wp:featuredmedia'?: Array<{ 
      source_url: string;
      alt_text?: string;
    }>;
  };
}

const CACHE_EXPIRATION_MS = 5 * 60 * 1000; // 5 minutes

async function fetchWithCache(url: string) {
  if (typeof window !== 'undefined') {
    try {
      const cached = sessionStorage.getItem(url);
      if (cached) {
        const { data, timestamp } = JSON.parse(cached);
        if (Date.now() - timestamp < CACHE_EXPIRATION_MS) {
          return data;
        }
      }
    } catch (e) {
      // Ignore sessionStorage parsing or access issues
    }
  }

  const res = await fetch(url, {
    next: { revalidate: 60 }
  });
  
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}`);
  }
  
  const data = await res.json();
  
  if (typeof window !== 'undefined') {
    try {
      sessionStorage.setItem(url, JSON.stringify({ data, timestamp: Date.now() }));
    } catch (e) {
      // Ignore quota exceeded or other storage errors
    }
  }
  
  return data;
}

export async function fetchWPCamps(): Promise<WPCamp[]> {
  const url = `${WP_URL}/camp?_embed`;
  try {
    return await fetchWithCache(url);
  } catch (err) {
    console.error('Failed to fetch camps from WordPress:', err);
    return [];
  }
}

export async function fetchWPCampBySlug(slug: string): Promise<WPCamp | null> {
  const url = `${WP_URL}/camp?slug=${slug}&_embed`;
  try {
    const data = await fetchWithCache(url);
    return data.length > 0 ? data[0] : null;
  } catch (err) {
    console.error(`Failed to fetch camp ${slug}:`, err);
    return null;
  }
}

/**
 * Maps WordPress Camp Data to the local UpcomingCamp type
 */
export function mapWPCampToUpcomingCamp(wpCamp: WPCamp) {
  const acf = wpCamp.acf || {};
  
  // Handle banner image (Try image_banner first, then banner ACF, then featured media)
  let imageUrl = '';
  
  if (acf.image_banner && typeof acf.image_banner === 'string') {
    imageUrl = acf.image_banner;
  } 
  
  if (!imageUrl && acf.banner) {
    if (typeof acf.banner === 'string') {
      imageUrl = acf.banner;
    } else if (typeof acf.banner === 'object') {
      imageUrl = acf.banner.url || acf.banner.source_url || '';
    }
  }
  
  if (!imageUrl && wpCamp._embedded?.['wp:featuredmedia']?.[0]) {
    imageUrl = wpCamp._embedded['wp:featuredmedia'][0].source_url;
  }

  // Final fallback to avoid empty src string error
  const finalImageUrl = imageUrl || CAMP_IMAGES.coastalRoad;

  // Handle coaches
  let coaches: string[] = [];
  if (Array.isArray(acf.coach)) {
    coaches = acf.coach.map((c: any) => {
      if (typeof c === 'string') return c;
      return c.post_title || c.title?.rendered || c.name || '';
    });
  }

  // Mapping logic for repeaters with sub-field name detection
  const highlights = Array.isArray(acf.camp_experience) 
    ? acf.camp_experience.map(i => i.highlight || i.text || Object.values(i)[0] as string) 
    : [];

  const included = Array.isArray(acf.service_camp) 
    ? acf.service_camp.map(i => i.item || i.text || Object.values(i)[0] as string) 
    : [];

  const pricingOptions = Array.isArray(acf.participation_fee) 
    ? acf.participation_fee.map(i => ({
        name: i.name || '',
        title: i.title || '',
        price: i.price || '',
        note: i.note || '',
        summary: i.summary || '',
        featured: !!i.featured
      }))
    : [];

  const itinerary = Array.isArray(acf.go_camp)
    ? acf.go_camp.map(i => ({
        day: Number(i.day) || 1,
        title: i.title || '',
        activities: typeof i.activities === 'string' 
          ? i.activities.split('\n').filter(a => a.trim()) 
          : (Array.isArray(i.activities) ? (i.activities as any[]).map(a => typeof a === 'object' ? (a.text || Object.values(a)[0]) : a) : [])
      }))
    : [];

  const programDays = Array.isArray(acf.timeline_camp)
    ? acf.timeline_camp.map(day => ({
        id: day.id || `day-${Math.random().toString(36).substr(2, 9)}`,
        label: day.label || '',
        date: day.date || '',
        summary: day.summary || '',
        items: Array.isArray(day.items) 
          ? day.items.map((it: any) => ({
              time: it.time || '',
              title: it.title || '',
              details: typeof it.details === 'string' ? [it.details] : (Array.isArray(it.details) ? it.details : [])
            }))
          : []
      }))
    : [];

  return {
    id: wpCamp.slug || String(wpCamp.id),
    destination: (acf.location || '').toLowerCase().replace(/\s+/g, '-'),
    destinationName: acf.location || 'Điểm đến Gopeaks',
    title: acf.competition_camp || wpCamp.title.rendered,
    subtitle: wpCamp.title.rendered || '',
    seoTitle: `${acf.competition_camp || wpCamp.title.rendered} | Gopeaks`,
    seoDescription: '', 
    date: acf['time-camp'] || '',
    duration: acf.duration || '',
    disciplines: ['Triathlon'], 
    level: 'Mọi cấp độ',
    priceFrom: acf.price || '',
    seatsTotal: Number(acf.max_people) || 0,
    seatsLeft: Number(acf.number_slot_people) || 0,
    image: finalImageUrl,
    image_banner: finalImageUrl,
    gallery: [finalImageUrl],
    coaches: coaches.length ? coaches : ['Huấn luyện viên Gopeaks'],
    highlights: highlights,
    overview: (wpCamp.content?.rendered || '').replace(/<[^>]*>?/gm, '').substring(0, 200),
    itinerary: itinerary,
    included: included,
    notIncluded: [],
    packages: [],
    pricingOptions: pricingOptions,
    programDays: programDays,
    logistics: [],
    stay: acf.accommodation_camp || '',
    routeBrief: ''
  };
}

export interface WPPost {
  id: number;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  featured_media: number;
  categories: number[];
  tags: number[];
  acf: any;
  rank_math_description?: string;
  head?: string;
  seoHead?: string;
  _embedded?: {
    'wp:featuredmedia'?: Array<{ 
      source_url: string;
      alt_text?: string;
    }>;
    'wp:term'?: Array<Array<{
      name: string;
      slug: string;
    }>>;
  };
}

export async function fetchWPStories(): Promise<WPPost[]> {
  // Category 14 is 'Stories'
  const url = `${WP_URL}/posts?categories=14&_embed&per_page=100`;
  try {
    return await fetchWithCache(url);
  } catch (err) {
    console.error('Failed to fetch stories from WordPress:', err);
    return [];
  }
}

/**
 * Fetches a single story by its slug
 */
export async function fetchWPStoryBySlug(slug: string): Promise<WPPost | null> {
  const url = `${WP_URL}/posts?slug=${slug}&_embed`;
  try {
    const posts = await fetchWithCache(url);
    return posts.length > 0 ? posts[0] : null;
  } catch (err) {
    console.error(`Failed to fetch story with slug ${slug} from WordPress:`, err);
    return null;
  }
}

/**
 * Maps WordPress Post Data to a format compatible with the Stories page
 */
export function mapWPPostToStory(post: WPPost) {
  let imageUrl = CAMP_IMAGES.memoryOne;
  if (post._embedded?.['wp:featuredmedia']?.[0]) {
    imageUrl = post._embedded['wp:featuredmedia'][0].source_url;
  }

  // Extract tags and categories for labels
  const allTerms = post._embedded?.['wp:term']?.flat() || [];
  const labels = allTerms
    .filter(t => t.slug !== 'stories' && t.slug !== 'uncategorized')
    .map(t => t.name);

  const destination = post._embedded?.['wp:term']?.[0]?.find(c => c.slug !== 'stories' && c.slug !== 'uncategorized')?.name || 'Gopeaks Story';

  return {
    id: post.slug,
    title: post.title.rendered,
    excerpt: post.excerpt.rendered.replace(/<[^>]*>?/gm, '').substring(0, 160) + '...',
    image: imageUrl,
    gallery: [imageUrl],
    destination: destination,
    tags: labels.length ? labels : ['Race-cation', 'Training'],
    testimonial: {
      name: 'Athlete Gopeaks',
      text: 'Một trải nghiệm tuyệt vời cùng cộng đồng.',
      avatar: CAMP_IMAGES.coachOne
    }
  };
}
