'use client';

import { useEffect, useState } from 'react';
import { Link } from '../../lib/nextNavigation';
import { ArrowRight, Quote } from 'lucide-react';

import { CampNavigation } from '../../components/CampNavigation';
import { CampFooter } from '../../components/CampFooter';
import { ChatBubble } from '../../components/ChatBubble';
import {
  BRAND,
  DataPill,
  PageContainer,
  PageHero,
  Reveal,
  SectionHeading,
  VisualReveal,
} from '../../components/camp/CampSiteUI';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { CAMP_IMAGES } from '../../data/campData';
import { usePageSEO } from '../../hooks/usePageSEO';
import { fetchWPStories, mapWPPostToStory } from '../../lib/wordpress';

export default function Stories() {
  const [stories, setStories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStories() {
      try {
        const wpData = await fetchWPStories();
        if (wpData && wpData.length > 0) {
          const mapped = wpData.map(mapWPPostToStory);
          setStories(mapped);
        }
      } catch (err) {
        console.error('Failed to load stories from WordPress:', err);
      } finally {
        setLoading(false);
      }
    }
    loadStories();
  }, []);

  usePageSEO(
    'Câu chuyện từ camp | Athlete stories và ký ức race-cation Gopeaks',
    'Đọc những câu chuyện thật từ các athlete đã tham gia training camp và race-cation cùng Gopeaks: Bàu Trắng, Phú Quốc và Đà Nẵng.',
  );

  const featuredStory = stories[0];

  if (loading && stories.length === 0) {
    return (
      <div className="min-h-screen overflow-x-hidden bg-[#f4f7ff] text-slate-950">
        <CampNavigation />
        <PageHero
          eyebrow="Đang tải dữ liệu..."
          title={
            <>
              <div className="h-12 w-[60%] rounded-lg bg-white/20 animate-pulse mt-2" />
              <div className="h-6 w-[80%] rounded bg-white/20 animate-pulse mt-6" />
            </>
          }
          description=""
          image=""
          chips={['Loading', '...', '']}
          metrics={[
            { label: 'Chuyến đi đã qua', value: '...' },
            { label: 'Điểm đến', value: '...' },
            { label: 'Athlete chia sẻ', value: '...' },
            { label: 'Ảnh', value: '...' },
          ]}
          compact
        />
      </div>
    );
  }
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f7ff] text-slate-950">
      <CampNavigation />

      <PageHero
        eyebrow="Câu chuyện"
        title={<>Những chuyến đi đã diễn ra.</>}
        description="Ảnh và câu chuyện thật từ những chuyến đi đã qua."
        image={featuredStory?.image || CAMP_IMAGES.memoryOne}
        chips={['Câu chuyện athlete', 'Ký ức race week', 'Ký ức chuyến đi']}
        metrics={[
          { label: 'Chuyến đi đã qua', value: String(stories.length) },
          { label: 'Điểm đến', value: '3+' },
          { label: 'Athlete chia sẻ', value: 'Thật' },
          { label: 'Ảnh', value: 'Từ camp thực tế' },
        ]}
        compact
      />

      <section className="bg-white py-16 text-slate-950">
        <PageContainer>
          {featuredStory && (
            <>
              <SectionHeading
                eyebrow="Nổi bật"
                title="Một chuyến đi để bắt đầu."
              />

              <VisualReveal>
                <Link
                  to={`/stories/${featuredStory.id}`}
                  className="group grid overflow-hidden rounded-[34px] border border-slate-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.06)] lg:grid-cols-[1.08fr_0.92fr]"
                >
                  <div className="relative min-h-[360px] overflow-hidden">
                    <ImageWithFallback
                      src={featuredStory.image}
                      alt={featuredStory.title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,10,18,0.08),rgba(5,10,18,0.42)_100%)]" />
                    <div className="absolute left-5 top-5">
                      <DataPill>{featuredStory.destination}</DataPill>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between p-6 md:p-8">
                    <div>
                      <h2 className="max-w-[16ch] text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.04] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                        {featuredStory.title}
                      </h2>
                      <p className="mt-4 text-[15px] leading-7 text-slate-600">{featuredStory.excerpt}</p>

                      <div className="mt-6 border-t border-slate-100 pt-5">
                        <Quote className="h-5 w-5" style={{ color: BRAND }} />
                        <p className="mt-3 text-sm leading-7 text-slate-600">"{featuredStory.testimonial.text}"</p>
                        <div className="mt-4 text-sm font-semibold text-slate-950">{featuredStory.testimonial.name}</div>
                      </div>
                    </div>

                    <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3" style={{ color: BRAND }}>
                      Đọc câu chuyện
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>
              </VisualReveal>
            </>
          )}

          <div className="mt-12">
            <SectionHeading
              eyebrow="Tất cả"
              title="Câu chuyện từ các chuyến đi."
            />

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {stories.map((story, index) => (
                <VisualReveal key={story.id} delay={index * 60}>
                  <Link
                    to={`/stories/${story.id}`}
                    className="group overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.1)]"
                  >
                    <div className="relative aspect-[1.08/1] overflow-hidden">
                      <ImageWithFallback
                        src={story.image}
                        alt={story.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,10,18,0.08),rgba(5,10,18,0.44)_100%)]" />
                      <div className="absolute left-4 top-4">
                        <DataPill>{story.destination}</DataPill>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex flex-wrap gap-2">
                        {(story.tags || []).slice(0, 2).map((tag: string) => (
                          <span key={tag} className="rounded-full bg-[#eef2ff] px-3 py-2 text-xs font-semibold text-[#2C4ACE]">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="mt-5 text-[28px] leading-[1.04] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                        {story.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-slate-600">{story.excerpt}</p>
                      <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3" style={{ color: BRAND }}>
                        Mở câu chuyện
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  </Link>
                </VisualReveal>
              ))}
            </div>
          </div>

          <Reveal className="mt-12">
            <div className="border-t border-slate-200 pt-10 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">Tạo câu chuyện của riêng bạn</p>
              <h3 className="mt-4 text-[clamp(1.8rem,4vw,3rem)] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                Bắt đầu từ một camp đang mở rồi để phần ký ức tự đến sau.
              </h3>
              <Link
                to="/camps"
                className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: 'linear-gradient(135deg, #2C4ACE, #162E97)',
                  boxShadow: '0 16px 34px rgba(44,74,206,0.24)',
                }}
              >
                Xem camp sắp mở
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </PageContainer>
      </section>

      <CampFooter />
      <ChatBubble />
    </div>
  );
}
