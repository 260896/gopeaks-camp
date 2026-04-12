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
    banner?: string | number | { url?: string; source_url?: string }; 
    image_banner?: string;
    location?: string;
    coach?: string | Array<string | { post_title?: string; title?: { rendered?: string }; name?: string }>;
    camp_experience?: Array<{
      title_camp_experience?: string;
      content_camp_experience?: string;
      highlight?: string;
      text?: string;
    }>;
    service_camp?: Array<{
      item?: string;
      text?: string;
      service_name?: string;
    }>;
    participation_fee?: Array<{
      name?: string;
      title?: string;
      package_name?: string;
      room_type?: string;
      price?: string;
      price_package?: string;
      note?: string;
      short_desc?: string;
      summary?: string;
      long_desc?: string;
      featured?: boolean;
      is_featured?: boolean;
      badge?: string;
    }>;
    go_camp?: Array<{
      day?: string | number;
      title?: string;
      activities?: string | Array<string | { text?: string }>;
      location_camp?: string;
      address?: string;
    }>;
    timeline_camp?: Array<{
      id?: string;
      label?: string;
      day_title?: string;
      day_heading?: string;
      date?: string;
      date_timeline?: string;
      summary?: string;
      summary_timeline?: string;
      sections?: Array<{
        section_name?: string;
        activities?: Array<{
          time?: string;
          title?: string;
          description?: string;
          type?: string;
        }>;
      }>;
      items?: Array<{
        time?: string;
        time_start_end?: string;
        title?: string;
        title_item?: string;
        details?: string | string[];
        desc_item?: string;
        type?: string;
      }>;
    }>;
    competition_camp?: string;
    'time-camp'?: string;
    duration?: string;
    price?: string;
    max_people?: string | number;
    number_slot_people?: string | number;
    accommodation_camp?: string;
    stay_features?: string | string[];
    training_features?: string | string[];
    workshop_topics?: string | string[];
    safety_features?: string | string[];
  };
  _embedded?: {
    'wp:featuredmedia'?: Array<{ 
      source_url: string;
      alt_text?: string;
    }>;
  };
}

