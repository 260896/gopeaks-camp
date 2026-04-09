import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowRight,
  BarChart3,
  Brain,
  ChevronLeft,
  ChevronRight,
  MapPin,
  ShieldCheck,
  Trophy,
} from 'lucide-react';

import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { ChatBubble } from '../components/ChatBubble';
import { cn } from '../components/ui/utils';

// Shared component
const SectionShell = memo(function SectionShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn('mx-auto max-w-7xl px-6', className)}>{children}</div>;
});

const overviewItems = [
  { title: 'Kiến thức', description: 'Training, nutrition, recovery và performance.', to: '/knowledge' },
  { title: 'Huấn luyện viên', description: 'Coach theo đúng discipline và mục tiêu.', to: '/coaches' },
  { title: 'Dịch vụ', description: 'Coaching, data, dinh dưỡng và recovery.', to: '/services' },
  { title: 'Đánh giá', description: 'Kết quả thật từ cộng đồng GoPeaks.', to: '/testimonials' },
];

const pathways = [
  {
    eyebrow: 'Programs',
    title: 'Bắt đầu từ chương trình',
    description: 'Xem trước lộ trình theo discipline.',
    bullets: ['Running', 'Cycling', 'Triathlon', 'Swimming'],
    primary: { label: 'Xem chương trình', to: '/programs' },
    secondary: { label: 'Xem dịch vụ', to: '/services' },
    image:
      'https://images.unsplash.com/photo-1730251446354-bc3570752717?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600',
  },
  {
    eyebrow: 'Coaches',
    title: 'Bắt đầu từ huấn luyện viên',
    description: 'Khi bạn cần định hướng cá nhân hóa rõ hơn.',
    bullets: ['Bơi', 'Đạp', 'Chạy', 'Dinh dưỡng'],
    primary: { label: 'Gặp huấn luyện viên', to: '/coaches' },
    secondary: { label: 'Xem đánh giá', to: '/testimonials' },
    image:
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600',
  },
];

const whyProofs = [
  { title: 'Số hóa toàn bộ hành trình', description: 'Theo dõi, phân tích và điều chỉnh bằng dữ liệu thực tế.', icon: Brain },
  { title: 'Chuẩn quốc tế', description: 'World Triathlon, TrainingPeaks và USA Triathlon.', icon: Trophy },
  { title: 'Toàn diện hơn', description: 'Thể chất, tinh thần và hiệu suất dài hạn.', icon: ShieldCheck },
];

const PRIMARY_BLUE = '#3b62ff';

const CERTIFICATE_IMAGES = [
  'https://res.cloudinary.com/dxai5ztql/image/upload/v1773737834/5_cnveal.jpg',
  'https://res.cloudinary.com/dxai5ztql/image/upload/v1773737834/6_ikgli1.jpg',
  'https://res.cloudinary.com/dxai5ztql/image/upload/v1773737834/1_ldoyty.jpg',
  'https://res.cloudinary.com/dxai5ztql/image/upload/v1773737834/4_u30xgp.jpg',
  'https://res.cloudinary.com/dxai5ztql/image/upload/v1773737834/3_xpnoqm.jpg',
  'https://res.cloudinary.com/dxai5ztql/image/upload/v1773737836/2_keewax.jpg',
] as const;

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

type Coach = (typeof COACHES)[number];

const services = [
  {
    title: 'Phân tích hiệu suất',
    description: 'Đọc training load và tối ưu quyết định.',
    image:
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400',
  },
  {
    title: 'Dinh dưỡng hiệu suất',
    description: 'Đồng bộ với lịch tập và race plan.',
    image:
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400',
  },
  {
    title: 'Recovery tối ưu',
    description: 'Ngủ, hồi phục và duy trì phong độ.',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400',
  },
];

function SectionEyebrow({ children, light = false }) {
  return (
    <p className={`mb-2 text-[10px] font-semibold uppercase tracking-[0.28em] ${light ? 'text-black/38' : 'text-white/38'}`}>
      {children}
    </p>
  );
}

