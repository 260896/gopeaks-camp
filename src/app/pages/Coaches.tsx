import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { ChatBubble } from '../components/ChatBubble';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from 'lucide-react';

/* ──────────────────────────────────────────────────────────────
   BRAND
────────────────────────────────────────────────────────────── */
const PRIMARY_BLUE = '#3b62ff';
const PAGE_FONT = "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif";

/* Direct MP4 for native <video> */
const HERO_VIDEO_URL =
  'https://videos.pexels.com/video-files/12166434/12166434-hd_1920_1080_30fps.mp4';
const CTA_VIDEO_URL =
  'https://videos.pexels.com/video-files/3125907/3125907-hd_1920_1080_25fps.mp4';

const HERO_FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1920&q=80&auto=format&fit=crop';

/* ──────────────────────────────────────────────────────────────
   ASSETS
────────────────────────────────────────────────────────────── */
const CERTIFICATE_IMAGES = [
  'https://res.cloudinary.com/dxai5ztql/image/upload/v1773737834/5_cnveal.jpg',
  'https://res.cloudinary.com/dxai5ztql/image/upload/v1773737834/6_ikgli1.jpg',
  'https://res.cloudinary.com/dxai5ztql/image/upload/v1773737834/1_ldoyty.jpg',
  'https://res.cloudinary.com/dxai5ztql/image/upload/v1773737834/4_u30xgp.jpg',
  'https://res.cloudinary.com/dxai5ztql/image/upload/v1773737834/3_xpnoqm.jpg',
  'https://res.cloudinary.com/dxai5ztql/image/upload/v1773737836/2_keewax.jpg',
] as const;

const LOGO_IMAGES = [
  {
    src: 'https://res.cloudinary.com/dxai5ztql/image/upload/v1773737963/2_Logo_TDH_CMYK_white_egkbab.png',
    alt: 'TDH logo',
  },
  {
    src: 'https://res.cloudinary.com/dxai5ztql/image/upload/v1773738023/logo-footer_g22f9m.png',
    alt: 'Footer logo',
  },
  {
    src: 'https://res.cloudinary.com/dxai5ztql/image/upload/v1773738069/WHITE_LOGO-24_mwfzx6.png',
    alt: 'White logo 24',
  },
  {
    src: 'https://res.cloudinary.com/dxai5ztql/image/upload/v1773738143/logo_white-04_f9bd64ca-bd58-4302-adca-f51f2c304b8e_pjfsf7.avif',
    alt: 'White logo 04',
  },
  {
    src: 'https://res.cloudinary.com/dxai5ztql/image/upload/v1773738141/d_b_logo_agzpon.jpg',
    alt: 'DB logo',
  },
] as const;