async function fetchNoCache<T>(url: string): Promise<T> {
  // Always bypass cache to get the freshest data from WordPress
  const res = await fetch(url, { cache: 'no-store' });
  
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}`);
  }
  
  return await res.json();
}

export async function fetchWPCamps(): Promise<WPCamp[]> {
  const url = `${WP_URL}/camp?_embed`;
  try {
    return await fetchNoCache(url);
  } catch (err) {
    console.error('Failed to fetch camps from WordPress:', err);
    return [];
  }
}

export async function fetchWPCampBySlug(slug: string): Promise<WPCamp | null> {
  const url = `${WP_URL}/camp?slug=${slug}&_embed`;
  try {
    const data: WPCamp[] = await fetchNoCache(url);
    return data.length > 0 ? data[0] : null;
  } catch (err) {
    console.error(`Failed to fetch camp ${slug}:`, err);
    return null;
  }
}

/**
 * Maps WordPress Camp Data to the local UpcomingCamp type
 */
function formatWPCampDate(timeCamp: any): string {
  if (!timeCamp) return 'Đang cập nhật';
  if (typeof timeCamp === 'string') return timeCamp;
  
  // Unwrap if it's an array/repeater
  if (Array.isArray(timeCamp) && timeCamp.length > 0) {
    timeCamp = timeCamp[0];
  }

  const startStr = timeCamp.time_start || timeCamp.start;
  const endStr = timeCamp.time_end || timeCamp.end;
  
  if (!startStr) {
    // try to get first string value dynamically if format deviates
    const vals = Object.values(timeCamp);
    if (vals.length > 0 && typeof vals[0] === 'string') return vals[0];
    return 'Đang cập nhật';
  }

  const parseDateStr = (dStr: string) => {
      // Ymd (20260329) typical for ACF Date Picker rest api
      if (/^\d{8}$/.test(dStr)) {
          return { day: dStr.substring(6, 8), month: dStr.substring(4, 6), year: dStr.substring(0, 4) };
      }
      // Y-m-d or d/m/Y
      const parts = dStr.split(/[-/.]/);
      if (parts.length === 3) {
          if (parts[0].length === 4) return { year: parts[0], month: parts[1], day: parts[2] };
          return { day: parts[0], month: parts[1], year: parts[2] };
      }
      return null;
  };

  const start = parseDateStr(startStr);
  if (!start) return startStr; 

  const end = endStr ? parseDateStr(endStr) : null;

  if (!end || (start.day === end.day && start.month === end.month && start.year === end.year)) {
      return `${start.day}.${start.month}`;
  }

  if (start.month === end.month) {
      return `${start.day}-${end.day}.${start.month}`;
  }

  return `${start.day}.${start.month}-${end.day}.${end.month}`;
}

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
    ? acf.camp_experience.map(i => i.title_camp_experience || i.highlight || i.text || Object.values(i)[0] as string) 
    : [];

  const included = Array.isArray(acf.service_camp) 
    ? acf.service_camp.map(i => i.service_name || i.item || i.text || Object.values(i)[0] as string) 
    : [];

  const notIncluded = Array.isArray((acf as any).not_included_camp) 
    ? (acf as any).not_included_camp.map((i: any) => i.item || i.text || Object.values(i)[0] as string) 
    : [];

  const logistics = Array.isArray((acf as any).logistics_camp) 
    ? (acf as any).logistics_camp.map((i: any) => i.item || i.text || Object.values(i)[0] as string) 
    : [];

  const pricingOptions = Array.isArray(acf.participation_fee) 
    ? acf.participation_fee.map(i => ({
        name: i.package_name || i.room_type || i.name || 'Gói Camp',
        title: i.package_name || i.title || 'Trọn gói',
        price: i.price_package || i.price || 'Liên hệ',
        note: i.short_desc || i.note || '',
        summary: i.long_desc || i.summary || '',
        featured: !!(i.is_featured || i.featured || i.badge?.toLowerCase().includes('phổ biến'))
      }))
    : [];

  const itinerary = Array.isArray(acf.go_camp)
    ? acf.go_camp.map(i => ({
        day: Number(i.day) || 1,
        title: i.title || i.location_camp || '',
        activities: typeof i.activities === 'string' 
          ? i.activities.split('\n').filter(a => a.trim()) 
          : (Array.isArray(i.activities) ? (i.activities as unknown[]).map(a => typeof a === 'object' && a !== null ? ((a as { text?: string }).text || Object.values(a)[0]) : a) : [])
      }))
    : [];

  const programDays = Array.isArray(acf.timeline_camp)
    ? acf.timeline_camp.map(day => {
        // Handle new timeline structure (sections + activities)
        if (day.sections && Array.isArray(day.sections)) {
          return {
            id: day.id || `day-${Math.random().toString(36).slice(2, 9)}`,
            label: day.day_title || day.label || 'Day',
            subtitle: day.day_heading || '',
            date: day.date || '',
            summary: day.summary || '',
            periods: day.sections.map(sec => ({
              label: sec.section_name || '',
              entries: Array.isArray(sec.activities) 
                ? sec.activities.map(it => ({
                    time: it.time || '',
                    title: it.title || '',
                    description: it.description || '',
                    block: (it.type?.toUpperCase() || 'LOGISTICS') as any
                  }))
                : []
            })),
            items: [] // legacy compatibility
          };
        }
        // Handle legacy/alternate structure (items)
        const items = Array.isArray(day.items) 
            ? day.items.map((it: any) => ({
                time: it.time || it.time_start_end || '',
                title: it.title || it.title_item || '',
                description: typeof it.description === 'string' ? it.description : (typeof it.details === 'string' ? it.details : (Array.isArray(it.details) ? it.details.join('\n') : (it.desc_item || ''))),
                details: typeof it.details === 'string' ? [it.details] : (Array.isArray(it.details) ? it.details : (it.desc_item ? [it.desc_item] : []))
              }))
            : [];

        return {
          id: day.id || `day-${Math.random().toString(36).slice(2, 9)}`,
          label: day.day_title || day.label || '',
          subtitle: day.day_heading || '',
          date: day.date || day.date_timeline || '',
          summary: day.summary || day.summary_timeline || '',
          periods: items.length > 0 ? [{ label: 'Chi tiết', entries: items.map(it => ({ 
            time: it.time, 
            title: it.title, 
            description: it.description, 
            details: it.details,
            block: (it as any).type?.toUpperCase() || 'LOGISTICS' 
          })) }] : [],
          items: items
        }
      })
    : [];

  return {
    id: wpCamp.slug || String(wpCamp.id),
    destination: (acf.location || '').toLowerCase().replace(/\s+/g, '-'),
    destinationName: acf.location || 'Đang cập nhật',
    title: acf.competition_camp || wpCamp.title.rendered || 'Đang cập nhật',
    subtitle: wpCamp.title.rendered || 'Đang cập nhật',
    seoTitle: `${acf.competition_camp || wpCamp.title.rendered || 'Camp Gopeaks'} | Gopeaks`,
    seoDescription: '', 
    link: wpCamp.link, // Pass through the link for RankMath
    date: formatWPCampDate(acf['time-camp']),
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
    overview: (wpCamp.content?.rendered || '').replace(/<[^>]*>?/gm, '').substring(0, 1000) || 'Đang cập nhật',
    itinerary: itinerary,
    included: included.length ? included : ['Đang cập nhật'],
    notIncluded: notIncluded,
    packages: [],
    pricingOptions: pricingOptions,
    programDays: programDays,
    logistics: logistics,
    stay: acf.accommodation_camp || 'Đang cập nhật',
    routeBrief: (acf as any).brief_route || (acf as any).route_brief || 'Đang cập nhật',
    stayFeatures: Array.isArray(acf.stay_features) ? acf.stay_features : (typeof acf.stay_features === 'string' ? [acf.stay_features] : []),
    trainingFeatures: Array.isArray(acf.training_features) ? acf.training_features : (typeof acf.training_features === 'string' ? [acf.training_features] : []),
    workshopTopics: Array.isArray(acf.workshop_topics) ? acf.workshop_topics : (typeof acf.workshop_topics === 'string' ? [acf.workshop_topics] : []),
    safetyFeatures: Array.isArray(acf.safety_features) ? acf.safety_features : (typeof acf.safety_features === 'string' ? [acf.safety_features] : []),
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
    return await fetchNoCache(url);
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
    const posts: WPPost[] = await fetchNoCache(url);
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
    const res: any = await fetchNoCache(reqUrl);
    if (res && res.success && res.head) {
      return res.head;
    }
    return null;
  } catch (err) {
    console.error('Failed to fetch RankMath SEO head for:', url, err);
    return null;
  }
}
