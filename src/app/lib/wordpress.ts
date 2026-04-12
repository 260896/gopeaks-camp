import { CAMP_IMAGES } from '../data/campData';

export const WP_URL = 'https://sub.gopeaks.coach/wp-json/wp/v2';

export interface WPCamp {
  id: number;
  slug: string;
  link: string;
  title: { rendered: string };
  content: { rendered: string };
  featured_media: number;
  acf: {
    banner?: string | { url?: string; source_url?: string }; 
    image_banner?: string;
    location?: string;
    coach?: Array<string | { post_title?: string; title?: { rendered?: string }; name?: string }>;
    camp_experience?: Array<Record<string, unknown>>;
    service_camp?: Array<Record<string, unknown>>;
    participation_fee?: Array<{
      name?: string;
      title?: string;
      price?: string;
      note?: string;
      summary?: string;
      featured?: boolean;
    }>;
    go_camp?: Array<{
      day?: string | number;
      title?: string;
      activities?: string | Array<string | { text?: string }>;
    }>;
    timeline_camp?: Array<{
      id?: string;
      label?: string;
      date?: string;
      summary?: string;
      items?: Array<{
        time?: string;
        title?: string;
        details?: string | string[];
      }>;
    }>;
    competition_camp?: string;
    'time-camp'?: string;
    duration?: string;
    price?: string;
    max_people?: string | number;
    number_slot_people?: string | number;
    accommodation_camp?: string;
  };
  _embedded?: {
    'wp:featuredmedia'?: Array<{ 
      source_url: string;
      alt_text?: string;
    }>;
  };
}

const CACHE_EXPIRATION_MS = 5 * 60 * 1000; // 5 minutes

async function fetchWithCache<T>(url: string): Promise<T> {
  if (typeof window !== 'undefined') {
    try {
      const cached = sessionStorage.getItem(url);
      if (cached) {
        const { data, timestamp } = JSON.parse(cached);
        if (Date.now() - timestamp < CACHE_EXPIRATION_MS) {
          return data;
        }
      }
    } catch {
      // Ignore sessionStorage parsing or access issues
    }
  }

  const res = await fetch(url);
  
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}`);
  }
  
  const data = await res.json();
  
  if (typeof window !== 'undefined') {
    try {
      sessionStorage.setItem(url, JSON.stringify({ data, timestamp: Date.now() }));
    } catch {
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
    coaches = acf.coach.map((c: string | { post_title?: string; title?: { rendered?: string }; name?: string }) => {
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
          : (Array.isArray(i.activities) ? (i.activities as unknown[]).map(a => typeof a === 'object' && a !== null ? ((a as { text?: string }).text || Object.values(a)[0]) : a) : [])
      }))
    : [];

  const programDays = Array.isArray(acf.timeline_camp)
    ? acf.timeline_camp.map(day => ({
        id: day.id || `day-${Math.random().toString(36).slice(2, 9)}`,
        label: day.label || '',
        date: day.date || '',
        summary: day.summary || '',
        items: Array.isArray(day.items) 
          ? day.items.map((it: { time?: string; title?: string; details?: string | string[] }) => ({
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
    destinationName: acf.location || 'Đang cập nhật',
    title: acf.competition_camp || wpCamp.title.rendered || 'Đang cập nhật',
    subtitle: wpCamp.title.rendered || 'Đang cập nhật',
    seoTitle: `${acf.competition_camp || wpCamp.title.rendered || 'Camp Gopeaks'} | Gopeaks`,
    seoDescription: '', 
    date: acf['time-camp'] || 'Đang cập nhật',
    duration: acf.duration || 'Đang cập nhật',
    disciplines: ['Triathlon'], 
    level: 'Mọi cấp độ',
    priceFrom: acf.price || 'Đang cập nhật',
    seatsTotal: Number(acf.max_people) || 0,
    seatsLeft: Number(acf.number_slot_people) || 0,
    image: finalImageUrl,
    image_banner: finalImageUrl,
    gallery: [finalImageUrl],
    coaches: coaches.length ? coaches : ['Huấn luyện viên Gopeaks'],
    highlights: highlights.length ? highlights : ['Đang cập nhật'],
    overview: (wpCamp.content?.rendered || '').replace(/<[^>]*>?/gm, '').substring(0, 200) || 'Đang cập nhật',
    itinerary: itinerary,
    included: included.length ? included : ['Đang cập nhật'],
    notIncluded: [],
    packages: [],
    pricingOptions: pricingOptions,
    programDays: programDays,
    logistics: [],
    stay: acf.accommodation_camp || 'Đang cập nhật',
    routeBrief: 'Đang cập nhật'
  };
}

export interface WPPost {
  id: number;
  slug: string;
  link: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  featured_media: number;
  categories: number[];
  tags: number[];
  acf?: Record<string, unknown>;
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
 * Fetches a single post by its slug (generic)
 */
export async function fetchWPPostBySlug(slug: string): Promise<WPPost | null> {
  const url = `${WP_URL}/posts?slug=${slug}&_embed`;
  try {
    const posts = await fetchWithCache(url);
    return posts.length > 0 ? posts[0] : null;
  } catch (err) {
    console.error(`Failed to fetch post with slug ${slug} from WordPress:`, err);
    return null;
  }
}

// Alias for backward compatibility
export const fetchWPStoryBySlug = fetchWPPostBySlug;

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

/**
 * Fetches RankMath SEO Head for a given WordPress URL
 */
export async function fetchRankMathHead(url: string): Promise<string | null> {
  const reqUrl = `https://sub.gopeaks.coach/wp-json/rankmath/v1/getHead?url=${encodeURIComponent(url)}`;
  try {
    const res = await fetchWithCache(reqUrl);
    if (res && res.success && res.head) {
      return res.head;
    }
    return null;
  } catch (err) {
    console.error('Failed to fetch RankMath SEO head for:', url, err);
    return null;
  }
}
