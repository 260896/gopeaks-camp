'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from '../../lib/nextNavigation';
import { ArrowRight } from 'lucide-react';

import { ImageWithFallback } from '../figma/ImageWithFallback';

export const BRAND = '#2C4ACE';
export const BRAND_DARK = '#162E97';
export const BRAND_CYAN = '#04EDF7';
export const BRAND_SOFT = '#5B74D6';
export const PAGE_CONTAINER_CLASS = 'mx-auto w-full max-w-[1460px] px-6 lg:px-10';

function useInView<T extends HTMLElement>(threshold = 0.16, rootMargin = '0px 0px -8% 0px') {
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
  }, [rootMargin, threshold]);

  return { ref, inView };
}

export function Reveal({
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
        transform: inView ? 'translate3d(0,0,0)' : 'translate3d(0,24px,0)',
        transition: `opacity 700ms ease ${delay}ms, transform 900ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export function VisualReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.1, '0px 0px -6% 0px');

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translate3d(0,0,0) scale(1)' : 'translate3d(0,34px,0) scale(0.98)',
        transition: `opacity 900ms cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 1000ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export function PageContainer({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`${PAGE_CONTAINER_CLASS} ${className}`}>{children}</div>;
}

export function DataPill({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] backdrop-blur-sm ${
        light
          ? 'border-white/22 bg-white/10 text-white/76'
          : 'border-slate-200/70 bg-white/94 text-slate-500'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${light ? 'bg-[#59E7F3]' : 'bg-[#4C64CC]'}`} />
      {children}
    </span>
  );
}

export function PrimaryButton({
  onClick,
  children,
  light = false,
  className = '',
}: {
  onClick: (e: React.MouseEvent) => void;
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  const background = light ? '#ffffff' : `linear-gradient(135deg, ${BRAND_SOFT} 0%, ${BRAND} 52%, ${BRAND_DARK} 100%)`;
  const color = light ? '#0f172a' : '#ffffff';
  const shadow = light ? '0 8px 18px rgba(255,255,255,0.18)' : '0 12px 28px rgba(44,74,206,0.18)';

  return (
    <button
      onClick={onClick}
      className={`edge-glow-btn edge-glow-ready inline-flex rounded-full p-[1.5px] transition-all duration-300 ${className}`}
      style={{ boxShadow: shadow }}
    >
      <span
        className="edge-glow-btn__inner inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
        style={{ background, color }}
      >
        {children}
        <ArrowRight className="h-4 w-4" />
      </span>
    </button>
  );
}

export function PrimaryLinkButton({
  to,
  children,
  light = false,
  className = '',
}: {
  to: string;
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  const background = light ? '#ffffff' : `linear-gradient(135deg, ${BRAND_SOFT} 0%, ${BRAND} 52%, ${BRAND_DARK} 100%)`;
  const color = light ? '#0f172a' : '#ffffff';
  const shadow = light ? '0 8px 18px rgba(255,255,255,0.18)' : '0 12px 28px rgba(44,74,206,0.18)';

  return (
    <Link
      to={to}
      className={`edge-glow-btn edge-glow-ready inline-flex rounded-full p-[1.5px] transition-all duration-300 ${className}`}
      style={{ boxShadow: shadow }}
    >
      <span
        className="edge-glow-btn__inner inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
        style={{ background, color }}
      >
        {children}
        <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  );
}

export function SecondaryLinkButton({
  to,
  children,
  light = false,
}: {
  to: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center rounded-full border px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
        light
          ? 'border-white/26 bg-white/10 text-white/86 hover:border-white/34 hover:bg-white/14'
          : 'border-slate-200/80 bg-white/82 text-slate-700 hover:border-slate-300/80 hover:bg-white'
      }`}
    >
      {children}
    </Link>
  );
}

export function SectionHeading({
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
  action?: {
    label: string;
    to: string;
  };
}) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[760px]">
          <p
            className={`text-[11px] font-semibold uppercase tracking-[0.26em] ${
              invert ? 'text-white/58' : 'text-slate-500'
            }`}
          >
            {eyebrow}
          </p>
          <h2
            className={`mt-3 text-[clamp(1.8rem,3.8vw,3.1rem)] leading-[1.02] tracking-tight ${
              invert ? 'text-white' : 'text-slate-950'
            }`}
            style={{ fontWeight: 700 }}
          >
            {title}
          </h2>
          {description ? (
            <p
              className={`mt-4 max-w-xl text-[14px] leading-6 ${
                invert ? 'text-white/68' : 'text-slate-600'
              }`}
            >
              {description}
            </p>
          ) : null}
        </div>

        {action ? (
          <Link
            to={action.to}
            className={`inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3 ${
              invert ? 'text-white/82 hover:text-white' : 'text-slate-700 hover:text-[#2C4ACE]'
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

export function GlassCard({
  children,
  className = '',
  hover = true,
  as: Component = 'div',
  ...rest
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  as?: any;
  [key: string]: any;
}) {
  return (
    <Component
      className={`group rounded-[20px] border border-slate-200/70 bg-[rgba(255,255,255,0.78)] p-6 shadow-[0_2px_16px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.72)] backdrop-blur-xl ${
        hover
          ? 'transition-all duration-300 hover:-translate-y-1 hover:border-slate-200/85 hover:bg-[rgba(255,255,255,0.9)] hover:shadow-[0_16px_42px_rgba(15,23,42,0.07),inset_0_1px_0_rgba(255,255,255,0.82)]'
          : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function MetricStrip({
  items,
  invert = false,
}: {
  items: Array<{ label: string; value: string }>;
  invert?: boolean;
}) {
  return (
    <div
      className={`grid gap-y-6 sm:grid-cols-2 lg:grid-cols-4 ${
        invert
          ? 'border-t border-white/16 pt-6 md:pt-8'
          : 'border-t border-slate-200 pt-6 md:pt-8'
      }`}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className={`min-h-[72px] px-1 sm:px-4 lg:px-5 ${
            invert
              ? 'border-white/0 sm:border-l sm:border-white/14 first:sm:border-l-0'
              : 'border-slate-0 sm:border-l sm:border-slate-200 first:sm:border-l-0'
          }`}
        >
          <div
            className={`text-[1.85rem] leading-none tracking-tight ${
              invert ? 'text-white' : 'text-slate-950'
            }`}
            style={{ fontWeight: 700 }}
          >
            {item.value}
          </div>
          <p className={`mt-2 text-[12px] ${invert ? 'text-white/64' : 'text-slate-500'}`}>{item.label}</p>
        </div>
      ))}
    </div>
  );
}

export function EditorialLinkCard({
  to,
  image,
  alt,
  eyebrow,
  title,
  description,
  meta,
  className = '',
}: {
  to: string;
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  description: string;
  meta?: string;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={`group relative flex flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] ${className}`}
    >
      <ImageWithFallback
        src={image}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.05)_0%,rgba(7,17,31,0.12)_28%,rgba(7,17,31,0.82)_100%)]" />
      <div className="relative z-10 flex flex-1 flex-col p-6 md:p-7">
        <div className="flex items-start justify-between gap-3">
          <DataPill light>{eyebrow}</DataPill>
          {meta ? <span className="text-[11px] font-medium text-white/72">{meta}</span> : null}
        </div>
        <div className="mt-auto max-w-xl">
          <h3 className="text-[clamp(1.6rem,3vw,2.8rem)] leading-[1.02] tracking-tight text-white" style={{ fontWeight: 700 }}>
            {title}
          </h3>
          <p className="mt-4 max-w-lg text-[15px] leading-7 text-white/74">{description}</p>
          <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#b9f6fb] transition-all duration-300 group-hover:gap-3">
            Khám phá thêm
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  chips = [],
  metrics = [],
  primaryAction,
  secondaryAction,
  compact = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  image: string;
  chips?: string[];
  metrics?: Array<{ label: string; value: string }>;
  primaryAction?: { label: string; to?: string; onClick?: (e: React.MouseEvent) => void };
  secondaryAction?: { label: string; to: string };
  compact?: boolean;
}) {
  return (
    <section className={`relative flex flex-col justify-end overflow-hidden text-white ${compact ? 'min-h-[60svh] pt-28' : 'min-h-[72svh] pt-28'}`}>
      <div className="absolute inset-0">
        <ImageWithFallback src={image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,10,22,0.28)_0%,rgba(5,10,22,0.32)_38%,rgba(5,10,22,0.84)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_22%,rgba(4,237,247,0.08),transparent_22%)]" />
      </div>

      <PageContainer className="relative z-10 pb-16 lg:pb-20">
        <Reveal>
          <DataPill light>{eyebrow}</DataPill>

          <h1
            className={`mt-6 text-[clamp(2.6rem,5.6vw,5.4rem)] leading-[0.95] tracking-tight text-white ${compact ? 'max-w-[13ch]' : 'max-w-[12ch]'}`}
            style={{ fontWeight: 700 }}
          >
            {title}
          </h1>

          <p className="mt-5 max-w-2xl text-[16px] leading-7 text-white/72">{description}</p>

          {chips.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-2.5">
              {chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-[12px] text-white/82 backdrop-blur-sm"
                >
                  {chip}
                </span>
              ))}
            </div>
          ) : null}

          {(primaryAction || secondaryAction) ? (
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              {primaryAction?.to ? (
                <PrimaryLinkButton to={primaryAction.to}>{primaryAction.label}</PrimaryLinkButton>
              ) : primaryAction?.onClick ? (
                <PrimaryButton onClick={primaryAction.onClick}>{primaryAction.label}</PrimaryButton>
              ) : null}
              {secondaryAction ? <SecondaryLinkButton to={secondaryAction.to} light>{secondaryAction.label}</SecondaryLinkButton> : null}
            </div>
          ) : null}
        </Reveal>

        {metrics.length > 0 ? (
          <div className="mt-10">
            <MetricStrip items={metrics} invert />
          </div>
        ) : null}
      </PageContainer>
    </section>
  );
}