/* ──────────────────────────────────────────────────────────────
   DATA
────────────────────────────────────────────────────────────── */
const COACHES = [
  {
    id: 'nicholas-chase',
    name: 'Nicholas Chase',
    role: 'Head Coach - Pro Triathlete',
    location: 'Hà Nội, Việt Nam',
    image: 'https://images.unsplash.com/photo-1552533406-9b4d6ea08df6?w=1200&q=80',
    imagePosition: 'center top',
    disciplines: ['Bơi', 'Đạp', 'Chạy'],
    certifications: ['USAT Level 2', 'TrainingPeaks', 'Ironman Certified'],
    certificateImages: [
      CERTIFICATE_IMAGES[0],
      CERTIFICATE_IMAGES[1],
      CERTIFICATE_IMAGES[2],
    ],
    experience: '15 năm',
    rating: 4.9,
    students: 120,
    excerpt:
      'Chuyên gia huấn luyện Ironman với hơn 15 năm kinh nghiệm, đã giúp hơn 120 VĐV hoàn thành mục tiêu từ Olympic Distance đến Ironman Full.',
    featured: true,
    verified: true,
    successRate: 94,
    bestFor: 'Ironman / sức bền dài',
  },
  {
    id: 'pham-duc',
    name: 'Phạm Minh Đức',
    role: 'Swim Coach - Former National Swimmer',
    location: 'Hà Nội, Việt Nam',
    image: 'https://images.unsplash.com/photo-1721096702258-e693f8977a83?w=1200&q=80',
    imagePosition: 'center center',
    disciplines: ['Bơi', 'Technique'],
    certifications: ['ASCA Level 4', 'Total Immersion', 'SwimSmooth'],
    certificateImages: [
      CERTIFICATE_IMAGES[3],
      CERTIFICATE_IMAGES[4],
      CERTIFICATE_IMAGES[5],
    ],
    experience: '18 năm',
    rating: 5.0,
    students: 150,
    excerpt:
      'Cựu VĐV bơi quốc gia và HCV SEA Games, chuyên cải thiện kỹ thuật và tốc độ cho VĐV Triathlon mọi cấp độ.',
    featured: true,
    verified: true,
    successRate: 97,
    bestFor: 'Technique / pace bơi',
  },
  {
    id: 'tran-le',
    name: 'Trần Thị Lê',
    role: 'Running Coach & Nutrition Expert',
    location: 'Đà Nẵng, Việt Nam',
    image: 'https://images.unsplash.com/photo-1680024433473-3a526907d7a5?w=1200&q=80',
    imagePosition: 'center center',
    disciplines: ['Chạy', 'Dinh dưỡng'],
    certifications: ['RRCA Certified', 'Sports Nutrition', 'Marathon Coach'],
    certificateImages: [
      CERTIFICATE_IMAGES[1],
      CERTIFICATE_IMAGES[2],
      CERTIFICATE_IMAGES[4],
    ],
    experience: '10 năm',
    rating: 4.9,
    students: 85,
    excerpt:
      'Chuyên gia chạy marathon và dinh dưỡng thể thao, giúp VĐV cải thiện thành tích và duy trì sức khỏe lâu dài.',
    featured: true,
    verified: true,
    successRate: 91,
    bestFor: 'Marathon / race build',
  },
  {
    id: 'kim-oanh',
    name: 'Lê Kim Oanh',
    role: 'Nutrition & Recovery Specialist',
    location: 'Hà Nội, Việt Nam',
    image: 'https://images.unsplash.com/photo-1649345946706-afbf86eee046?w=1200&q=80',
    imagePosition: 'center top',
    disciplines: ['Dinh dưỡng', 'Phục hồi'],
    certifications: ['Sports Dietitian', 'NASM', 'Recovery Coach'],
    certificateImages: [
      CERTIFICATE_IMAGES[0],
      CERTIFICATE_IMAGES[3],
      CERTIFICATE_IMAGES[5],
    ],
    experience: '9 năm',
    rating: 4.9,
    students: 110,
    excerpt:
      'Chuyên gia dinh dưỡng thể thao và phục hồi với bằng tiến sĩ, tối ưu hóa năng lượng và khôi phục cho VĐV chuyên nghiệp.',
    featured: true,
    verified: true,
    successRate: 96,
    bestFor: 'Recovery / fuel strategy',
  },
  {
    id: 'minh-nguyen',
    name: 'Nguyễn Văn Minh',
    role: 'Cycling Coach & Performance Analyst',
    location: 'TP.HCM, Việt Nam',
    image: 'https://images.unsplash.com/photo-1719652345881-04da3ffb9167?w=1200&q=80',
    imagePosition: 'center center',
    disciplines: ['Đạp', 'Performance'],
    certifications: ['USA Cycling L2', 'TrainingPeaks', 'Power Analysis'],
    certificateImages: [
      CERTIFICATE_IMAGES[2],
      CERTIFICATE_IMAGES[4],
      CERTIFICATE_IMAGES[5],
    ],
    experience: '12 năm',
    rating: 4.8,
    students: 95,
    excerpt:
      'Chuyên gia phân tích công suất và tối ưu hiệu suất cho xe đạp, từng là VĐV quốc gia và nhà vô địch quốc gia 2019.',
    featured: false,
    verified: true,
    successRate: 89,
    bestFor: 'FTP / power analysis',
  },
  {
    id: 'hoang-anh',
    name: 'Hoàng Anh Tuấn',
    role: 'Endurance & Mental Coach',
    location: 'TP.HCM, Việt Nam',
    image: 'https://images.unsplash.com/photo-1773289337904-c8b3e110b9f1?w=1200&q=80',
    imagePosition: 'center center',
    disciplines: ['Endurance', 'Mental'],
    certifications: ['USAT Level 2', 'Mental Performance', 'Recovery Specialist'],
    certificateImages: [
      CERTIFICATE_IMAGES[0],
      CERTIFICATE_IMAGES[1],
      CERTIFICATE_IMAGES[3],
    ],
    experience: '14 năm',
    rating: 4.8,
    students: 78,
    excerpt:
      'Chuyên gia huấn luyện sức bền và tâm lý thể thao, giúp VĐV vượt qua giới hạn bản thân và xây dựng mindset chiến thắng.',
    featured: false,
    verified: false,
    successRate: 88,
    bestFor: 'Mindset / nền tảng bền bỉ',
  },
] as const;

