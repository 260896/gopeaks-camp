'use client';

import { Link } from '../../lib/nextNavigation';
import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  Pause,
  Play,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

import { CampNavigation } from '../../components/CampNavigation';
import { CampFooter } from '../../components/CampFooter';
import { ChatBubble } from '../../components/ChatBubble';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { fetchWPCamps, mapWPCampToUpcomingCamp, fetchWPStories, mapWPPostToStory } from '../../lib/wordpress';
import { UpcomingCamp, CAMP_IMAGES } from '../../data/campData';
import {
  destinationHighlights,
  destinationShowcasePanels,
  experienceFlow,

  finalCtaContent,
  includedSupport,
  memoryStories,
} from '../../data/campHomeEditorial';
import { usePageSEO } from '../../hooks/usePageSEO';

const BRAND = '#2C4ACE';
const BRAND_DARK = '#162E97';
const BRAND_CYAN = '#04EDF7';

function useInView<T extends HTMLElement>(threshold = 0.18, rootMargin = '0px 0px -10% 0px') {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, inView };
}

function useElementProgress<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const node = ref.current;

        if (!node) {
          return;
        }

        const rect = node.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const raw = (viewportHeight - rect.top) / (viewportHeight + rect.height);
        setProgress(Math.max(0, Math.min(1, raw)));
      });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return { ref, progress };
}

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translate3d(0,0,0)' : 'translate3d(0,28px,0)',
        transition: `opacity 700ms ease ${delay}ms, transform 900ms cubic-bezier(0.2,1,0.2,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function VisualReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.12, '0px 0px -8% 0px');

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translate3d(0,0,0) scale(1)' : 'translate3d(0,40px,0) scale(0.97)',
        transition: `opacity 900ms cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 1100ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function ArrowIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M4.5 13.5L13.5 4.5M13.5 4.5H6.5M13.5 4.5V11.5"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GlowPill({
  children,
  className = '',
  glowActive = false,
}: {
  children: ReactNode;
  className?: string;
  glowActive?: boolean;
}) {
  return (
    <span className={`group edge-glow-btn ${glowActive ? 'glow-active' : ''} relative inline-flex rounded-full p-[1px] ${className}`}>
      <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/14 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.24em] text-white backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.18)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#04EDF7]" />
        {children}
      </span>
    </span>
  );
}

function GlowButton({
  children,
  className = '',
  light = false,
}: {
  children: ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <span className={`group edge-glow-btn ${light ? 'edge-glow-btn-light' : ''} relative inline-flex rounded-full p-[1px] ${className}`}>
      <span
        className={`relative z-10 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-transform duration-300 group-hover:-translate-y-px ${light ? 'bg-white text-slate-950' : 'text-white'
          }`}
        style={
          light
            ? { boxShadow: '0 10px 24px rgba(255,255,255,0.20)' }
            : { background: 'linear-gradient(135deg, #2C4ACE, #162E97)', boxShadow: '0 10px 24px rgba(44,74,206,0.20)' }
        }
      >
        {children}
      </span>
    </span>
  );
}

function SectionEyebrow({
  text,
  invert = false,
}: {
  text: string;
  invert?: boolean;
}) {
  return (
    <p
      className={`text-[11px] font-semibold uppercase tracking-[0.26em] ${invert ? 'text-white/48' : 'text-slate-500'
        }`}
    >
      {text}
    </p>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
  invert = false,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  invert?: boolean;
  action?: { label: string; to: string };
}) {
  return (
    <Reveal className="mb-14 md:mb-18">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[760px]">
          <SectionEyebrow text={eyebrow} invert={invert} />
          <h2
            className={`mt-3 text-[clamp(1.9rem,4vw,3.15rem)] leading-[0.98] tracking-tight ${invert ? 'text-white' : 'text-slate-950'
              }`}
            style={{ fontWeight: 700 }}
          >
            {title}
          </h2>
          {description ? (
            <p
              className={`mt-4 max-w-xl text-[14px] leading-6 ${invert ? 'text-white/62' : 'text-slate-600'
                }`}
            >
              {description}
            </p>
          ) : null}
        </div>

        {action ? (
          <Link
            to={action.to}
            className={`inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3 ${invert ? 'text-white/86' : 'text-slate-700'
              }`}
          >
            {action.label}
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : null}
      </div>
    </Reveal>
  );
}

function EditorialImage({
  src,
  alt,
  className = '',
  imageClassName = '',
}: {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-slate-950 ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(4,237,247,0.16),transparent_55%)]" />
      <ImageWithFallback
        src={src}
        alt={alt}
        className={`h-full w-full object-cover ${imageClassName}`}
        loading="lazy"
      />
    </div>
  );
}

