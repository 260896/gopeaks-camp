'use client';

import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from '../../lib/nextNavigation';
import { ArrowLeft, ArrowRight, Award, CheckCircle2, ChevronLeft, ChevronRight, Clock3, Expand, MessageCircle, ShieldCheck, Users } from 'lucide-react';

import { CampNavigation } from '../../components/CampNavigation';
import { CampFooter } from '../../components/CampFooter';
import { ChatBubble } from '../../components/ChatBubble';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { PageContainer, Reveal, VisualReveal } from '../../components/camp/CampSiteUI';
import { type CarouselApi, Carousel, CarouselContent, CarouselItem } from '../../components/ui/carousel';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../../components/ui/dialog';
import { CAMP_COACHES, UPCOMING_CAMPS } from '../../data/campData';
import { usePageSEO } from '../../hooks/usePageSEO';

export default function CampCoachDetail() {
  const { id } = useParams<{ id: string }>();
  const coach = CAMP_COACHES.find((c) => c.id === id);
  const [certApi, setCertApi] = useState<CarouselApi>();
  const [thumbApi, setThumbApi] = useState<CarouselApi>();
  const [selectedCertIndex, setSelectedCertIndex] = useState(0);
  const [isCertDialogOpen, setIsCertDialogOpen] = useState(false);

  usePageSEO(
    coach ? `${coach.name} – Huấn luyện viên Gopeaks` : 'Huấn luyện viên Gopeaks',
    coach ? `${coach.expertise} – ${coach.role} tại Gopeaks Training Camp.` : '',
  );

  if (!coach) {
    return (
      <div className="min-h-screen bg-[#f4f7ff]">
        <CampNavigation />
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6 text-center">
          <p className="text-[15px] text-slate-500">Không tìm thấy thông tin coach.</p>
          <Link
            to="/coaches"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại danh sách coach
          </Link>
        </div>
        <CampFooter />
      </div>
    );
  }

  const otherCoaches = CAMP_COACHES.filter((c) => c.id !== coach.id);
  const relatedCamps = UPCOMING_CAMPS.filter((c) => c.coaches.includes(coach.name));
  const hasCertImages = (coach.certificationImages ?? []).length > 0;
  const certificateSlides = useMemo(
    () =>
      (coach.certificationImages ?? []).map((src, index) => ({
        src,
        title: coach.certifications[index] ?? `Chứng chỉ ${index + 1}`,
        note: `Tài liệu ${index + 1} / ${(coach.certificationImages ?? []).length}`,
      })),
    [coach],
  );

  useEffect(() => {
    if (!certApi) return;

    const onSelect = () => {
      const nextIndex = certApi.selectedScrollSnap();
      setSelectedCertIndex(nextIndex);
      thumbApi?.scrollTo(nextIndex);
    };

    onSelect();
    certApi.on('select', onSelect);
    certApi.on('reInit', onSelect);

    return () => {
      certApi.off('select', onSelect);
      certApi.off('reInit', onSelect);
    };
  }, [certApi, thumbApi]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-slate-950">
      <CampNavigation />

      {/* ── Back breadcrumb ── */}
      <div className="border-b border-slate-100 bg-white px-6 py-3 md:px-10">
        <Link
          to="/coaches"
          className="inline-flex items-center gap-1.5 text-[12px] font-medium text-slate-400 transition hover:text-slate-700"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Coaches
        </Link>
      </div>

      {/* ── Main: photo left + content right ── */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1280px] px-6 py-12 md:px-10 lg:px-14">
          <div className="grid gap-12 lg:grid-cols-[460px_1fr] lg:items-start">

            {/* ── Photo column (sticky) ── */}
            <div className="lg:sticky lg:top-24">
              <VisualReveal>
                <div className="overflow-hidden rounded-[28px] bg-slate-100 shadow-[0_8px_40px_rgba(15,23,42,0.12)]">
                  <ImageWithFallback
                    src={coach.image}
                    alt={coach.name}
                    className="h-full w-full object-cover object-top"
                    style={{ aspectRatio: '3/4' }}
                  />
                </div>

                {/* Stats under photo */}
                <div className="mt-4 grid grid-cols-3 divide-x divide-slate-100 overflow-hidden rounded-[16px] border border-slate-100 bg-[#f8faff]">
                  {[
                    { icon: Clock3, label: 'Kinh nghiệm', value: coach.experience },
                    { icon: Users, label: 'Athletes', value: String(coach.athletes) + '+' },
                    { icon: Award, label: 'Cấp độ', value: 'Pro' },
                  ].map((item) => (
                    <div key={item.label} className="px-3 py-3.5 text-center">
                      <div className="flex items-center justify-center gap-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                        <item.icon className="h-3 w-3" />
                        {item.label}
                      </div>
                      <p className="mt-1.5 text-[13px] font-bold text-slate-800">{item.value}</p>
                    </div>
                  ))}
                </div>
              </VisualReveal>
            </div>

            {/* ── Content column ── */}
            <div>
              <VisualReveal>
                {/* Header */}
                <div>
                  <span className="inline-block rounded-full bg-[#eef2ff] px-3.5 py-1.5 text-[11px] font-semibold text-[#2C4ACE]">
                    {coach.role}
                  </span>
                  <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.03em] text-slate-950">
                    {coach.name}
                  </h1>
                  <p className="mt-1 text-[14px] text-slate-400">{coach.discipline}</p>
                </div>

                {/* Quote */}
                <blockquote className="mt-6 border-l-[3px] border-[#2C4ACE] pl-4 text-[15px] italic leading-7 text-slate-600">
                  "{coach.quote}"
                </blockquote>
              </VisualReveal>

              {/* Bio */}
              <VisualReveal delay={60}>
                <div className="mt-8 border-t border-slate-100 pt-7">
                  <h2 className="text-[18px] font-bold text-slate-950">Chuyên môn & phong cách</h2>
                  <p className="mt-3 text-[15px] leading-8 text-slate-600">{coach.expertise}</p>
                  <p className="mt-3 text-[14px] leading-7 text-slate-500">{coach.style}</p>
                  <p className="mt-3 text-[14px] leading-6 text-slate-500">
                    <span className="font-semibold text-slate-700">Phù hợp nhất: </span>
                    {coach.bestFor}
                  </p>
                </div>
              </VisualReveal>

              {/* Certifications */}
              <VisualReveal delay={100}>
                <div className="mt-8 border-t border-slate-100 pt-7">
                  <h2 className="text-[18px] font-bold text-slate-950">Chứng chỉ & thành tích</h2>

                  {/* Text badges */}
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {coach.certifications.map((cert) => (
                      <div
                        key={cert}
                        className="flex items-center gap-2 rounded-[10px] border border-[#c7d2fe] bg-[#eef2ff] px-3.5 py-2.5"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#2C4ACE]" />
                        <span className="text-[12px] font-semibold text-[#2C4ACE]">{cert}</span>
                      </div>
                    ))}
                  </div>

                  {/* Certificate image thumbnails — shown when images are provided */}
                  {hasCertImages && (
                    <div className="mt-6 max-w-[760px] overflow-hidden rounded-[18px] border border-slate-200 bg-[#f8faff] p-3 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
                      <div className="flex items-start justify-between gap-4 px-1 pb-2.5">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">Certificate viewer</p>
                          <p className="mt-1 text-[13px] font-semibold text-slate-900">
                            {certificateSlides[selectedCertIndex]?.title}
                          </p>
                          <p className="mt-1 text-[12px] text-slate-500">
                            {certificateSlides[selectedCertIndex]?.note}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => certApi?.scrollPrev()}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-[#2C4ACE]/30 hover:text-[#2C4ACE]"
                            aria-label="Chứng chỉ trước"
                          >
                            <ChevronLeft className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => certApi?.scrollNext()}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-[#2C4ACE]/30 hover:text-[#2C4ACE]"
                            aria-label="Chứng chỉ tiếp theo"
                          >
                            <ChevronRight className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsCertDialogOpen(true)}
                            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-[11px] font-semibold text-slate-700 transition hover:border-[#2C4ACE]/30 hover:text-[#2C4ACE]"
                          >
                            <Expand className="h-3.5 w-3.5" />
                            Xem rõ
                          </button>
                        </div>
                      </div>

                      <Carousel setApi={setCertApi} opts={{ loop: true, align: 'start' }} className="w-full">
                        <CarouselContent className="-ml-0">
                          {certificateSlides.map((slide, i) => (
                            <CarouselItem key={slide.src} className="pl-0">
                              <button
                                type="button"
                                onClick={() => setIsCertDialogOpen(true)}
                                className="group relative block w-full overflow-hidden rounded-[14px] border border-slate-200 bg-white"
                              >
                                <div className="absolute inset-x-0 top-0 h-8 bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(255,255,255,0))]" />
                                <ImageWithFallback
                                  src={slide.src}
                                  alt={`${coach.name} certificate ${i + 1}`}
                                  className="h-full w-full object-contain bg-white"
                                  style={{ aspectRatio: '16 / 6.4', maxHeight: '360px' }}
                                />
                              </button>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                      </Carousel>

                      <div className="mt-3">
                        <Carousel
                          setApi={setThumbApi}
                          opts={{ dragFree: true, containScroll: 'trimSnaps' }}
                          className="w-full"
                        >
                          <CarouselContent>
                            {certificateSlides.map((slide, i) => (
                            <CarouselItem key={`${slide.src}-thumb`} className="basis-[72px] md:basis-[84px]">
                              <button
                                type="button"
                                onClick={() => certApi?.scrollTo(i)}
                                className={`relative w-full overflow-hidden rounded-[14px] border transition-all ${
                                  selectedCertIndex === i
                                      ? 'border-[#2C4ACE] shadow-[0_8px_18px_rgba(44,74,206,0.12)]'
                                      : 'border-slate-200 opacity-80 hover:opacity-100'
                                  }`}
                              >
                                <ImageWithFallback
                                  src={slide.src}
                                  alt={`${coach.name} thumbnail ${i + 1}`}
                                  className="h-full w-full object-cover"
                                  style={{ aspectRatio: '4 / 3' }}
                                />
                                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.08)_100%)]" />
                                </button>
                              </CarouselItem>
                            ))}
                          </CarouselContent>
                        </Carousel>
                      </div>
                    </div>
                  )}
                </div>
              </VisualReveal>

              {/* Related camps */}
              {relatedCamps.length > 0 && (
                <VisualReveal delay={140}>
                  <div className="mt-8 border-t border-slate-100 pt-7">
                    <h2 className="text-[18px] font-bold text-slate-950">Camp đang đồng hành</h2>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {relatedCamps.map((camp) => (
                        <Link
                          key={camp.id}
                          to={`/camps/${camp.id}`}
                          className="group flex items-start gap-3 rounded-[14px] border border-slate-200 bg-[#f8faff] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c7d2fe] hover:shadow-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2C4ACE]" />
                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold leading-5 text-slate-800">{camp.title}</p>
                            <p className="mt-0.5 text-[11px] text-slate-400">{camp.date} · {camp.duration}</p>
                          </div>
                          <ArrowRight className="ml-auto mt-0.5 h-4 w-4 shrink-0 text-slate-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-[#2C4ACE]" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </VisualReveal>
              )}

              {/* Contact Now CTA */}
              <VisualReveal delay={180}>
                <div className="mt-8 border-t border-slate-100 pt-7">
                  <Link
                    to="/apply"
                    className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-[15px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
                    style={{
                      background: 'linear-gradient(135deg, #2C4ACE, #162E97)',
                      boxShadow: '0 14px 32px rgba(44,74,206,0.28)',
                    }}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Liên hệ ngay
                  </Link>
                </div>
              </VisualReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Other coaches ── */}
      {otherCoaches.length > 0 && (
        <section className="border-t border-slate-100 bg-[#f4f7ff] py-14">
          <PageContainer>
            <Reveal>
              <h2 className="text-[clamp(1.4rem,2.8vw,2rem)] font-bold leading-[1.1] tracking-tight text-slate-950">
                Other Coaches
              </h2>
            </Reveal>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {otherCoaches.map((other, i) => (
                <VisualReveal key={other.id} delay={i * 80}>
                  <Link
                    to={`/coaches/${other.id}`}
                    className="group relative block overflow-hidden rounded-[20px] bg-slate-100 shadow-sm transition-all duration-400 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative" style={{ aspectRatio: '3/4' }}>
                      <ImageWithFallback
                        src={other.image}
                        alt={other.name}
                        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,11,26,0)_45%,rgba(6,11,26,0.80)_100%)]" />
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-white/52">{other.role}</p>
                        <p className="mt-1 text-[20px] font-bold leading-[1.1] tracking-tight text-white">{other.name}</p>
                        <p className="mt-1.5 text-[12px] text-white/68">{other.discipline}</p>
                      </div>
                    </div>
                  </Link>
                </VisualReveal>
              ))}
            </div>
          </PageContainer>
        </section>
      )}

      <CampFooter />
      <ChatBubble />

      {hasCertImages && (
        <Dialog open={isCertDialogOpen} onOpenChange={setIsCertDialogOpen}>
          <DialogContent className="max-w-[min(1100px,92vw)] border-slate-200 bg-white p-4 sm:p-5">
            <DialogTitle className="text-[16px] font-semibold text-slate-950">
              {certificateSlides[selectedCertIndex]?.title}
            </DialogTitle>
            <DialogDescription className="text-[13px] text-slate-500">
              {coach.name} · {certificateSlides[selectedCertIndex]?.note}
            </DialogDescription>
            <div className="mt-2 overflow-hidden rounded-[18px] border border-slate-200 bg-[#f8faff]">
              <ImageWithFallback
                src={certificateSlides[selectedCertIndex]?.src}
                alt={certificateSlides[selectedCertIndex]?.title ?? coach.name}
                className="max-h-[78vh] w-full object-contain bg-white"
              />
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