const FEATURED_COACHES = COACHES.filter((coach) => coach.featured);

const DISCIPLINE_FILTERS = [
  'Tất cả',
  'Bơi',
  'Đạp',
  'Chạy',
  'Dinh dưỡng',
  'Mental',
  'Endurance',
] as const;

const STATS = [
  { value: 600, suffix: '+', label: 'VĐV được huấn luyện' },
  { value: 12, suffix: '', label: 'HLV quốc tế' },
  { value: 92, suffix: '%', label: 'Đạt mục tiêu đề ra' },
  { value: 5, suffix: '+', label: 'Năm đồng hành' },
] as const;

const HERO_PROOFS = [
  '12 HLV quốc tế',
  '600+ VĐV đã đồng hành',
  'Tư vấn 1:1 theo mục tiêu',
] as const;

type Coach = (typeof COACHES)[number];
type DisciplineFilter = (typeof DISCIPLINE_FILTERS)[number];

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

/* ──────────────────────────────────────────────────────────────
   SHARED
────────────────────────────────────────────────────────────── */
const SectionShell = memo(function SectionShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn('mx-auto max-w-7xl px-6', className)}>{children}</div>;
});

const PremiumButton = memo(function PremiumButton({
  to,
  children,
  secondary = false,
  className,
}: {
  to: string;
  children: React.ReactNode;
  secondary?: boolean;
  className?: string;
}) {
  if (secondary) {
    return (
      <Link
        to={to}
        className={cn(
          'inline-flex items-center justify-center rounded-full border px-6 py-3.5 text-sm font-semibold',
          'transform-gpu will-change-transform transition-all duration-500 ease-out',
          'hover:-translate-y-1.5 hover:scale-[1.02]',
          'border-white/15 bg-white/6 text-white backdrop-blur-md hover:bg-white/10',
          className,
        )}
      >
        {children}
      </Link>
    );
  }

  return (
    <Link
      to={to}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white',
        'transform-gpu will-change-transform transition-all duration-500 ease-out',
        'hover:-translate-y-1.5 hover:scale-[1.03]',
        className,
      )}
      style={{
        background: PRIMARY_BLUE,
        boxShadow: '0 14px 30px rgba(59,98,255,0.28), 0 4px 12px rgba(59,98,255,0.14)',
      }}
    >
      {children}
    </Link>
  );
});

const SubtleProofChip = memo(function SubtleProofChip({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/72 backdrop-blur-md md:text-[13px]">
      {children}
    </div>
  );
});

/* ──────────────────────────────────────────────────────────────
   HERO
────────────────────────────────────────────────────────────── */
const HeroSection = memo(function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playAttempt = async () => {
      try {
        video.muted = true;
        video.defaultMuted = true;
        video.playsInline = true;
        await video.play();
      } catch {
        /* ignore autoplay errors */
      }
    };

    playAttempt();
  }, []);

  return (
    <section className="relative overflow-hidden bg-black pb-12 pt-24 text-white md:pb-14">
      <div className="absolute inset-0">
        <img
          src={HERO_FALLBACK_IMAGE}
          alt="GoPeaks hero background"
          className="h-full w-full object-cover opacity-18"
        />

        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover opacity-82"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={HERO_FALLBACK_IMAGE}
        >
          <source src={HERO_VIDEO_URL} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,98,255,0.14),transparent_28%)]" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/8 via-black/16 to-black/28" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.28)_0%,rgba(0,0,0,0.14)_36%,rgba(0,0,0,0.08)_58%,rgba(0,0,0,0.14)_100%)]" />
      </div>

      <SectionShell className="relative z-10 pt-8">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-white/56">
            Đội ngũ chuyên gia
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-[1.02] tracking-tight md:text-6xl">
            Huấn luyện viên
            <br />
            <span className="text-white/72">dẫn dắt hiệu suất thật.</span>
          </h1>

          <p className="mb-3 max-w-2xl text-base leading-relaxed text-white/84 md:text-lg">
            Chọn HLV theo mục tiêu thi đấu, nền tảng thể lực và phong cách tập luyện của bạn.
          </p>

          <p className="mb-8 max-w-2xl text-base leading-relaxed text-white/68 md:text-lg">
            Được đào tạo bài bản, chứng nhận quốc tế và giàu kinh nghiệm thực chiến để đồng hành cùng bạn lâu dài.
          </p>

          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <PremiumButton to="/contact">Tư vấn miễn phí</PremiumButton>
            <PremiumButton to="/programs" secondary>
              Xem chương trình
            </PremiumButton>
            <Link
              to="#coach-grid"
              className="text-sm font-semibold text-white/74 transition-colors duration-300 hover:text-white"
            >
              Xem toàn bộ HLV
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {HERO_PROOFS.map((item) => (
              <SubtleProofChip key={item}>{item}</SubtleProofChip>
            ))}
          </div>
        </div>
      </SectionShell>
    </section>
  );
});