function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const raf = () => {
      const video = videoRef.current;

      if (video && video.duration) {
        setProgress(video.currentTime / video.duration);
      }

      frameId = requestAnimationFrame(raf);
    };

    let frameId = requestAnimationFrame(raf);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const toggle = () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (paused) {
      void video.play();
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const dash = circumference * progress;

  return (
    <section className="relative flex min-h-screen items-end overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source
          src="https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4"
          type="video/mp4"
        />
        <source src={CAMP_IMAGES.heroVideo} type="video/mp4" />
      </video>

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.15) 35%, rgba(0,0,0,0.74) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-28 pt-40 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-6 inline-flex items-center gap-2">
            <span
              className="rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em]"
              style={{
                background: 'rgba(255,255,255,0.1)',
                color: 'rgba(255,255,255,0.8)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              Gopeaks Training Camp
            </span>
            <span
              className="rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em]"
              style={{
                background: 'linear-gradient(135deg, rgba(44,74,206,0.35), rgba(4,237,247,0.25))',
                color: BRAND_CYAN,
                border: '1px solid rgba(4,237,247,0.2)',
                backdropFilter: 'blur(12px)',
              }}
            >
              Race-cation
            </span>
          </p>

          <h1
            className="mb-6 text-[clamp(2.7rem,6.2vw,4.9rem)] leading-[1.02] tracking-tight text-white"
            style={{ fontWeight: 700 }}
          >
            Tập hết mình
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: `linear-gradient(135deg, ${BRAND_CYAN}, #93c5fd)` }}
            >
              Thực chiến trước ngày thi
            </span>
          </h1>

          <p className="mb-10 max-w-md text-[15px] leading-7 text-white/68">
            Các training camp Gopeaks được thiết kế để chuẩn bị tối ưu cho những giải đấu quan trọng nhất của bạn.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              to="/destinations"
              className="group edge-glow-btn inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[14px] font-semibold text-white transition-all duration-300 hover:scale-[1.02]"
              style={{
                background: `linear-gradient(135deg, ${BRAND}, ${BRAND_DARK})`,
                boxShadow: '0 10px 24px rgba(44,74,206,0.22)',
              }}
            >
              Khám phá điểm đến
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/camps"
              className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[14px] font-semibold text-white transition-all duration-300 hover:bg-white/15"
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.18)',
                backdropFilter: 'blur(12px)',
              }}
            >
              Xem camp sắp mở
            </Link>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? 'Phát video hero' : 'Tạm dừng video hero'}
        className="absolute bottom-8 right-8 z-20 flex items-center justify-center transition-transform duration-200 hover:scale-110"
        style={{ width: 44, height: 44 }}
      >
        <svg width={44} height={44} className="absolute inset-0" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={22} cy={22} r={radius} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
          <circle
            cx={22}
            cy={22}
            r={radius}
            fill="none"
            stroke={BRAND_CYAN}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circumference - dash}`}
            style={{ transition: 'stroke-dasharray 0.15s linear' }}
          />
        </svg>
        <div
          className="relative z-10 flex h-[32px] w-[32px] items-center justify-center rounded-full"
          style={{
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.18)',
          }}
        >
          {paused ? (
            <Play style={{ width: 11, height: 11, fill: 'white', color: 'white', marginLeft: 1 }} />
          ) : (
            <Pause style={{ width: 11, height: 11, fill: 'white', color: 'white' }} />
          )}
        </div>
      </button>

      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="text-[9px] font-medium uppercase tracking-[0.25em] text-white/25">
          Kéo xuống
        </span>
        <div className="h-8 w-px bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </section>
  );
}

function EditorialPanel({
  image,
  alt,
  _label,
  title,
  description,
  className = '',
  cta,
  to,
  compact = false,
}: {
  image: string;
  alt: string;
  label?: string;
  title: string;
  description?: string;
  className?: string;
  cta?: string;
  to?: string;
  compact?: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  const Wrapper = to ? Link : 'div';

  return (
    <Wrapper
      {...(to ? { to } : {})}
      className={`group relative flex flex-col overflow-hidden rounded-[24px] bg-slate-100 ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transition: 'transform 500ms cubic-bezier(0.16,1,0.3,1), box-shadow 500ms ease',
        transform: hovered ? 'scale(1.004)' : 'scale(1)',
        boxShadow: hovered ? '0 20px 50px rgba(15,23,42,0.16)' : 'none',
      }}
    >
      <ImageWithFallback
        src={image}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,11,24,0.02)_0%,rgba(6,11,24,0.06)_42%,rgba(6,11,24,0.76)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(255,255,255,0.22)_0%,transparent_100%)]" />

      <div className="relative z-10 flex flex-1 flex-col p-5 md:p-6 lg:p-7">
        <div className="flex items-center justify-end gap-3">
          {cta ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/24 bg-white/14 px-3.5 py-1.5 text-[12px] font-semibold text-white backdrop-blur-sm transition-all duration-300 group-hover:bg-white/24">
              {cta}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          ) : null}
        </div>

        <div
          className="mt-auto max-w-[440px]"
          style={{
            transform: hovered ? 'translate3d(0,-3px,0)' : 'translate3d(0,0,0)',
            transition: 'transform 500ms cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          <h3 className={`font-medium leading-[1.1] tracking-[-0.03em] text-white ${compact ? 'text-[clamp(1rem,1.6vw,1.35rem)]' : 'max-w-[16ch] text-[clamp(1.4rem,2.6vw,2.6rem)]'
            }`}>
            {title}
          </h3>
          {description ? <p className={`max-w-sm text-white/70 ${compact ? 'mt-2 text-[11px] leading-5' : 'mt-4 text-[13px] leading-6'}`}>{description}</p> : null}
        </div>
      </div>
    </Wrapper>
  );
}

function PackageCard({
  _eyebrow,
  title,
  descriptor,
  meta,
  _mood,
  image,
  to,
  cta,
  active,
  onHover,
}: {
  eyebrow: string;
  title: string;
  descriptor: string;
  meta: string;
  mood: string;
  image: string;
  to: string;
  cta: string;
  active: boolean;
  onHover: () => void;
}) {
  return (
    <Link
      to={to}
      className="group relative min-h-[420px] overflow-hidden rounded-[24px] bg-slate-100 text-left"
      onMouseEnter={onHover}
    >
      <ImageWithFallback src={image} alt={title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" loading="lazy" />
      <div className={`absolute inset-0 transition-all duration-500 ${active ? 'bg-black/10' : 'bg-black/18'}`} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,24,0.06)_0%,rgba(7,11,24,0.10)_36%,rgba(7,11,24,0.78)_100%)]" />

      <div className="relative z-10 flex h-full flex-col justify-between p-5">
        <div className="flex justify-start gap-3">
          <GlowPill glowActive={active}>{descriptor}</GlowPill>
        </div>

        <div className="mt-auto max-w-[280px]">
          <h3
            className={`max-w-[16ch] tracking-tight transition-all duration-500 ${active ? 'text-[30px] leading-[1.1]' : 'text-[27px] leading-[1.12]'
              }`}
            style={{ fontWeight: 700, color: '#ffffff' }}
          >
            {title}
          </h3>
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/52">{meta}</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-all duration-300 group-hover:gap-3">
            {cta}
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function FullBleedFeature({
  image,
  alt,
  label,
  title,
  description,
  to,
  cta,
  heightClassName = 'min-h-[680px]',
}: {
  image: string;
  alt: string;
  label: string;
  title: ReactNode;
  description: string;
  to: string;
  cta: string;
  heightClassName?: string;
}) {
  const { ref, progress } = useElementProgress<HTMLDivElement>();
  const translateY = 30 - progress * 60;
  const scale = 1 + progress * 0.03;
  const [hovered, setHovered] = useState(false);

  return (
    <section ref={ref} className="relative bg-[#f4f7ff] px-3 py-10 text-slate-950 md:px-4 md:py-16">
      <div
        className={`relative mx-auto overflow-hidden rounded-[24px] ${heightClassName}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <ImageWithFallback
          src={image}
          alt={alt}
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
            transition: 'transform 150ms linear',
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,14,28,0.06)_0%,rgba(9,14,28,0.12)_34%,rgba(9,14,28,0.76)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_24%,rgba(255,255,255,0.18),transparent_18%),radial-gradient(circle_at_58%_60%,rgba(4,237,247,0.12),transparent_20%)] mix-blend-screen opacity-80" />

        <div className="relative z-10 flex min-h-[inherit] items-end px-5 pb-8 pt-24 md:px-8 md:pb-12 lg:px-10 lg:pb-12">
          <div className="max-w-[560px]">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <GlowPill glowActive={hovered}>{label}</GlowPill>
            </div>

            <h2 className="max-w-[16ch] text-[clamp(1.8rem,3.6vw,2.8rem)] font-medium leading-[1] tracking-[-0.05em] text-white">
              {title}
            </h2>
            <p className="mt-3 max-w-lg text-[13px] leading-6 text-white/72">{description}</p>

            <div className="mt-6">
              <Link to={to} className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-all duration-300 hover:gap-3">
                {cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DestinationsGridSection() {
  const destinations = [
    { id: 'da-nang', name: 'Đà Nẵng', image: CAMP_IMAGES.coastalAerial },
    { id: 'bau-trang', name: 'Bàu Trắng', image: CAMP_IMAGES.groupRide },
    { id: 'da-lat', name: 'Đà Lạt', image: CAMP_IMAGES.coastalRoad },
    { id: 'ho-tram', name: 'Hồ Tràm', image: CAMP_IMAGES.phuQuoc },
  ];

  return (
    <section className="bg-white py-14 text-slate-950 md:py-20">
      <div className="mx-auto w-full max-w-[1360px] px-6 md:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Điểm đến"
          title="Bắt đầu từ một điểm đến phù hợp."
          description="Chọn nơi hợp với mục tiêu và nhịp chuyến đi của bạn."
          action={{ label: 'Xem tất cả', to: '/destinations' }}
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
          {destinations.map((dest, i) => (
            <VisualReveal key={dest.id} delay={i * 80}>
              <Link to={`/destinations/${dest.id}`} className="group relative block aspect-[3/4] overflow-hidden rounded-[24px]">
                <ImageWithFallback src={dest.image} alt={dest.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.1]" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <h3 className="text-center text-[22px] font-semibold text-white transition-transform duration-500 group-hover:scale-110">{dest.name}</h3>
                </div>
              </Link>
            </VisualReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedPackagesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [camps, setCamps] = useState<UpcomingCamp[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const wpData = await fetchWPCamps();
        if (wpData && wpData.length > 0) {
          const mapped = wpData.map(mapWPCampToUpcomingCamp) as UpcomingCamp[];
          // Only take max 4 camps
          setCamps(mapped.slice(0, 4));
        }
      } catch (err) {
        console.error('Failed to load featured camps:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return (
      <section className="bg-white py-14 text-slate-950 md:py-20">
        <div className="mx-auto max-w-[1460px] px-6 md:px-8 lg:px-10">
          <SectionHeader
            eyebrow="Camp nổi bật"
            title="Camp đang mở."
            description="Từ cuối tuần ngắn tới race week."
            action={{ label: 'Xem tất cả camp', to: '/camps' }}
          />
          <div className="flex justify-center py-10">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#2C4ACE] border-t-transparent" />
          </div>
        </div>
      </section>
    );
  }

  if (camps.length === 0) {
    return null; // hide section if no camps
  }

  return (
    <section className="bg-white py-14 text-slate-950 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1460px] px-6 md:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Camp sắp tới"
          title="Camp đang mở."
          description="Từ cuối tuần ngắn tới race week tập trung."
          action={{ label: 'Xem tất cả camp', to: '/camps' }}
        />

        <VisualReveal delay={70}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {camps.map((camp, index) => (
              <PackageCard
                key={camp.id}
                title={camp.title}
                descriptor={camp.duration}
                meta={camp.date}
                image={camp.image}
                eyebrow={camp.destinationName}
                mood=""
                to={`/camps/${camp.id}`}
                cta="Xem camp"
                active={activeIndex === index}
                onHover={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </VisualReveal>
      </div>
    </section>
  );
}

function ExperienceFlowSection() {
  const itineraryItems = [
    { step: '01', title: 'Đến nơi', description: 'Check-in, nhận trang phục camp và briefing kỹ thuật cùng coach.', image: CAMP_IMAGES.roomStay },
    { step: '02', title: 'Brick làm quen địa hình', description: 'Cảm nhận đường, gió và kiểm tra thiết bị với buổi đạp nhẹ ven biển.', image: CAMP_IMAGES.groupRide },
    { step: '03', title: 'Buổi brick chính', description: 'Thực dượt race simulation với đầy đủ professional support và tiếp tế.', image: CAMP_IMAGES.raceDay },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f4f7ff] py-14 text-slate-950 md:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_84%_18%,rgba(4,237,247,0.06),transparent_22%),radial-gradient(circle_at_16%_82%,rgba(44,74,206,0.10),transparent_22%)] opacity-70" />

      <div className="relative mx-auto max-w-[1460px] px-6 md:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Chi tiết"
          title="Lịch trình hoạt động."
          description="Thiết kế chuẩn bị cho những giải đấu quan trọng nhất của bạn."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {itineraryItems.map((item, index) => (
            <VisualReveal key={item.step} delay={index * 70}>
              <div className="group rounded-[20px] bg-white/70 p-3 pb-5 transition-all duration-400 hover:-translate-y-1 hover:bg-white hover:shadow-[0_12px_40px_rgba(15,23,42,0.08)]">
                <div className="relative h-[220px] overflow-hidden rounded-[16px]">
                  <ImageWithFallback src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[11px] font-bold text-[#2C4ACE] shadow-sm backdrop-blur-sm">
                    {item.step}
                  </div>
                </div>
                <div className="mt-4 px-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2C4ACE]/60">{`Nhịp ${item.step}`}</p>
                  <h3 className="mt-2 text-[20px] font-semibold tracking-[-0.04em] text-slate-950">{item.title}</h3>
                  <p className="mt-2 max-w-[28ch] text-[13px] leading-6 text-slate-600">{item.description}</p>
                </div>
              </div>
            </VisualReveal>
          ))}
        </div>
      </div>
    </section>
  );
}


function MemoriesSection() {
  return (
    <section className="bg-white px-6 py-14 text-slate-950 md:px-8 md:py-20 lg:px-10">
      <div className="mx-auto max-w-[1360px]">
        <SectionHeader
          eyebrow="Ký ức"
          title="Những chuyến đi đã qua."
          description="Ảnh và câu chuyện thật từ các camp trước."
          action={{ label: 'Xem stories', to: '/stories' }}
        />

        <VisualReveal>
          <Link to="/stories" className="group relative block min-h-[520px] md:min-h-[640px] overflow-hidden rounded-[32px] md:rounded-[48px] shadow-[0_32px_80px_rgba(15,23,42,0.12)]">
            <ImageWithFallback src={CAMP_IMAGES.memoryOne} alt="Bàu Trắng Stories" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" loading="lazy" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,16,34,0)_40%,rgba(10,16,34,0.88)_100%)]" />

            <div className="relative z-10 flex min-h-[520px] md:min-h-[640px] flex-col p-8 md:p-12 lg:p-14">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                Athlete Story
              </div>

              <div className="mt-auto max-w-[620px]">
                <h3 className="text-[clamp(1.8rem,4.2vw,3.2rem)] font-bold leading-[1.04] tracking-[-0.04em] text-white">
                  Bàu Trắng: Cuối tuần tập dượt chuẩn bị thi đấu.
                </h3>
                <div className="mt-6 flex items-center gap-4">
                  <div className="h-11 w-11 rounded-full bg-white/20 ring-2 ring-white/20" />
                  <div>
                    <p className="text-[15px] font-semibold text-white">Athlete Gopeaks</p>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">Triathlete</p>
                  </div>
                </div>
                <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  Xem story
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          </Link>
        </VisualReveal>
      </div>
    </section>
  );
}

function IncludedSection() {
  const customIncluded = [
    { title: 'Nơi lưu trú', description: 'Gần route tập, yên tĩnh và tiện nghi.', icon: MapPin },
    { title: 'Dinh dưỡng', description: 'Thiết kế riêng cho athlete vận động mạnh.', icon: Users },
    { title: 'Workshop', description: 'Chia sẻ kỹ thuật từ coach chuyên môn.', icon: Star },
    { title: 'Setup route tập', description: 'Đảm bảo route an toàn, đúng target race.', icon: ShieldCheck },
    { title: 'Hậu cần', description: 'Xe support, nước và tiếp tế suốt buổi tập.', icon: Clock },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-14 text-slate-950 md:py-20 lg:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_14%,rgba(4,237,247,0.04),transparent_24%)]" />
      <div className="relative mx-auto max-w-[1460px] px-6 md:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Tiện ích"
          title="Chi phí trọn gói bao gồm."
          description="Dòng chảy chuẩn bị mượt mà, không cần lo thêm gì khi đến camp."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {customIncluded.map((item, index) => (
            <VisualReveal key={item.title} delay={index * 70}>
              <div className="group h-full rounded-[24px] border border-slate-100 bg-slate-50/50 p-6 transition-all duration-300 hover:border-white hover:bg-white hover:shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-white text-[#2C4ACE] shadow-sm transition-colors duration-300 group-hover:bg-[#2C4ACE] group-hover:text-white">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-[18px] font-semibold leading-[1.2] tracking-[-0.02em] text-slate-950">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-slate-500">{item.description}</p>
              </div>
            </VisualReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTASection() {
  return (
    <section className="bg-white py-10 text-slate-950 md:py-14">
      <VisualReveal>
        <div className="relative mx-auto min-h-[72svh] overflow-hidden rounded-[40px] md:rounded-[60px] max-w-[1460px]">
          <ImageWithFallback src={finalCtaContent.image} alt={finalCtaContent.title} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(10,16,34,0.18),rgba(44,74,206,0.38))]" />

          <div className="relative z-10 flex min-h-[72svh] items-center justify-center p-6 text-center md:p-10 lg:p-12">
            <div className="max-w-[820px]">
              <div className="mb-6 flex justify-center">
                <GlowPill>{finalCtaContent.eyebrow}</GlowPill>
              </div>

              <h2 className="text-[clamp(2.4rem,6vw,4.8rem)] font-bold leading-[1] tracking-[-0.05em] text-white">
                {finalCtaContent.title}
              </h2>
              <p className="mt-6 mx-auto max-w-xl text-[16px] leading-7 text-white/86">
                {finalCtaContent.description}
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link to={finalCtaContent.primary.to} className="inline-flex">
                  <GlowButton className="min-w-[180px]">
                    {finalCtaContent.primary.label}
                    <ArrowIcon />
                  </GlowButton>
                </Link>
                <Link to={finalCtaContent.secondary.to} className="inline-flex">
                  <GlowButton light className="min-w-[180px]">
                    {finalCtaContent.secondary.label}
                    <ArrowIcon />
                  </GlowButton>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </VisualReveal>
    </section>
  );
}

function QuickFactsBar() {
  const facts = [
    { icon: MapPin, label: 'Điểm đến trước', text: 'Biển, route và nhịp ở được nhìn cùng nhau.', to: '/destinations' },
    { icon: Calendar, label: 'Camp chọn lọc', text: 'Lịch ngắn, nhịp gọn và đủ sâu để đáng đi.', to: '/camps' },
    { icon: Users, label: 'Nhóm giới hạn', text: 'Ít người hơn, support chắc hơn và dễ kết nối hơn.', to: '/coaches' },
  ];

  return (
    <section className="bg-[#f4f7ff] px-6 pb-4 text-slate-950 md:px-8 lg:px-10">
      <Reveal>
        <div className="mx-auto grid max-w-[1460px] gap-4 py-6 md:grid-cols-3">
          {facts.map((fact) => (
            <Link
              key={fact.label}
              to={fact.to}
              className="group flex items-start gap-3.5 rounded-[16px] border border-transparent bg-white/50 p-4 transition-all duration-300 hover:border-slate-200/80 hover:bg-white hover:shadow-[0_6px_20px_rgba(15,23,42,0.06)]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#eef2ff] text-[#2C4ACE] transition-colors duration-300 group-hover:bg-[#2C4ACE] group-hover:text-white">
                <fact.icon className="h-4 w-4" />
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">{fact.label}</div>
                <div className="mt-1 text-sm text-slate-600">{fact.text}</div>
              </div>
            </Link>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export default function TrainingCampHub() {
  usePageSEO(
    'Race-cation Việt Nam | Training camp triathlon, đạp xe và du lịch thể thao Gopeaks',
    'Khám phá race-cation của Gopeaks: training camp triathlon, bơi biển, đạp xe và trải nghiệm du lịch thể thao tại những điểm đến đẹp ở Việt Nam.',
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f7ff] text-slate-950">
      <style>{`
      `}</style>

      <CampNavigation />
      <Hero />
      <PartnerSection />
      <FeaturedPackagesSection />
      <ExperienceFlowSection />
      <MemoriesSection />
      <IncludedSection />
      <DestinationsGridSection />
      <FinalCTASection />
      <CampFooter />
      <ChatBubble />
    </div>
  );
}

function PartnerSection() {
  const mainPartners = [
    { name: 'Main partner 1', logo: 'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775639236/Gopeaks_Logo-21_pnglgu.png' },
    { name: 'Main partner 2', logo: 'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775639235/Gopeaks_Logo-22_gqq9xg.png' },
    { name: 'Main partner 3', logo: 'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775790419/event-vietnam-festrival-2025-organizer-logo_ptvhld.png' },
  ];

  const teamPartners = [
    { name: 'Team partner 1', logo: 'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775639235/Gopeaks_Logo-24_kejnuh.png' },
    { name: 'Team partner 2', logo: 'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775639235/Gopeaks_Logo-25_fducjk.png' },
    { name: 'Team partner 3', logo: 'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775639235/Gopeaks_Logo-28_dowzys.png' },
    { name: 'Team partner 4', logo: 'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775639235/Gopeaks_Logo-26_h5xjvc.png' },
    { name: 'Team partner 5', logo: 'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775639236/Gopeaks_Logo-31_eh5duq.png' },
    { name: 'Team partner 6', logo: 'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775639236/Gopeaks_Logo-29_anjiuv.png', scale: 1.16 },
    { name: 'Team partner 7', logo: 'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775639236/Gopeaks_Logo-30_mfkpts.png', scale: 1.16 },
    { name: 'AN Applied', logo: 'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775722336/AN_Applied_Logo_June_2025_zy35jk.avif' },
  ];

  return (
    <section className="bg-white py-10 text-slate-950 md:py-14">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-[760px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-400">Sponsors</p>
            <h2 className="mt-3 max-w-[11ch] text-[clamp(2rem,8vw,4.2rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-slate-950" style={{ textWrap: 'balance' as any }}>
              Đồng hành cùng Gopeaks.
            </h2>
          </div>
        </Reveal>

        <Reveal delay={100} className="mt-10">
          <div className="border border-slate-200 bg-white">
            <div className="border-b border-slate-200 px-5 py-4 md:px-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-950">Main partners</p>
            </div>

            <div className="grid grid-cols-1 border-b border-slate-200 md:grid-cols-3">
              {mainPartners.map((p, i) => (
                <div key={i} className={i > 0 ? 'border-t border-slate-200 md:border-l md:border-t-0' : ''}>
                  <div className="group relative overflow-hidden border border-slate-200 bg-white min-h-[220px] md:min-h-[260px]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(4,237,247,0.10),transparent_42%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="relative flex items-center justify-center px-6 min-h-[220px] py-12 md:min-h-[260px]">
                      <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
                        <img
                          src={p.logo}
                          alt={p.name}
                          className="absolute inset-0 m-auto h-auto w-full object-contain transition-all duration-500 group-hover:scale-[1.02] group-hover:opacity-0 max-h-[108px] md:max-h-[132px]"
                          loading="lazy"
                          style={{ filter: 'grayscale(1) brightness(0.22) contrast(1.1)', opacity: 0.82 }}
                        />
                        <img
                          src={p.logo}
                          alt={p.name}
                          className="relative h-auto w-full object-contain transition-all duration-500 group-hover:scale-[1.02] group-hover:opacity-100 max-h-[108px] md:max-h-[132px]"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-b border-slate-200 px-5 py-4 md:px-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-950">All team partners</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4">
              {teamPartners.map((p, i) => {
                const isSecondCol = i % 2 !== 0;
                const isNotFirstRowOnMobile = i >= 2;
                const isNotFirstRowOnDesktop = i >= 4;

                return (
                  <div key={i} className={`
                    ${isSecondCol ? 'border-l border-slate-200' : ''} 
                    ${isNotFirstRowOnMobile ? 'border-t border-slate-200' : ''}
                    md:border-l md:border-slate-200
                    ${isNotFirstRowOnDesktop ? 'md:border-t' : 'md:border-t-0'}
                  `}>
                    <div className="group relative overflow-hidden border border-slate-200 bg-white min-h-[160px] md:min-h-[176px]">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(4,237,247,0.10),transparent_42%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <div className="relative flex items-center justify-center px-6 min-h-[160px] py-8 md:min-h-[176px]">
                        <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
                          <img
                            src={p.logo}
                            alt={p.name}
                            className="absolute inset-0 m-auto h-auto w-full object-contain transition-all duration-500 group-hover:scale-[1.02] group-hover:opacity-0 max-h-[58px] md:max-h-[68px]"
                            loading="lazy"
                            style={{ filter: 'grayscale(1) brightness(0.22) contrast(1.1)', opacity: 0.82, transform: `scale(${p.scale || 1})` }}
                          />
                          <img
                            src={p.logo}
                            alt={p.name}
                            className="relative h-auto w-full object-contain transition-all duration-500 group-hover:scale-[1.02] group-hover:opacity-100 max-h-[58px] md:max-h-[68px]"
                            loading="lazy"
                            style={{ transform: `scale(${p.scale || 1})` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="col-span-2 grid grid-cols-3 border-t border-slate-200 md:col-span-4 md:grid-cols-3">
                <div className="flex min-h-[112px] items-center justify-center border-r border-slate-200 px-4 py-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">More partners soon</div>
                <div className="flex min-h-[112px] items-center justify-center border-r border-slate-200 px-4 py-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">Brand collabs</div>
                <div className="flex min-h-[112px] items-center justify-center px-4 py-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">Community support</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