function SectionHeader({ eyebrow, title, cta, light = false }) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <SectionEyebrow light={light}>{eyebrow}</SectionEyebrow>
        <h2
          className={`${light ? 'text-black' : 'text-white'} text-[30px] leading-[1.02] tracking-tight md:text-[38px]`}
          style={{ fontWeight: 700 }}
        >
          {title}
        </h2>
      </div>
      {cta ? (
        <Link
          to={cta.to}
          className={`inline-flex items-center gap-2 self-start rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
            light ? 'border border-black/12 bg-black text-white hover:bg-black/85' : 'border border-white/14 bg-white/8 text-white hover:bg-white/12'
          }`}
        >
          {cta.label}
          <ArrowRight className="h-4 w-4" />
        </Link>
      ) : null}
    </div>
  );
}

function OverviewSection() {
  return (
    <section className="bg-[#f5f6f8] py-[64px] md:py-[80px]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow light>GOPEAKS OVERVIEW</SectionEyebrow>
          <h2 className="text-[30px] leading-[1.02] tracking-tight text-black md:text-[38px]" style={{ fontWeight: 700 }}>
            Toàn bộ hệ GoPeaks.
          </h2>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {overviewItems.map((item) => (
            <Link
              key={item.title}
              to={item.to}
              className="group rounded-[26px] border border-black/8 bg-white p-5 shadow-[0_16px_40px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,0.08)]"
            >
              <h3 className="text-[24px] leading-tight tracking-tight text-black" style={{ fontWeight: 700 }}>
                {item.title}
              </h3>
              <p className="mt-2 text-[15px] leading-7 text-black/58">{item.description}</p>
              <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-black">
                Mở
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function PathwaysSection() {
  return (
    <section className="bg-[#0d1118] py-[64px] md:py-[80px]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>CHOOSE YOUR PATH</SectionEyebrow>
          <h2 className="text-[30px] leading-[1.02] tracking-tight text-white md:text-[38px]" style={{ fontWeight: 700 }}>
            Chọn cách bắt đầu.
          </h2>
        </div>
        <div className="mt-8 grid gap-5">
          {pathways.map((path) => (
            <div
              key={path.title}
              className="grid overflow-hidden rounded-[30px] border border-white/8 bg-white shadow-[0_18px_60px_rgba(0,0,0,0.18)] md:grid-cols-[1.05fr_0.95fr]"
            >
              <div className="flex items-center p-7 md:p-8">
                <div className="max-w-xl">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-black/38">{path.eyebrow}</p>
                  <h3 className="text-[30px] leading-[1.02] tracking-tight text-black md:text-[36px]" style={{ fontWeight: 700 }}>
                    {path.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-7 text-black/60">{path.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {path.bullets.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-black/10 bg-black/[0.03] px-4 py-2 text-sm font-medium text-black/58"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      to={path.primary.to}
                      className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/85"
                    >
                      {path.primary.label}
                    </Link>
                    <Link
                      to={path.secondary.to}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-black/68 transition-colors hover:text-black"
                    >
                      {path.secondary.label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="relative h-[250px] overflow-hidden md:h-[300px]">
                <img src={path.image} alt={path.title} className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyGoPeaksSection() {
  return (
    <section className="bg-white py-[64px] md:py-[80px]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[30px] border border-black/8 bg-[#f7f8fa] p-6 md:p-8">
            <SectionEyebrow light>WHY GOPEAKS</SectionEyebrow>
            <h2 className="max-w-3xl text-[30px] leading-[1.02] tracking-tight text-black md:text-[38px]" style={{ fontWeight: 700 }}>
              Khoa học. Số hóa. Cá nhân hóa.
            </h2>
            <div className="mt-6 grid gap-4">
              {whyProofs.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex gap-4 rounded-[22px] border border-black/8 bg-white p-5 shadow-[0_12px_30px_rgba(0,0,0,0.04)]"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-black text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-[20px] tracking-tight text-black" style={{ fontWeight: 700 }}>
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[15px] leading-7 text-black/58">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="overflow-hidden rounded-[30px] border border-black/8 bg-black shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
            <div className="relative h-full min-h-[520px] overflow-hidden">
              <video autoPlay muted loop playsInline className="h-full w-full object-cover">
                <source src="https://videos.pexels.com/video-files/3195650/3195650-hd_1920_1080_25fps.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-black/46" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <SectionEyebrow>DIGITALIZED COACHING</SectionEyebrow>
                <h3 className="max-w-xl text-[30px] leading-[1.02] tracking-tight text-white md:text-[38px]" style={{ fontWeight: 700 }}>
                  Dữ liệu thật. Chuẩn quốc tế.
                </h3>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {['World Triathlon', 'TrainingPeaks', 'USA Triathlon'].map((item) => (
                    <div
                      key={item}
                      className="rounded-[18px] border border-white/10 bg-white/10 px-3 py-4 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-white/86 backdrop-blur-sm"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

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

function CoachesFeatureSection() {
  return <FeaturedCoachCarousel />;
}

function ServicesVisualSection() {
  return (
    <section className="bg-white py-[64px] md:py-[80px]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <Link
            to="/services"
            className="group overflow-hidden rounded-[28px] border border-black/8 bg-[#0f131b] shadow-[0_18px_60px_rgba(0,0,0,0.08)]"
          >
            <div className="grid h-full md:grid-cols-[1fr_1.05fr]">
              <div className="flex items-center p-6 md:p-8">
                <div className="max-w-xl">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-black">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <h3 className="text-[30px] leading-[1.02] tracking-tight text-white md:text-[38px]" style={{ fontWeight: 700 }}>
                    Coaching bằng dữ liệu.
                  </h3>
                  <p className="mt-3 text-[15px] leading-7 text-white/68">
                    Training plan, điều chỉnh phase và phản hồi sát với mục tiêu thật.
                  </p>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#a9bcff]">
                    Khám phá dịch vụ
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
              <div className="relative min-h-[260px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600"
                  alt="Coaching service"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:bg-gradient-to-l md:from-transparent md:to-black/10" />
              </div>
            </div>
          </Link>
          <div className="grid gap-5">
            {services.map((item) => (
              <Link
                key={item.title}
                to="/services"
                className="group grid overflow-hidden rounded-[24px] border border-black/8 bg-[#f7f8fa] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(0,0,0,0.08)] md:grid-cols-[180px_1fr]"
              >
                <div className="relative min-h-[160px] overflow-hidden">
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <h3 className="text-[24px] leading-tight tracking-tight text-black" style={{ fontWeight: 700 }}>
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-7 text-black/58">{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCtaSection() {
  return (
    <section className="relative isolate overflow-hidden bg-black py-[64px] md:py-[84px]">
      <div className="absolute inset-0 bg-black">
        <video autoPlay muted loop playsInline className="h-full w-full object-cover">
          <source src="https://videos.pexels.com/video-files/855828/855828-hd_1920_1080_25fps.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="absolute inset-0 bg-black/58" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <SectionEyebrow>NEXT STEP</SectionEyebrow>
        <h2 className="text-[34px] leading-[1.02] tracking-tight text-white md:text-[46px]" style={{ fontWeight: 700 }}>
          Ready when you are.
        </h2>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/contact"
            className="edge-glow-btn inline-flex min-w-[220px] items-center justify-center rounded-full bg-[#3b62ff] px-8 py-4 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(59,98,255,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2a4dd9]"
          >
            Nhận tư vấn
          </Link>
          <Link
            to="/coaches"
            className="inline-flex min-w-[220px] items-center justify-center rounded-full border border-white/14 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-300 hover:bg-white/14"
          >
            Xem huấn luyện viên
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black">
          <video autoPlay loop muted playsInline className="absolute inset-0 h-full w-full object-cover">
            <source
              src="https://res.cloudinary.com/dxai5ztql/video/upload/v1773331380/001_HP-HERO-Desktop_us-ca_1400x837_06_1mb-H264_v9_wljecv.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-black" />
          <div className="relative z-10 max-w-3xl px-6 text-center">
            <p className="mb-3 text-xs font-normal uppercase tracking-widest text-white/80">Cơ hội cuối cùng</p>
            <h1 className="mb-4 text-4xl font-semibold leading-tight text-white md:text-5xl lg:text-6xl">
              Bắt đầu hành trình của bạn với GoPeaks
            </h1>
            <p className="mb-6 text-base font-normal text-white/85 md:text-lg">Huấn luyện chuyên nghiệp. Kết quả thực sự.</p>
            <Link
              to="/programs"
              className="edge-glow-btn inline-block rounded-full bg-[#3b62ff] px-8 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2a4dd9]"
            >
              Khám phá ngay
            </Link>
          </div>
        </section>

        <OverviewSection />
        <PathwaysSection />
        <WhyGoPeaksSection />
        <CoachesFeatureSection />
        <ServicesVisualSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <ChatBubble />
    </div>
  );
}