/* ──────────────────────────────────────────────────────────────
   LOGO BAR
────────────────────────────────────────────────────────────── */
const PartnerBar = memo(function PartnerBar() {
  const logos = [...LOGO_IMAGES, ...LOGO_IMAGES, ...LOGO_IMAGES];

  return (
    <section className="bg-black py-1.5 md:py-2">
      <SectionShell>
        <div className="relative overflow-hidden rounded-[24px] border border-white/6 bg-black/60 py-1.5 backdrop-blur-sm">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-black/60 via-black/40 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,98,255,0.05),transparent_62%)]" />

          <div className="relative overflow-hidden">
            <div
              className="flex min-w-max items-center gap-5 px-3 opacity-84"
              style={{ animation: 'gopeaks-logo-marquee 24s linear infinite' }}
            >
              {logos.map((logo, index) => (
                <div
                  key={`${logo.alt}-${index}`}
                  className="flex h-9 items-center justify-center rounded-full border border-white/8 bg-white/[0.02] px-4 backdrop-blur-sm"
                  style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)' }}
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="h-4 w-auto object-contain opacity-90 brightness-110"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>

      <style>{`
        @keyframes gopeaks-logo-marquee {
          from { transform: translate3d(0,0,0); }
          to { transform: translate3d(-33.333%,0,0); }
        }
      `}</style>
    </section>
  );
});

/* ──────────────────────────────────────────────────────────────
   STATS
────────────────────────────────────────────────────────────── */
const StatCounter = memo(function StatCounter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const [displayValue, setDisplayValue] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let started = false;

    const startAnimation = () => {
      if (started) return;
      started = true;

      const duration = 1400;
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = easeOutCubic(progress);
        setDisplayValue(Math.round(value * eased));

        if (progress < 1) {
          frameRef.current = requestAnimationFrame(tick);
        }
      };

      frameRef.current = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [value]);

  return (
    <div
      ref={ref}
      className="group text-center transform-gpu will-change-transform transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.03]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="mb-2 text-[2.6rem] font-bold leading-none tracking-[-0.04em] text-gray-950 md:text-[4rem]"
        style={{
          textShadow: hovered ? '0 12px 24px rgba(59,98,255,0.10)' : 'none',
        }}
      >
        {displayValue}
        {suffix}
      </div>

      <div className="mx-auto max-w-[180px] text-sm leading-snug text-gray-500 md:text-[15px]">
        {label}
      </div>

      <div
        className="mx-auto mt-4 h-[3px] rounded-full transition-all duration-500 ease-out"
        style={{
          width: hovered ? 76 : 44,
          background: PRIMARY_BLUE,
          opacity: hovered ? 1 : 0.65,
        }}
      />
    </div>
  );
});

