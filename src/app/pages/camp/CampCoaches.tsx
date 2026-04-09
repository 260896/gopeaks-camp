'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { Link } from '../../lib/nextNavigation';
import { ArrowRight, Award, ChevronLeft, ChevronRight, Clock3, Quote, ShieldCheck, Users } from 'lucide-react';

import { CampNavigation } from '../../components/CampNavigation';
import { CampFooter } from '../../components/CampFooter';
import { ChatBubble } from '../../components/ChatBubble';
import {
  PageContainer,
  PageHero,
  Reveal,
  SectionHeading,
  VisualReveal,
} from '../../components/camp/CampSiteUI';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
} from '../../components/ui/carousel';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../../components/ui/dialog';
import { CAMP_COACHES, CAMP_IMAGES } from '../../data/campData';
import { usePageSEO } from '../../hooks/usePageSEO';

const GALLERY_ITEMS = [
  { image: CAMP_IMAGES.groupRide,     caption: 'Bike session ven biển',       sub: 'Bàu Trắng', to: '/destinations/bau-trang' },
  { image: CAMP_IMAGES.raceDay,       caption: 'Race rehearsal thực chiến',   sub: 'Bàu Trắng', to: '/destinations/bau-trang' },
  { image: CAMP_IMAGES.coastalRoad,   caption: 'Morning ride Phú Quốc',       sub: 'Phú Quốc', to: '/destinations/phu-quoc' },
  { image: CAMP_IMAGES.coastalAerial, caption: 'Open water swim session',     sub: 'Đà Nẵng', to: '/destinations/da-nang' },
  { image: CAMP_IMAGES.sunriseRun,    caption: 'Sunrise run transition drill', sub: 'Bàu Trắng', to: '/destinations/bau-trang' },
  { image: CAMP_IMAGES.bikeFocus,     caption: 'Pacing & power debriefing',   sub: 'Phú Quốc', to: '/destinations/phu-quoc' },
];

const COMBINED_STATS = [
  { icon: Clock3,  label: 'Kinh nghiệm huấn luyện', value: '25+ năm' },
  { icon: Users,   label: 'Athlete đã đồng hành',   value: '350+' },
  { icon: Award,   label: 'Chứng chỉ quốc tế',      value: '6' },
  { icon: ShieldCheck, label: 'Camp đang đồng hành', value: '3' },
];

type CoachCardData = (typeof CAMP_COACHES)[number];

