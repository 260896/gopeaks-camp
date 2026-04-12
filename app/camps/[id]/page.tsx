import type { Metadata } from 'next';
import CampDetail from '../../../src/app/pages/camp/CampDetail';
import { fetchWPCampBySlug, fetchRankMathHead } from '../../../src/app/lib/wordpress';

// Helper: parse meta content từ HTML string của Rank Math
function getMetaContent(head: string, name: string): string {
    if (name === 'title') {
        const titleMatch = head.match(/<title>(.*?)<\/title>/i);
        if (titleMatch) return titleMatch[1];
    }
    const match =
        head.match(new RegExp(`<meta[^>]*(?:name|property)=["']${name}["'][^>]*content=["']([^"']*)["']`, 'i')) ||
        head.match(new RegExp(`<meta[^>]*content=["']([^"']*)["'][^>]*(?:name|property)=["']${name}["']`, 'i'));
    return match?.[1] ?? '';
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;
    const camp = await fetchWPCampBySlug(id);
    if (!camp) return { title: 'Camp | Gopeaks' };

    // Lấy Rank Math head từ API bằng link thực tế từ WordPress
    const head = await fetchRankMathHead(camp.link) || '';

    return {
        title: getMetaContent(head, 'title') || camp.title.rendered,
        description: getMetaContent(head, 'description') || '',
        openGraph: {
            title: getMetaContent(head, 'og:title') || camp.title.rendered,
            description: getMetaContent(head, 'og:description') || '',
            images: getMetaContent(head, 'og:image') ? [{ url: getMetaContent(head, 'og:image') }] : [],
        },
    };
}

export default function CampDetailPage() {
  return <CampDetail />;
}