const StatsStrip = memo(function StatsStrip() {
  return (
    <section className="border-b border-gray-100 bg-white py-12 md:py-14">
      <SectionShell>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {STATS.map((stat) => (
            <StatCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </SectionShell>
    </section>
  );
});

/* ──────────────────────────────────────────────────────────────
   FEATURED CAROUSEL
────────────────────────────────────────────────────────────── */
const MetricText = memo(function MetricText({
  value,
  label,
  blue = false,
}: {
  value: string;
  label: string;
  blue?: boolean;
}) {
  return (
    <div>
      <div
        className="text-2xl font-bold tracking-tight"
        style={{ color: blue ? PRIMARY_BLUE : '#111827' }}
      >
        {value}
      </div>
      <div className="mt-0.5 text-xs text-gray-400">{label}</div>
    </div>
  );
});

const Divider = memo(function Divider() {
  return <div className="hidden h-10 w-px bg-gray-200 sm:block" />;
});

const CertificatePreviewStrip = memo(function CertificatePreviewStrip({
  images,
}: {
  images: readonly string[];
}) {
  return (
    <div className="mt-3 md:mt-4">
      <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-400">
        Certificates
      </div>

      <div className="grid grid-cols-3 gap-3">
        {images.slice(0, 3).map((src, index) => (
          <div
            key={`${src}-${index}`}
            className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
            style={{ boxShadow: '0 6px 16px rgba(15,23,42,0.04)' }}
          >
            <img
              src={src}
              alt={`Certificate preview ${index + 1}`}
              className="h-[104px] w-full object-cover md:h-[108px]"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
});

const FeaturedCoachSlide = memo(function FeaturedCoachSlide({
  coach,
  active,
}: {
  coach: Coach;
  active: boolean;
}) {
  return (
    <article
      aria-hidden={!active}
      className={cn(
        'absolute inset-0 transform-gpu will-change-transform transition-all duration-700 ease-out',
        active
          ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none translate-y-4 scale-[0.985] opacity-0',
      )}
    >
      <div
        className="grid h-full overflow-hidden rounded-[30px] border border-white/60 bg-white md:grid-cols-5"
        style={{
          boxShadow:
            '0 28px 64px rgba(15,23,42,0.08), 0 10px 24px rgba(15,23,42,0.05), inset 0 1px 0 rgba(255,255,255,0.8)',
          background: 'linear-gradient(135deg, #fafbff 0%, #f4f6ff 100%)',
        }}
      >
        <div className="relative min-h-[360px] overflow-hidden md:col-span-2 md:min-h-[760px]">
          <img
            src={coach.image}
            alt={coach.name}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: coach.imagePosition }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/14 via-black/0 to-transparent" />

          <div className="absolute left-5 top-5 flex items-center gap-2">
            {coach.featured && (
              <span
                className="rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white"
                style={{ background: PRIMARY_BLUE }}
              >
                Featured
              </span>
            )}
          </div>
        </div>

        <div className="flex min-h-full flex-col justify-start p-7 md:col-span-3 md:p-10">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {coach.verified && (
              <span
                className="rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em]"
                style={{
                  background: '#eef2ff',
                  color: PRIMARY_BLUE,
                  border: '1px solid rgba(59,98,255,0.16)',
                }}
              >
                Verified
              </span>
            )}

            <span className="rounded-full border border-[#dbe4ff] bg-[#f4f7ff] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#3b62ff]">
              Best for · {coach.bestFor}
            </span>

            {coach.disciplines.map((item) => (
              <span
                key={item}
                className="rounded-full bg-gray-100 px-2.5 py-1.5 text-xs font-medium text-gray-600"
              >
                {item}
              </span>
            ))}
          </div>

          <h2 className="mb-1 text-3xl font-bold tracking-tight text-gray-950 md:text-5xl">
            {coach.name}
          </h2>
          <p className="mb-3 text-lg text-gray-500">{coach.role}</p>

          <div className="mb-5 flex items-center gap-1.5 text-sm text-gray-400">
            <MapPin className="h-3.5 w-3.5" />
            <span>{coach.location}</span>
          </div>

          <p className="mb-6 max-w-2xl text-base leading-relaxed text-gray-700 md:text-lg">
            {coach.excerpt}
          </p>

          <div className="mb-6 flex flex-wrap items-center gap-5 border-b border-gray-200 pb-6">
            <MetricText value={coach.experience} label="Kinh nghiệm" />
            <Divider />
            <MetricText value={String(coach.students)} label="VĐV" />
            <Divider />
            <MetricText value={`${coach.successRate}%`} label="Hoàn thành MĐ" blue />
            <Divider />
            <MetricText value={String(coach.rating)} label="Đánh giá" />
          </div>

          <div className="mb-2 flex flex-wrap gap-2">
            {coach.certifications.slice(0, 3).map((cert) => (
              <span
                key={cert}
                className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600"
              >
                {cert}
              </span>
            ))}
          </div>

          <CertificatePreviewStrip images={coach.certificateImages} />

          <div className="mt-5 flex flex-wrap items-center gap-3 pb-1">
            <Link
              to={`/coaches/${coach.id}`}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transform-gpu will-change-transform transition-all duration-500 ease-out hover:-translate-y-1.5 hover:scale-[1.03]"
              style={{
                background: PRIMARY_BLUE,
                boxShadow: '0 12px 28px rgba(59,98,255,0.24), 0 2px 8px rgba(59,98,255,0.14)',
              }}
            >
              Xem hồ sơ
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transform-gpu will-change-transform transition-all duration-500 ease-out hover:-translate-y-1.5 hover:scale-[1.02] hover:border-gray-400 hover:bg-gray-50"
            >
              Tư vấn ngay
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
});

const SideGhostArrow = memo(function SideGhostArrow({
  direction,
  onClick,
}: {
  direction: 'left' | 'right';
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={direction === 'left' ? 'Trước' : 'Tiếp'}
      onClick={onClick}
      className={cn(
        'absolute top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full',
        'text-gray-400/70 backdrop-blur-sm transition-all duration-300 ease-out md:flex',
        'hover:bg-white/60 hover:text-[#3b62ff]',
        direction === 'left' ? 'left-3' : 'right-3',
      )}
    >
      {direction === 'left' ? (
        <ChevronLeft className="h-5 w-5" />
      ) : (
        <ChevronRight className="h-5 w-5" />
      )}
    </button>
  );
});

const FeaturedCoachCarousel = memo(function FeaturedCoachCarousel() {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const dragStartX = useRef<number | null>(null);
  const dragDeltaX = useRef(0);

  const total = FEATURED_COACHES.length;

  const stop = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  }, []);

  const start = useCallback(() => {
    stop();
    timerRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 6000);
  }, [stop, total]);

  const goTo = useCallback(
    (nextIndex: number) => {
      setIndex(nextIndex);
      start();
    },
    [start],
  );

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + total) % total);
    start();
  }, [start, total]);

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % total);
    start();
  }, [start, total]);

  const handlePointerDown = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = event.clientX;
    dragDeltaX.current = 0;
  }, []);

  const handlePointerMove = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    dragDeltaX.current = event.clientX - dragStartX.current;
  }, []);

  const handlePointerEnd = useCallback(() => {
    const threshold = 56;

    if (dragStartX.current !== null) {
      if (dragDeltaX.current > threshold) goPrev();
      else if (dragDeltaX.current < -threshold) goNext();
    }

    dragStartX.current = null;
    dragDeltaX.current = 0;
  }, [goNext, goPrev]);

  useEffect(() => {
    start();
    return stop;
  }, [start, stop]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') goPrev();
      if (event.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev]);

  return (
    <section className="bg-white py-16 md:py-18" aria-label="Huấn luyện viên nổi bật">
      <SectionShell>
        <div
          className="relative"
          onMouseEnter={stop}
          onMouseLeave={start}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onPointerLeave={handlePointerEnd}
        >
          <SideGhostArrow direction="left" onClick={goPrev} />
          <SideGhostArrow direction="right" onClick={goNext} />


          <div className="relative min-h-[1110px] touch-pan-y select-none md:min-h-[760px]">
            {FEATURED_COACHES.map((coach, i) => (
              <FeaturedCoachSlide key={coach.id} coach={coach} active={i === index} />
            ))}
          </div>

          <div className="mt-5 flex items-center justify-center gap-2" role="tablist">
            {FEATURED_COACHES.map((coach, i) => (
              <button
                key={coach.id}
                role="tab"
                aria-selected={i === index}
                aria-label={`Xem ${coach.name}`}
                onClick={() => goTo(i)}
                className="rounded-full transition-all duration-300 ease-out focus:outline-none"
                style={{
                  height: 6,
                  width: i === index ? 28 : 6,
                  background: i === index ? PRIMARY_BLUE : '#d1d5db',
                  boxShadow: i === index ? '0 0 0 4px rgba(59,98,255,0.10)' : 'none',
                }}
              />
            ))}
          </div>
        </div>
      </SectionShell>
    </section>
  );
});

