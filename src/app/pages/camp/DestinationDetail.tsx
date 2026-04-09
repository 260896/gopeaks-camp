'use client';

import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from '../../lib/nextNavigation';
import { ChevronLeft } from 'lucide-react';

import { CampNavigation } from '../../components/CampNavigation';
import { CampFooter } from '../../components/CampFooter';
import { ChatBubble } from '../../components/ChatBubble';
import {
  DestinationCampOffering,
  DestinationFinalCta,
  DestinationHeroCinematic,
  DestinationImageLightbox,
  DestinationImmersiveMedia,
  DestinationOverviewSpotlight,
  DestinationRouteStaySection,
  DestinationSampleSchedule,
  DestinationShowcaseGallery,
  DestinationTrainingExperience,
} from '../../components/camp/DestinationEditorialSections';
import { PageContainer } from '../../components/camp/CampSiteUI';
import { DESTINATION_DETAIL_CONTENT } from '../../data/destinationDetailContent';
import { UPCOMING_CAMPS, UpcomingCamp } from '../../data/campData';
import { usePageSEO } from '../../hooks/usePageSEO';
import { fetchWPCamps, mapWPCampToUpcomingCamp } from '../../lib/wordpress';


type LightboxItem = {
  image: string;
  title: string;
  caption: string;
};

export default function DestinationDetail() {
  const { id } = useParams<{ id: string }>();
  const content = id && id in DESTINATION_DETAIL_CONTENT ? DESTINATION_DETAIL_CONTENT[id as keyof typeof DESTINATION_DETAIL_CONTENT] : null;
  const [camps, setCamps] = useState<UpcomingCamp[]>([]);
  const [loadingCamps, setLoadingCamps] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const wpCamps = await fetchWPCamps();
        const mapped = wpCamps.map(mapWPCampToUpcomingCamp);
        setCamps(mapped.filter((camp) => camp.destination === id));
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingCamps(false);
      }
    }
    load();
  }, [id]);

  const featuredCamp = camps[0] ?? null;

  usePageSEO(
    content?.directory.seoTitle ?? 'Điểm đến | Gopeaks',
    content?.directory.seoDescription ?? 'Khám phá các điểm đến training camp và race-cation của Gopeaks.',
  );

  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  const openLightbox = useMemo(
    () => (image: string, title: string, caption: string) => setLightboxItem({ image, title, caption }),
    [],
  );

  if (!content) {
    return (
      <div className="min-h-screen bg-[#f4f7ff] text-slate-950">
        <CampNavigation />
        <div className="px-6 pt-32 text-center">
          <h1 className="text-3xl font-semibold">Không tìm thấy điểm đến</h1>
          <p className="mt-4 text-slate-500">Bạn có thể quay lại danh sách điểm đến để tiếp tục khám phá.</p>
          <div className="mt-8 flex justify-center">
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 rounded-full bg-[#2C4ACE] px-6 py-3.5 text-sm font-semibold text-white"
            >
              Quay lại điểm đến
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f7faff] text-slate-950">
      <CampNavigation />

      <DestinationHeroCinematic
        destination={content.directory}
        content={content}
        primaryTo={featuredCamp ? `/camps/${featuredCamp.id}` : '/apply'}
      />

      <div className="bg-white py-5">
        <PageContainer>
          <Link to="/destinations" className="inline-flex items-center gap-1.5 text-[13px] text-slate-500 transition-colors hover:text-[#2C4ACE]">
            <ChevronLeft className="h-4 w-4" />
            Tất cả điểm đến
          </Link>
        </PageContainer>
      </div>

      <DestinationOverviewSpotlight content={content} onOpen={openLightbox} />
      <DestinationImmersiveMedia media={content.immersiveMedia} />
      <DestinationShowcaseGallery gallery={content.showcaseGallery} onOpen={openLightbox} />
      <DestinationSampleSchedule schedule={content.sampleSchedule} />
      <DestinationTrainingExperience experience={content.trainingExperience} />
      <DestinationRouteStaySection
        content={content.routeStay}
        travelFlow={content.travelFlow}
        localRhythm={content.directory.localRhythm}
      />
      <DestinationCampOffering content={content.campOffering} camps={camps} />
      <DestinationFinalCta content={content.finalCta} />

      <CampFooter />
      <ChatBubble />
      <DestinationImageLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