function CoachCertificatesCarousel({ coach }: { coach: CoachCardData }) {
  const slides = (coach.certificationImages ?? []).map((src, index) => ({
    src,
    title: coach.certifications[index] ?? `Chứng chỉ ${index + 1}`,
    note: `${index + 1} / ${(coach.certificationImages ?? []).length}`,
  }));
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    if (!api) return;

    const update = () => {
      setSelectedIndex(api.selectedScrollSnap());
    };

    update();
    api.on('select', update);
    api.on('reInit', update);

    return () => {
      api.off('select', update);
      api.off('reInit', update);
    };
  }, [api]);

  if (!slides.length) {
    return (
      <div className="mt-5 rounded-[14px] border border-slate-200/80 bg-[#f8faff] p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">Chứng chỉ quốc tế</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {coach.certifications.map((cert) => (
            <span key={cert} className="rounded-full border border-[#dbe4ff] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#2C4ACE]">
              {cert}
            </span>
          ))}
        </div>
      </div>
    );
  }

  const activeSlide = slides[selectedIndex] ?? slides[0];

  return (
    <>
      <div className="mt-5 rounded-[14px] border border-slate-200/80 bg-[#f8faff] p-2.5">
        <div className="flex items-center justify-between gap-3 px-1">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">Chứng chỉ quốc tế</p>
            <p className="mt-1 text-[11px] font-semibold text-slate-700 line-clamp-1">{activeSlide.title}</p>
          </div>
          <span className="rounded-full border border-slate-200 bg-white px-2 py-1 text-[9px] font-semibold text-slate-500">
            {activeSlide.note}
          </span>
        </div>

        <div className="mt-2.5">
          <Carousel
            setApi={setApi}
            opts={{ align: 'start', dragFree: true, containScroll: 'trimSnaps' }}
            className="w-full"
          >
            <CarouselContent className="-ml-2">
              {slides.map((slide, index) => (
                <CarouselItem key={slide.src} className="basis-[38%] pl-2 sm:basis-[34%]">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedIndex(index);
                      setIsDialogOpen(true);
                    }}
                    className={`group relative block w-full overflow-hidden rounded-[12px] border bg-white transition-all ${
                      selectedIndex === index
                        ? 'border-[#b8c7ff] shadow-[0_10px_24px_rgba(44,74,206,0.10)]'
                        : 'border-slate-200'
                    }`}
                  >
                    <ImageWithFallback
                      src={slide.src}
                      alt={slide.title}
                      className="h-[84px] w-full object-contain bg-white p-1.5 transition-transform duration-500 group-hover:scale-[1.02] md:h-[92px]"
                      loading="lazy"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-6 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.88)_100%)]" />
                  </button>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-3">
          <div className="flex gap-1.5">
            {slides.map((_, index) => (
              <button
                key={`${coach.id}-cert-dot-${index}`}
                type="button"
                onClick={() => api?.scrollTo(index)}
                className={`h-1 rounded-full transition-all ${
                  selectedIndex === index ? 'w-4 bg-[#2C4ACE]' : 'w-1 bg-slate-300'
                }`}
                aria-label={`Xem chứng chỉ ${index + 1}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIsDialogOpen(true)}
            className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#2C4ACE] transition-all duration-300 hover:gap-1.5"
          >
            Xem rõ
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-[min(1040px,92vw)] border-slate-200 bg-white p-4 sm:p-5">
          <DialogTitle className="text-[15px] font-semibold text-slate-950">
            {activeSlide.title}
          </DialogTitle>
          <DialogDescription className="text-[12px] text-slate-500">
            {coach.name} · {activeSlide.note}
          </DialogDescription>
          <div className="mt-2 overflow-hidden rounded-[16px] border border-slate-200 bg-[#f8faff]">
            <ImageWithFallback
              src={activeSlide.src}
              alt={activeSlide.title}
              className="max-h-[78vh] w-full object-contain bg-white"
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default function CampCoaches() {
  const [galleryApi, setGalleryApi] = useState<CarouselApi>();
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(0);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);
  const resumeAutoplayTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!galleryApi) return;

    const update = () => {
      setCarouselIndex(galleryApi.selectedScrollSnap());
      setSnapCount(galleryApi.scrollSnapList().length);
    };

    update();
    galleryApi.on('select', update);
    galleryApi.on('reInit', update);

    return () => {
      galleryApi.off('select', update);
      galleryApi.off('reInit', update);
    };
  }, [galleryApi]);

  useEffect(() => {
    if (!galleryApi || isAutoplayPaused) return;

    const intervalId = setInterval(() => {
      galleryApi.scrollNext();
    }, 3600);

    return () => clearInterval(intervalId);
  }, [galleryApi, isAutoplayPaused]);

  useEffect(() => {
    if (!galleryApi) return;

    const pauseAutoplay = () => {
      if (resumeAutoplayTimeoutRef.current) clearTimeout(resumeAutoplayTimeoutRef.current);
      setIsAutoplayPaused(true);
    };

    const resumeAutoplay = () => {
      if (resumeAutoplayTimeoutRef.current) clearTimeout(resumeAutoplayTimeoutRef.current);
      resumeAutoplayTimeoutRef.current = setTimeout(() => {
        setIsAutoplayPaused(false);
      }, 1200);
    };

    galleryApi.on('pointerDown', pauseAutoplay);
    galleryApi.on('pointerUp', resumeAutoplay);
    galleryApi.on('settle', resumeAutoplay);

    return () => {
      galleryApi.off('pointerDown', pauseAutoplay);
      galleryApi.off('pointerUp', resumeAutoplay);
      galleryApi.off('settle', resumeAutoplay);
      if (resumeAutoplayTimeoutRef.current) clearTimeout(resumeAutoplayTimeoutRef.current);
    };
  }, [galleryApi]);

  const scrollToIndex = useCallback((index: number) => {
    galleryApi?.scrollTo(index);
  }, [galleryApi]);

  const scrollCarousel = useCallback((dir: number) => {
    if (!galleryApi) return;
    if (dir > 0) galleryApi.scrollNext();
    else galleryApi.scrollPrev();
  }, [galleryApi]);

  usePageSEO(
    'Huấn luyện viên training camp | Đội ngũ coach Gopeaks',
    'Gặp đội ngũ huấn luyện viên đứng sau các training camp và race-cation của Gopeaks: triathlon, bơi biển, đạp xe, pacing và recovery.',
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f7ff] text-slate-950">
      <CampNavigation />

      <PageHero
        eyebrow="Huấn luyện viên"
        title={<>Coach của Gopeaks.</>}
        description="Hai người đứng sau các camp. Xem hồ sơ để biết ai phù hợp với mục tiêu của bạn."
        image={CAMP_IMAGES.groupRide}
        chips={['Triathlon', 'Open water', 'Pacing', 'Recovery']}
        metrics={[
          { label: 'Coach', value: String(CAMP_COACHES.length) },
          { label: 'Camp đang mở', value: '3' },
          { label: 'Chuyên môn', value: 'Triathlon & đạp xe' },
          { label: 'Số athlete', value: '350+' },
        ]}
        compact
      />

      {/* ── Combined credentials bar ── */}
      <div className="bg-white py-6">
        <PageContainer>
          <Reveal>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {COMBINED_STATS.map((stat) => (
                <div key={stat.label} className="group flex items-center gap-4 rounded-[16px] border border-white/40 bg-white/60 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_12px_rgba(15,23,42,0.03)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/80 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_12px_36px_rgba(15,23,42,0.08)]">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#eef2ff] text-[#2C4ACE] transition-colors duration-300 group-hover:bg-[#2C4ACE] group-hover:text-white">
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[22px] font-bold leading-none tracking-tight text-slate-950">{stat.value}</p>
                    <p className="mt-1.5 text-[11px] text-slate-400">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </PageContainer>
      </div>

      {/* ── Coach cards ── */}
      <section className="bg-white py-16 text-slate-950">
        <PageContainer>
          <SectionHeading
            eyebrow="Đội ngũ"
            title="Hai coach, đủ chuyên môn cho cả ba camp."
          />

          <div className="mx-auto grid max-w-[1120px] gap-5 lg:grid-cols-2 xl:gap-6">
            {CAMP_COACHES.map((coach, index) => (
              <VisualReveal key={coach.id} delay={index * 80}>
                <div className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/40 bg-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_4px_24px_rgba(15,23,42,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_20px_56px_rgba(15,23,42,0.1)]">
                  {/* Portrait */}
                  <Link to={`/coaches/${coach.id}`} className="relative block h-[340px] overflow-hidden bg-slate-100">
                    <ImageWithFallback
                      src={coach.image}
                      alt={coach.name}
                      className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,11,26,0)_60%,rgba(6,11,26,0.6)_100%)]" />
                    <div className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/12 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:bg-white/20">
                      <ArrowRight className="h-4 w-4 text-white" />
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6">
                    {/* Name + Role */}
                    <div className="rounded-[14px] border border-slate-100/90 bg-white/78 p-4 shadow-[0_6px_18px_rgba(15,23,42,0.04)]">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#2C4ACE]">{coach.role}</p>
                      <h2 className="mt-2 text-[28px] font-bold leading-[1.06] tracking-tight text-slate-950">{coach.name}</h2>
                      <p className="mt-1.5 text-[13px] font-medium text-slate-500">{coach.discipline}</p>
                    </div>

                    {/* Quote */}
                    <div className="mt-4 flex gap-2.5 rounded-[12px] border border-slate-100 bg-white/55 px-3.5 py-3">
                      <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#2C4ACE]/40" />
                      <p className="text-[13px] italic leading-6 text-slate-500">"{coach.quote}"</p>
                    </div>

                    {/* Key stats row */}
                    <div className="mt-5 rounded-[14px] border border-slate-200/80 bg-white/80 p-2.5 shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
                      <div className="grid grid-cols-3 divide-x divide-slate-100">
                      {[
                        { icon: Clock3, label: 'Kinh nghiệm', value: coach.experience },
                        { icon: Users, label: 'Athletes', value: `${coach.athletes}+` },
                        { icon: Award, label: 'Chứng chỉ', value: String(coach.certifications.length) },
                      ].map((stat) => (
                        <div key={stat.label} className="px-3 py-3.5 text-center">
                          <div className="flex items-center justify-center gap-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                            <stat.icon className="h-3 w-3" />
                            {stat.label}
                          </div>
                          <p className="mt-1.5 text-[19px] font-bold leading-none tracking-tight text-slate-900">{stat.value}</p>
                        </div>
                      ))}
                      </div>
                    </div>

                    <CoachCertificatesCarousel coach={coach} />

                    {/* CTA */}
                    <div className="mt-auto mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <Link
                        to={`/coaches/${coach.id}`}
                        className="flex items-center justify-center gap-2 rounded-[12px] border border-[#2C4ACE]/30 bg-[#2C4ACE] px-5 py-3.5 text-[13px] font-semibold text-white shadow-[0_12px_28px_rgba(44,74,206,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2C4ACE]/60 hover:bg-[#213fb8] hover:shadow-[0_18px_34px_rgba(44,74,206,0.30)]"
                      >
                        Xem hồ sơ đầy đủ
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        to={`/lien-he?coach=${coach.id}`}
                        className="flex items-center justify-center gap-2 rounded-[12px] border border-[#2C4ACE]/24 bg-white px-5 py-3.5 text-[13px] font-semibold text-[#2C4ACE] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2C4ACE]/45 hover:bg-[#f3f6ff]"
                      >
                        Liên hệ coach
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </VisualReveal>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* ── Action gallery carousel ── */}
      <section className="relative overflow-hidden bg-[#f4f7ff] pb-16 pt-14">
        <PageContainer>
          <Reveal className="space-y-7">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2C4ACE]">Trong huấn luyện</p>
                <h2 className="mt-3 text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.06] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                  Coach và athlete trên thực địa.
                </h2>
              </div>
              <div className="hidden items-center gap-2 md:flex">
                <button
                  type="button"
                  onClick={() => scrollCarousel(-1)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-all duration-200 hover:border-[#2C4ACE]/30 hover:text-[#2C4ACE] hover:shadow-md"
                  aria-label="Previous"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel(1)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-all duration-200 hover:border-[#2C4ACE]/30 hover:text-[#2C4ACE] hover:shadow-md"
                  aria-label="Next"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div
              className="relative"
              onMouseEnter={() => setIsAutoplayPaused(true)}
              onMouseLeave={() => setIsAutoplayPaused(false)}
            >
              <Carousel
                setApi={setGalleryApi}
                opts={{
                  loop: true,
                  align: 'start',
                  dragFree: true,
                  skipSnaps: true,
                  containScroll: 'trimSnaps',
                  duration: 28,
                }}
                className="w-full cursor-grab active:cursor-grabbing"
              >
                <CarouselContent>
                  {GALLERY_ITEMS.map((item, i) => (
                    <CarouselItem key={item.caption} className="basis-full md:basis-1/2 xl:basis-1/3">
                      <VisualReveal delay={i * 50}>
                        <Link
                          to={item.to}
                          className="group relative block h-[300px] overflow-hidden rounded-[20px] bg-slate-100 shadow-[0_8px_32px_rgba(15,23,42,0.1)] transition-all duration-300 hover:shadow-[0_16px_48px_rgba(15,23,42,0.16)] md:h-[360px] xl:h-[380px]"
                          draggable={false}
                        >
                          <ImageWithFallback
                            src={item.image}
                            alt={item.caption}
                            className="pointer-events-none h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                            draggable={false}
                          />
                          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(6,11,26,0.76)_100%)]" />
                          <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:bg-white/20">
                            <ArrowRight className="h-3.5 w-3.5 text-white" />
                          </div>
                          <div className="absolute bottom-0 left-0 right-0 p-6">
                            <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/52">{item.sub}</p>
                            <p className="mt-1.5 text-[15px] font-semibold leading-snug text-white">{item.caption}</p>
                          </div>
                        </Link>
                      </VisualReveal>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>

              <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-12 bg-[linear-gradient(90deg,#f4f7ff_0%,transparent_100%)] xl:block" />
              <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-12 bg-[linear-gradient(270deg,#f4f7ff_0%,transparent_100%)] xl:block" />
            </div>

            <div className="mt-3 flex items-center justify-center gap-1.5">
              {Array.from({ length: snapCount || GALLERY_ITEMS.length }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => scrollToIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    carouselIndex === i ? 'w-6 bg-[#2C4ACE]' : 'w-1.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </Reveal>
        </PageContainer>
      </section>

      {/* ── Camp matching CTA ── */}
      <section className="bg-white py-14">
        <PageContainer>
          <Reveal>
            <div className="border-t border-slate-200 pt-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">Camp matching</p>
              <h3 className="mt-4 max-w-2xl text-[clamp(1.8rem,4vw,3rem)] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                Chọn camp phù hợp rồi để coach xuất hiện đúng lúc.
              </h3>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/camps"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: 'linear-gradient(135deg, #2C4ACE, #162E97)',
                    boxShadow: '0 16px 34px rgba(44,74,206,0.24)',
                  }}
                >
                  Xem camp đang mở
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/apply"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  Nhận tư vấn
                  <ArrowRight className="h-4 w-4" />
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
