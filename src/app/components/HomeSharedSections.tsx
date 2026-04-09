import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ChevronRight, MapPin, Play, Star } from 'lucide-react';
import type {
  CoachPreviewItem,
  ContactQuickItem,
  KnowledgePreviewItem,
  MetricItem,
  OverviewItem,
  PathwayItem,
  PrincipleItem,
  ProgramPreviewItem,
  ServicePreviewItem,
  TestimonialPreviewItem,
} from '../data/homeContent';

export function SectionEyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`mb-2.5 text-xs font-semibold uppercase tracking-[0.22em] ${
        light ? 'text-black/45' : 'text-white/40'
      }`}
    >
      {children}
    </p>
  );
}

export function MetricGrid({ items }: { items: MetricItem[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-[26px] border border-white/8 bg-white/[0.04] px-5 py-5 text-center"
        >
          <div className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{item.value}</div>
          <div className="mt-2 text-sm text-white/58">{item.label}</div>
        </div>
      ))}
    </div>
  );
}

export function OverviewCardGrid({ items }: { items: OverviewItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.title}
            to={item.to}
            className="group rounded-[28px] border border-black/8 bg-white p-6 shadow-[0_14px_36px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_56px_rgba(0,0,0,0.09)]"
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-black/5 text-black">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="text-[22px] tracking-tight text-black" style={{ fontWeight: 700 }}>
              {item.title}
            </h3>
            <p className="mt-3 min-h-[88px] leading-7 text-black/62">{item.description}</p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-black">
              Khám phá
              <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function PathwayStack({ items }: { items: PathwayItem[] }) {
  return (
    <div className="space-y-8">
      {items.map((path) => (
        <div
          key={path.title}
          className="grid overflow-hidden rounded-[34px] border border-white/8 bg-white md:grid-cols-2"
        >
          <div className="flex items-center p-8 md:p-12">
            <div className="max-w-lg">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-black/45">
                {path.eyebrow}
              </p>
              <h3 className="text-[28px] tracking-tight text-black md:text-[34px]" style={{ fontWeight: 700 }}>
                {path.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-black/66">{path.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {path.bullets.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-black/10 bg-black/[0.03] px-4 py-2 text-sm font-medium text-black/65"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to={path.ctaPrimary.to}
                  className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/85"
                >
                  {path.ctaPrimary.label}
                </Link>
                <Link
                  to={path.ctaSecondary.to}
                  className="inline-flex items-center justify-center rounded-full border border-black/12 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-black/[0.04]"
                >
                  {path.ctaSecondary.label}
                </Link>
              </div>
            </div>
          </div>

          <div className="relative min-h-[320px] md:min-h-[420px]">
            <img src={path.image} alt={path.title} className="h-full w-full object-cover" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function PrincipleGrid({ items }: { items: PrincipleItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title}
            className="rounded-[30px] border border-black/8 bg-[#f7f8fa] p-7 shadow-[0_18px_50px_rgba(0,0,0,0.05)]"
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-white">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="text-2xl tracking-tight text-black" style={{ fontWeight: 700 }}>
              {item.title}
            </h3>
            <p className="mt-4 leading-7 text-black/64">{item.description}</p>
          </div>
        );
      })}
    </div>
  );
}

export function CoachPreviewGrid({ items }: { items: CoachPreviewItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {items.map((coach) => (
        <div
          key={coach.id}
          className="overflow-hidden rounded-[30px] border border-white/8 bg-white/[0.04] shadow-[0_18px_60px_rgba(0,0,0,0.24)]"
        >
          <div className="relative aspect-[4/4.3] overflow-hidden">
            <img src={coach.image} alt={coach.name} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
          </div>
          <div className="p-6">
            <h3 className="text-2xl tracking-tight text-white" style={{ fontWeight: 700 }}>
              {coach.name}
            </h3>
            <p className="mt-1 text-white/58">{coach.role}</p>
            <div className="mt-3 inline-flex items-center gap-2 text-sm text-white/48">
              <MapPin className="h-4 w-4" />
              {coach.location}
            </div>
            <p className="mt-4 line-clamp-3 leading-7 text-white/62">{coach.excerpt}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {coach.disciplines.map((point) => (
                <span
                  key={point}
                  className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-xs font-medium text-white/66"
                >
                  {point}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ServicePreviewGrid({ items }: { items: ServicePreviewItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.title}
            to={item.to}
            className="group rounded-[28px] border border-black/8 bg-[#f7f8fa] p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_22px_60px_rgba(0,0,0,0.08)]"
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-white">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="text-[22px] tracking-tight text-black" style={{ fontWeight: 700 }}>
              {item.title}
            </h3>
            <p className="mt-3 min-h-[82px] leading-7 text-black/62">{item.description}</p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-black">
              Tìm hiểu thêm
              <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function KnowledgePreviewGrid({ items }: { items: KnowledgePreviewItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {items.map((card, idx) => (
        <Link
          key={card.title}
          to={card.to}
          className={`group overflow-hidden rounded-[30px] border border-white/8 bg-white/[0.04] ${
            idx == 0 ? 'lg:col-span-2' : ''
          }`}
        >
          <div className={`relative overflow-hidden ${idx === 0 ? 'aspect-[16/8]' : 'aspect-[4/4.5]'}`}>
            <img
              src={card.image}
              alt={card.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
          </div>
          <div className="p-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
              <Play className="h-3.5 w-3.5" />
              {card.meta}
            </div>
            <h3 className="mt-4 text-2xl tracking-tight text-white" style={{ fontWeight: 700 }}>
              {card.title}
            </h3>
            <p className="mt-3 leading-7 text-white/62">{card.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function TestimonialPreviewGrid({ items }: { items: TestimonialPreviewItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.name}
          className="rounded-[30px] border border-black/8 bg-white p-8 shadow-[0_18px_60px_rgba(0,0,0,0.06)]"
        >
          <div className="mb-5 flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-black text-black" />
            ))}
          </div>
          <p className="text-[22px] leading-[1.5] text-black/90 md:text-[26px]">“{item.quote}”</p>

          <div className="mt-8 flex items-center justify-between gap-4 border-t border-black/8 pt-6">
            <div>
              <h3 className="text-lg text-black" style={{ fontWeight: 700 }}>
                {item.name}
              </h3>
              <p className="text-sm text-black/55">{item.role}</p>
            </div>
            <div className="rounded-full border border-[#3b62ff]/25 bg-[#3b62ff]/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#3b62ff]">
              {item.result}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProgramPreviewGrid({ items }: { items: ProgramPreviewItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      {items.map((program) => (
        <Link
          key={program.title}
          to={program.to}
          className="group overflow-hidden rounded-[30px] border border-white/8 bg-white/[0.04] transition-all duration-300 hover:-translate-y-1"
        >
          <div className="relative aspect-[1/1.15] overflow-hidden">
            <img
              src={program.image}
              alt={program.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          </div>

          <div className="p-6">
            <h3 className="text-[22px] tracking-tight text-white" style={{ fontWeight: 700 }}>
              {program.title}
            </h3>
            <p className="mt-3 min-h-[66px] leading-7 text-white/62">{program.description}</p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#a9bcff]">
              Khám phá
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function ContactQuickGrid({ items }: { items: ContactQuickItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.title}
            href={item.href}
            className="rounded-[26px] border border-black/8 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition-transform duration-300 hover:-translate-y-0.5"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-white">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-black">{item.title}</h3>
            <p className="mt-2 text-black/68">{item.value}</p>
            <p className="mt-1 text-sm text-black/45">{item.sub}</p>
          </a>
        );
      })}
    </div>
  );
}
