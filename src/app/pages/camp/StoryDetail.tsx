'use client';

import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from '../../lib/nextNavigation';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';

import { CampNavigation } from '../../components/CampNavigation';
import { CampFooter } from '../../components/CampFooter';
import { ChatBubble } from '../../components/ChatBubble';
import {
  BRAND,
  DataPill,
  PageContainer,
  PrimaryLinkButton,
  Reveal,
  SectionHeading,
  VisualReveal,
} from '../../components/camp/CampSiteUI';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { usePageSEO } from '../../hooks/usePageSEO';
import { useRankMathSEO } from '../../hooks/useRankMathSEO';
import { CAMP_IMAGES } from '../../data/campData';
import { fetchWPStoryBySlug, mapWPPostToStory, WPPost } from '../../lib/wordpress';

export default function StoryDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<WPPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    async function loadStory() {
      if (!id) return;
      try {
        const data = await fetchWPStoryBySlug(id);
        setPost(data);
      } catch (err) {
        console.error('Failed to load story detail:', err);
      } finally {
        setLoading(false);
      }
    }
    loadStory();
  }, [id]);

  const story = post ? mapWPPostToStory(post) : null;
  const acf = post?.acf || {};

  // Giữ lại custom SEO cho title/description fallback nếu RankMath chậm
  usePageSEO(
    story ? `${story.title} | Câu chuyện từ training camp Gopeaks` : 'Story | Gopeaks',
    acf.intro || story?.excerpt || 'Đọc câu chuyện thật từ các athlete đã tham gia training camp cùng Gopeaks.',
  );

  // Fetch và inject RankMath SEO Tags từ WordPress API bằng link thực tế
  useRankMathSEO(post?.link || null);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f4f7ff] text-slate-950">
        <CampNavigation />
        <article className="bg-[#f4f7ff]">
          <div className="relative pt-32 pb-40 lg:pt-40 lg:pb-48 bg-slate-950">
            <div className="relative z-10 mx-auto max-w-[1060px] px-6 md:px-8">
              <div className="flex flex-wrap items-center gap-3">
                <div className="h-6 w-20 rounded-full bg-white/20 animate-pulse" />
                <div className="h-6 w-24 rounded-full bg-white/20 animate-pulse" />
              </div>
              <div className="mt-6 h-14 w-[70%] rounded-lg bg-white/20 animate-pulse" />
              <div className="mt-4 h-14 w-[50%] rounded-lg bg-white/20 animate-pulse" />
              <div className="mt-5 h-6 w-[60%] rounded bg-white/20 animate-pulse" />
              <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <div className="h-24 rounded-[24px] bg-white/10 animate-pulse" />
                <div className="h-24 rounded-[24px] bg-white/10 animate-pulse" />
                <div className="h-24 rounded-[24px] bg-white/10 animate-pulse" />
                <div className="h-24 rounded-[24px] bg-white/10 animate-pulse" />
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  }

  if (!story || !post) {
    return (
      <div className="min-h-screen bg-[#f4f7ff] text-slate-950">
        <CampNavigation />
        <div className="px-6 pt-32 text-center">
          <h1 className="text-3xl font-semibold">Không tìm thấy câu chuyện</h1>
          <p className="mt-4 text-slate-500">Bạn có thể quay lại trang câu chuyện để chọn bài viết khác.</p>
          <div className="mt-8 flex justify-center">
            <PrimaryLinkButton to="/stories">Quay lại stories</PrimaryLinkButton>
          </div>
        </div>
      </div>
    );
  }

  // Related stories can be fetched or left empty for now
  const relatedStories: any[] = [];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f7ff] text-slate-950">
      <CampNavigation />

      <section className="relative overflow-hidden bg-[#050b14] pt-28 text-white">
        <div className="absolute inset-0">
          <ImageWithFallback src={acf.banner || story.image} alt={story.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,10,18,0.22)_0%,rgba(5,10,18,0.44)_36%,rgba(5,10,18,0.92)_100%)]" />
        </div>

        <PageContainer className="relative z-10 pb-20">
          <button
            type="button"
            onClick={() => navigate('/stories')}
            className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/[0.08] px-4 py-2 text-sm font-medium text-white/76 backdrop-blur-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại stories
          </button>

          <div className="mt-10 max-w-4xl">
            <div className="flex flex-wrap gap-2">
              {story.tags.map((tag: string) => (
                <DataPill key={tag} light>
                  {tag}
                </DataPill>
              ))}
            </div>

            <h1 className="mt-6 max-w-[12ch] text-[clamp(2.8rem,6vw,5.8rem)] leading-[0.96] tracking-tight text-white" style={{ fontWeight: 700 }}>
              {story.title}
            </h1>
            <p className="mt-5 max-w-2xl text-[16px] leading-7 text-white/64">
              {post.rank_math_description || acf.intro || story.excerpt}
            </p>

            {acf.stats && Array.isArray(acf.stats) && (
              <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {acf.stats.map((stat: any, idx: number) => (
                  <div key={idx} className="rounded-[24px] border border-white/8 bg-white/[0.04] p-5">
                    <div className="text-[32px] leading-none tracking-tight text-white" style={{ fontWeight: 700 }}>
                      {stat.value}
                      {stat.unit ? <span className="ml-1 text-base text-white/44">{stat.unit}</span> : null}
                    </div>
                    <div className="mt-3 text-sm text-white/48">{stat.label}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {acf.basecamp && (
                <div className="rounded-[24px] border border-white/8 bg-white/[0.04] p-5">
                  <div className="text-[24px] leading-tight text-white font-bold">{acf.basecamp}</div>
                  <div className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-white/40">Basecamp</div>
                </div>
              )}
              {acf.buoc_chinh && (
                <div className="rounded-[24px] border border-white/8 bg-white/[0.04] p-5">
                  <div className="text-[24px] leading-tight text-white font-bold">{acf.buoc_chinh}</div>
                  <div className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-white/40">Bước chính</div>
                </div>
              )}
              {acf.race && (
                <div className="rounded-[24px] border border-white/8 bg-white/[0.04] p-5">
                  <div className="text-[24px] leading-tight text-white font-bold">{acf.race}</div>
                  <div className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-white/40">Race</div>
                </div>
              )}
              {acf.logistics && (
                <div className="rounded-[24px] border border-white/8 bg-white/[0.04] p-5">
                  <div className="text-[24px] leading-tight text-white font-bold">{acf.logistics}</div>
                  <div className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-white/40">Logistics</div>
                </div>
              )}

              {/* Phai ve tinh huống khác hoặc fallback */}
              {!acf.basecamp && !acf.buoc_chinh && !acf.race && !acf.logistics && !acf.stats && (
                <div className="rounded-[24px] border border-white/8 bg-white/[0.04] p-5">
                  <div className="text-[32px] leading-none tracking-tight text-white" style={{ fontWeight: 700 }}>
                    {story.destination}
                  </div>
                  <div className="mt-3 text-sm text-white/48">Điểm đến</div>
                </div>
              )}
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="bg-white py-16 text-slate-950">
        <PageContainer>
          <article className="mx-auto max-w-4xl">
            <div
              className="prose prose-lg max-w-none text-slate-700 
                prose-headings:text-slate-950 prose-headings:font-bold 
                prose-p:leading-8 prose-p:mb-6
                prose-img:rounded-[32px] prose-img:my-10
                prose-blockquote:border-l-2 prose-blockquote:border-[#04EDF7] prose-blockquote:pl-8 prose-blockquote:italic
                "
              dangerouslySetInnerHTML={{ __html: post.content.rendered }}
            />
          </article>
        </PageContainer>
      </section>

      {acf.food_moments && Array.isArray(acf.food_moments) && (
        <section className="bg-[#f2f5fa] py-16 text-slate-950">
          <PageContainer>
            <div className="mx-auto max-w-4xl">
              <SectionHeading
                eyebrow="Khoảnh khắc bên lề"
                title="Những chi tiết làm chuyến đi đáng nhớ hơn."
                description="Ăn, nghỉ và những nhịp chậm giữa các buổi tập."
              />
              <div className="grid gap-8 md:grid-cols-3">
                {acf.food_moments.map((item: any, index: number) => (
                  <VisualReveal key={index} delay={index * 70}>
                    <div className="group rounded-[20px] border border-slate-200/60 bg-white p-6 transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">{item.icon || '🍽️'}</div>
                      <h3 className="mt-4 text-[24px] font-bold leading-[1.08] tracking-tight text-slate-950">
                        {item.label}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{item.desc}</p>
                    </div>
                  </VisualReveal>
                ))}
              </div>
            </div>
          </PageContainer>
        </section>
      )}

      {acf.testimonials && Array.isArray(acf.testimonials) && (
        <section className="bg-white py-16 text-slate-950">
          <PageContainer>
            <div className="mx-auto max-w-4xl">
              <SectionHeading
                eyebrow="Athlete reflections"
                title="Cảm nhận từ người đã đi."
                description="Ngắn, thật và đúng bối cảnh."
              />
              <div className="grid gap-5 md:grid-cols-2">
                {acf.testimonials.map((testimonial: any, index: number) => (
                  <VisualReveal key={index} delay={index * 70}>
                    <div className="group rounded-[20px] border border-slate-200/60 bg-[#f8faff] p-6 transition-all duration-400 hover:-translate-y-1 hover:bg-white hover:shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
                      <Quote className="h-5 w-5" style={{ color: BRAND }} />
                      <p className="mt-4 text-sm leading-8 text-slate-600 italic">"{testimonial.text}"</p>
                      <div className="mt-5 text-sm font-semibold text-slate-950">{testimonial.name}</div>
                      <div className="mt-1 text-sm text-slate-500">{testimonial.role}</div>
                    </div>
                  </VisualReveal>
                ))}
              </div>
            </div>
          </PageContainer>
        </section>
      )}

      {relatedStories.length ? (
        <section className="bg-[#eef4ff] py-16 text-slate-950">
          <PageContainer>
            <SectionHeading
              eyebrow="Bài liên quan"
              title="Xem thêm câu chuyện khác."
              action={{ label: 'Xem tất cả stories', to: '/stories' }}
            />

            <div className="grid gap-5 md:grid-cols-2">
              {relatedStories.map((item, index) => (
                <VisualReveal key={item.id} delay={index * 70}>
                  <Link
                    to={`/stories/${item.id}`}
                    className="group overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-[0_18px_46px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.1)]"
                  >
                    <div className="relative aspect-[1.15/1] overflow-hidden">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,10,18,0.08),rgba(5,10,18,0.56)_100%)]" />
                      <div className="absolute left-5 top-5">
                        <DataPill light>{item.destination}</DataPill>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-[30px] leading-[1.04] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                        {item.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-slate-600">{item.excerpt}</p>
                      <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#2C4ACE] transition-all duration-300 group-hover:gap-3">
                        Đọc tiếp
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  </Link>
                </VisualReveal>
              ))}
            </div>
          </PageContainer>
        </section>
      ) : null}

      <section className="bg-white py-16 text-slate-950">
        <PageContainer>
          <Reveal>
            <div className="border-t border-slate-200 pt-10 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">Bắt đầu từ một camp</p>
              <h3 className="mt-4 text-[clamp(1.8rem,4vw,3rem)] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                Câu chuyện tiếp theo có thể là của bạn.
              </h3>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <PrimaryLinkButton to="/camps">Xem camp sắp mở</PrimaryLinkButton>
                <Link
                  to="/apply"
                  className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                >
                  Đăng ký tư vấn
                </Link>
              </div>
            </div>
          </Reveal>
        </PageContainer>
      </section>

      <CampFooter />
      <ChatBubble />
    </div>
  );
}