/* ──────────────────────────────────────────────────────────────
   FILTER
────────────────────────────────────────────────────────────── */
const FilterBar = memo(function FilterBar({
  discipline,
  setDiscipline,
}: {
  discipline: DisciplineFilter;
  setDiscipline: (value: DisciplineFilter) => void;
}) {
  return (
    <section className="sticky top-0 z-40 border-b border-gray-100 bg-white/94 shadow-[0_8px_24px_rgba(15,23,42,0.04)] backdrop-blur-xl">
      <SectionShell>
        <div className="flex justify-center py-5">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 md:gap-x-8">
            {DISCIPLINE_FILTERS.map((item) => {
              const active = discipline === item;

              return (
                <button
                  key={item}
                  onClick={() => setDiscipline(item)}
                  aria-pressed={active}
                  className={cn(
                    'relative rounded-full px-3 py-2 text-[15px] font-medium whitespace-nowrap transition-all duration-300 ease-out',
                    active
                      ? 'bg-[#f4f7ff] text-gray-950 shadow-[inset_0_0_0_1px_rgba(59,98,255,0.12)]'
                      : 'text-gray-400 hover:text-gray-700',
                  )}
                >
                  {item}
                  <span
                    className="absolute bottom-0 left-1/2 h-[2.5px] -translate-x-1/2 rounded-full transition-all duration-300 ease-out"
                    style={{
                      width: active ? '58%' : '0%',
                      background: PRIMARY_BLUE,
                      opacity: active ? 1 : 0,
                    }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </SectionShell>
    </section>
  );
});

/* ──────────────────────────────────────────────────────────────
   COACH CARDS
────────────────────────────────────────────────────────────── */
const CoachMedia = memo(function CoachMedia({
  coach,
  className,
}: {
  coach: Coach;
  className?: string;
}) {
  return (
    <div className={cn('relative overflow-hidden bg-gray-100', className)}>
      <img
        src={coach.image}
        alt={coach.name}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        style={{ objectPosition: coach.imagePosition }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/58 via-black/8 to-transparent" />

      <div className="absolute left-4 top-4 flex items-center gap-2">
        {coach.featured && (
          <span
            className="rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white"
            style={{ background: PRIMARY_BLUE }}
          >
            Featured
          </span>
        )}
      </div>

      {coach.verified && (
        <div className="absolute right-4 top-4">
          <span
            className="rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em]"
            style={{ background: 'rgba(255,255,255,0.95)', color: PRIMARY_BLUE }}
          >
            Verified
          </span>
        </div>
      )}
    </div>
  );
});

const CoachCard = memo(function CoachCard({ coach }: { coach: Coach }) {
  return (
    <Link to={`/coaches/${coach.id}`} className="group block transform-gpu will-change-transform">
      <article
        className={cn(
          'glass-card overflow-hidden rounded-[28px]',
          'transform-gpu will-change-transform transition-all duration-500 ease-out',
          'hover:-translate-y-2 hover:scale-[1.015]',
          'hover:border-[#3b62ff]/35',
        )}
      >
        <CoachMedia coach={coach} className="h-[360px]" />

        <div className="flex h-full flex-col p-6 md:p-7">
          <div className="mb-3 flex flex-wrap gap-1.5">
            <span className="rounded-full border border-[#dbe4ff] bg-[#f4f7ff] px-2.5 py-1 text-[11px] font-semibold text-[#3b62ff]">
              {coach.bestFor}
            </span>

            {coach.disciplines.map((disc) => (
              <span
                key={disc}
                className="rounded-full bg-[#f3f6ff] px-2.5 py-1 text-xs font-medium"
                style={{ color: PRIMARY_BLUE }}
              >
                {disc}
              </span>
            ))}
          </div>

          <h3
            className="mb-1 font-bold tracking-tight text-gray-950 transition-colors duration-300 group-hover:text-[#3b62ff]"
            style={{ fontSize: 'clamp(1.5rem, 1.4rem + 0.3vw, 2rem)' }}
          >
            {coach.name}
          </h3>

          <p className="mb-3 text-sm text-gray-500">{coach.role}</p>

          <p className="mb-3 text-sm leading-relaxed text-gray-600">
            Phù hợp cho người muốn tập trung vào <span className="font-semibold text-gray-900">{coach.bestFor}</span>.
          </p>

          <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
            <span>{coach.experience}</span>
            <span>{coach.rating}</span>
            <span>{coach.students} VĐV</span>
          </div>

          <div className="mb-4 rounded-2xl border border-[#dbe4ff] bg-[#eef3ff] p-3.5">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2f4fd8]">
              Certifications
            </p>
            <div className="flex flex-wrap gap-2">
              {coach.certifications.map((cert) => (
                <span
                  key={cert}
                  className="rounded-xl border border-[#cfdcff] bg-white px-3 py-1.5 text-xs font-semibold text-[#1f3cae]"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-5">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[10px] text-gray-400">Tỷ lệ thành công</span>
              <span className="text-[10px] font-semibold" style={{ color: PRIMARY_BLUE }}>
                {coach.successRate}%
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{ width: `${coach.successRate}%`, background: PRIMARY_BLUE }}
              />
            </div>
          </div>

          <div className="mt-auto flex items-center gap-2 text-sm font-semibold text-gray-900 transition-colors duration-300 group-hover:text-[#3b62ff]">
            <span>Xem hồ sơ</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </div>
      </article>
    </Link>
  );
});

const EmptyState = memo(function EmptyState() {
  return (
    <div className="py-24 text-center">
      <p className="text-lg text-gray-500">Không tìm thấy HLV phù hợp. Hãy thử mục khác.</p>
    </div>
  );
});

const CoachesGrid = memo(function CoachesGrid({
  coaches,
}: {
  coaches: readonly Coach[];
}) {
  if (!coaches.length) return <EmptyState />;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {coaches.map((coach) => (
        <CoachCard key={coach.id} coach={coach} />
      ))}
    </div>
  );
});

/* ──────────────────────────────────────────────────────────────
   VIDEO CTA
────────────────────────────────────────────────────────────── */
const VideoCTASection = memo(function VideoCTASection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playAttempt = async () => {
      try {
        video.muted = true;
        video.defaultMuted = true;
        video.playsInline = true;
        await video.play();
      } catch {
        /* ignore autoplay errors */
      }
    };

    playAttempt();
  }, []);

  return (
    <section className="relative overflow-hidden bg-black py-28 text-white">
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          src={CTA_VIDEO_URL}
          className="h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
        <div className="absolute inset-0 bg-black/30" />

        <div
          className="pointer-events-none absolute left-0 right-0 top-0"
          style={{
            height: 160,
            background:
              'linear-gradient(180deg, rgba(17,18,20,1) 0%, rgba(17,18,20,0.82) 32%, rgba(0,0,0,0) 100%)',
          }}
        />

        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0"
          style={{
            height: 160,
            background:
              'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(17,18,20,0.82) 70%, rgba(17,18,20,1) 100%)',
          }}
        />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,98,255,0.16),transparent_34%)]" />
      </div>

      <SectionShell className="relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
            GoPeaks Matching
          </p>

          <h2 className="mb-6 text-3xl font-bold leading-tight tracking-tight md:text-5xl">
            Tìm huấn luyện viên
            <br />
            phù hợp với bạn
          </h2>

          <p className="mx-auto mb-8 max-w-2xl text-base text-white/72 md:text-lg">
            Chia sẻ mục tiêu, nền tảng hiện tại và phong cách tập luyện của bạn. GoPeaks sẽ giúp bạn kết nối với HLV phù hợp nhất để bắt đầu hành trình hiệu quả hơn.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <PremiumButton to="/contact">Nhận tư vấn miễn phí</PremiumButton>
            <PremiumButton to="/programs" secondary>
              Xem các chương trình
            </PremiumButton>
          </div>

          <p className="mt-5 text-xs text-white/40">
            Miễn phí tư vấn • Cá nhân hóa theo mục tiêu • Không áp lực đăng ký
          </p>
        </div>
      </SectionShell>
    </section>
  );
});

/* ──────────────────────────────────────────────────────────────
   PAGE
────────────────────────────────────────────────────────────── */
export default function Coaches() {
  const [discipline, setDiscipline] = useState<DisciplineFilter>('Tất cả');

  const filteredCoaches = useMemo(() => {
    if (discipline === 'Tất cả') return COACHES;
    return COACHES.filter((coach) => coach.disciplines.includes(discipline));
  }, [discipline]);

  const handleDiscipline = useCallback((value: DisciplineFilter) => {
    setDiscipline(value);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900" style={{ fontFamily: PAGE_FONT }}>
      <Navigation />

      <main>
        <HeroSection />
        <PartnerBar />
        <StatsStrip />
        <FeaturedCoachCarousel />

        <FilterBar discipline={discipline} setDiscipline={handleDiscipline} />

        <section id="coach-grid" className="bg-gray-50 py-16">
          <SectionShell>
            <CoachesGrid coaches={filteredCoaches} />
          </SectionShell>
        </section>

        <VideoCTASection />
      </main>

      <Footer />
      <ChatBubble />
    </div>
  );
}