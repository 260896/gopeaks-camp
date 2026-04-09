import { useEffect, useMemo, useRef, useState, useCallback, type CSSProperties, type ReactNode } from 'react';
import { Footer } from '../components/Footer';

const ASSETS = {
  heroVideo: 'https://videos.pexels.com/video-files/5789979/5789979-hd_1920_1080_30fps.mp4',
  heroPoster: 'https://a.storyblok.com/f/263970/3339x3787/7ac8948c99/z9a_8650.jpg/m/1600x0/filters%3Aquality%2885%29',
  manifesto: 'https://a.storyblok.com/f/263970/3921x2614/81bb3aa20a/tadej-manifesto-bn2.jpg/m/1600x0/filters%3Aquality%2885%29',
  road: 'https://a.storyblok.com/f/263970/3339x3787/7ac8948c99/z9a_8650.jpg/m/1600x0/filters%3Aquality%2885%29',
  allroad: 'https://a.storyblok.com/f/263970/4096x2731/9000f10932/allroad-bikes.jpeg/m/1600x0/filters%3Aquality%2885%29',
  gravel: 'https://a.storyblok.com/f/263970/4096x2391/b698129ed7/gravel-bikes.jpeg/m/1600x0/filters%3Aquality%2885%29',
  tt: 'https://a.storyblok.com/f/263970/2000x1319/e40698d79b/time-trial-bikes.jpeg/m/1600x0/filters%3Aquality%2885%29',
  cSeries: 'https://a.storyblok.com/f/263970/4096x2731/9000f10932/allroad-bikes.jpeg/m/1600x0/filters%3Aquality%2885%29',
  history: 'https://a.storyblok.com/f/263970/1120x1120/b965306256/colnago_history-11.png/m/1200x0/filters%3Aquality%2885%29',
  yellowBike: 'https://a.storyblok.com/f/263970/8192x5464/e2f06fd56e/bici-gialla-pogacar.jpeg/m/1600x0/filters%3Aquality%2885%29',
  showroom: 'https://a.storyblok.com/f/263970/2573x1716/396ad71dc7/processed-d01d42d9-356c-4272-aa0c-58fc52c96cd0.jpeg/m/1600x0/filters%3Aquality%2885%29',
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

type GlowButtonProps = {
  children: ReactNode;
  className?: string;
  light?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  glowActive?: boolean;
};

type GlowPillProps = {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  glowActive?: boolean;
};

type EditorialPanelProps = {
  image: string;
  alt: string;
  label?: string;
  title?: string;
  className?: string;
  titleClassName?: string;
  overlayClassName?: string;
  onOpen: (image: string, alt: string) => void;
};

type FullBleedFeatureProps = {
  image: string;
  alt: string;
  label?: string;
  title?: ReactNode;
  heightClassName?: string;
  overlayClassName?: string;
  onOpen: (image: string, alt: string) => void;
};

type ServiceCardProps = {
  title: string;
  number: string;
  image: string;
  description: string;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  onOpen: (image: string, alt: string) => void;
};

type ModalImage = {
  src: string;
  alt: string;
};

function ArrowIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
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

function useInView<T extends HTMLElement>(threshold = 0.18, rootMargin = '0px 0px -8% 0px') {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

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

function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translate3d(0,0,0)' : 'translate3d(0,28px,0)',
        transition: `opacity 700ms ease ${delay}ms, transform 950ms cubic-bezier(0.2, 1, 0.2, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function VisualReveal({ children, className = '', delay = 0 }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.12, '0px 0px -8% 0px');

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translate3d(0,0,0) scale(1)' : 'translate3d(0,40px,0) scale(0.97)',
        transition: `opacity 900ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 1100ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
}

function useElementProgress<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const node = ref.current;
        if (!node) return;

        const rect = node.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const raw = (viewportHeight - rect.top) / (viewportHeight + rect.height);
        const next = Math.max(0, Math.min(1, raw));
        setProgress(next);
      });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return { ref, progress };
}

function useViewportScroll() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let raf = 0;

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrollY(window.scrollY));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return scrollY;
}

function GlowButton({ children, className = '', light = false, onClick, type = 'button', glowActive = false }: GlowButtonProps) {
  const commonContent = (
    <>
      <span className={`pointer-events-none absolute inset-0 rounded-full transition-opacity duration-300 ${glowActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
        <span className="gradient-ring absolute inset-[-160%] rounded-full" />
      </span>
      <span
        className={`relative z-10 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-transform duration-300 group-hover:translate-y-[-1px] ${
          light ? 'bg-white text-black' : 'bg-[rgba(14,16,20,0.82)] text-white backdrop-blur-sm'
        }`}
      >
        {children}
      </span>
    </>
  );

  if (onClick) {
    return (
      <button
        type={type}
        onClick={onClick}
        className={`group relative inline-flex overflow-hidden rounded-full p-[1px] ${className}`}
      >
        {commonContent}
      </button>
    );
  }

  return (
    <div className={`group relative inline-flex overflow-hidden rounded-full p-[1px] ${className}`}>
      {commonContent}
    </div>
  );
}

function GlowPill({ children, className = '', onClick, glowActive = false }: GlowPillProps) {
  const commonContent = (
    <>
      <span className={`pointer-events-none absolute inset-0 rounded-full transition-opacity duration-300 ${glowActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
        <span className="gradient-ring absolute inset-[-170%] rounded-full" />
      </span>
      <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.24em] text-white/72 backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-[-1px] group-hover:text-white">
        <span className="h-1.5 w-1.5 rounded-full bg-[#04EDF7]" />
        {children}
      </span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`group relative inline-flex overflow-hidden rounded-full p-[1px] ${className}`}
      >
        {commonContent}
      </button>
    );
  }

  return (
    <div className={`group relative inline-flex overflow-hidden rounded-full p-[1px] ${className}`}>
      {commonContent}
    </div>
  );
}

function KaraokeRevealParagraph({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const { ref, progress } = useElementProgress<HTMLDivElement>();
  const words = useMemo(() => text.split(' '), [text]);
  const revealProgress = Math.max(0, Math.min(1, (progress - 0.08) / 0.72));

  return (
    <div ref={ref} className={className}>
      <p className="flex flex-wrap gap-x-[0.22em] gap-y-[0.06em] leading-[0.98]">
        {words.map((word, index) => {
          const wordStart = index / words.length;
          const wordEnd = (index + 1) / words.length;
          const local = Math.max(0, Math.min(1, (revealProgress - wordStart) / Math.max(0.0001, wordEnd - wordStart)));

          const style: CSSProperties = {
            color: `rgba(255,255,255,${0.12 + local * 0.88})`,
            textShadow: local > 0.92 ? '0 0 22px rgba(143,215,255,0.14)' : 'none',
            transform: `translate3d(0, ${18 - local * 18}px, 0)`,
            transition: 'color 120ms linear, transform 120ms linear, text-shadow 120ms linear',
          };

          return (
            <span key={`${word}-${index}`} style={style}>
              {word}
            </span>
          );
        })}
      </p>
    </div>
  );
}

function ImageModal({ image, onClose }: { image: ModalImage | null; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!image) { setMounted(false); return; }
    requestAnimationFrame(() => setMounted(true));

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center px-4 py-6 md:px-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      style={{
        background: 'rgba(0,0,0,0.86)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        opacity: mounted ? 1 : 0,
        transition: 'opacity 320ms ease',
      }}
    >
      <div
        className="relative z-10 max-h-[92vh] w-full max-w-[1600px] overflow-hidden rounded-[24px] border border-white/10 bg-[#07090d] shadow-[0_40px_140px_rgba(0,0,0,0.72)]"
        onClick={(e) => e.stopPropagation()}
        style={{
          transform: mounted ? 'scale(1) translate3d(0,0,0)' : 'scale(0.94) translate3d(0,24px,0)',
          transition: 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <img src={image.src} alt={image.alt} className="max-h-[92vh] w-full object-contain" />
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white/60 backdrop-blur-sm transition-all duration-200 hover:bg-black/60 hover:text-white"
          aria-label="Close"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

function EditorialPanel({
  image,
  alt,
  label,
  title,
  className = '',
  titleClassName = '',
  overlayClassName = 'bg-[linear-gradient(180deg,rgba(0,0,0,0.10)_0%,rgba(0,0,0,0.18)_35%,rgba(0,0,0,0.52)_100%)]',
  onOpen,
}: EditorialPanelProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onOpen(image, alt)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative block w-full overflow-hidden rounded-[18px] border border-white/8 bg-[#090b0f] text-left ${className}`}
      style={{
        transform: hovered ? 'scale(1.006)' : 'scale(1)',
        transition: 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      aria-label={alt}
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${image}')`,
          transform: hovered ? 'scale(1.06)' : 'scale(1)',
          transition: 'transform 800ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />
      <div className={`absolute inset-0 ${overlayClassName}`} style={{ opacity: hovered ? 0.8 : 1, transition: 'opacity 500ms ease' }} />
      <div className="relative z-10 flex h-full flex-col justify-between p-5 md:p-7">
        <div>
          {label ? (
            <GlowPill onClick={() => onOpen(image, alt)} glowActive={hovered}>{label}</GlowPill>
          ) : null}
        </div>
        {title ? (
          <div
            className={`max-w-[680px] ${titleClassName}`}
            style={{ transform: hovered ? 'translate3d(0,-6px,0)' : 'translate3d(0,0,0)', transition: 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            <h3 className="text-[40px] font-medium leading-[0.92] tracking-[-0.05em] text-white md:text-[64px] lg:text-[88px]">{title}</h3>
          </div>
        ) : null}
      </div>
    </button>
  );
}

function FullBleedFeature({
  image,
  alt,
  label,
  title,
  heightClassName = 'h-[90svh] min-h-[620px]',
  overlayClassName = 'bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.18)_40%,rgba(0,0,0,0.78)_100%)]',
  onOpen,
}: FullBleedFeatureProps) {
  const { ref, progress } = useElementProgress<HTMLDivElement>();
  const translateY = 34 - progress * 68;
  const scale = 1 + progress * 0.03;
  const [hovered, setHovered] = useState(false);

  return (
    <section ref={ref} className="relative bg-black text-white">
      <button
        type="button"
        onClick={() => onOpen(image, alt)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`relative block w-full overflow-hidden text-left ${heightClassName}`}
      >
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-150"
          style={{
            backgroundImage: `url('${image}')`,
            transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
          }}
          aria-label={alt}
        />
        <div className={`absolute inset-0 ${overlayClassName}`} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_24%,rgba(255,255,255,0.12),transparent_18%),radial-gradient(circle_at_58%_60%,rgba(123,214,255,0.16),transparent_20%)] mix-blend-screen opacity-80" />

        <div className="relative z-10 flex h-full items-end px-4 pb-10 pt-32 md:px-8 md:pb-14 lg:px-12 lg:pb-16">
          <div className="max-w-[1120px]">
            {label ? (
              <div className="mb-5">
                <GlowPill onClick={() => onOpen(image, alt)} glowActive={hovered}>{label}</GlowPill>
              </div>
            ) : null}

            <h2 className="max-w-[10.2ch] text-[44px] font-medium leading-[0.92] tracking-[-0.06em] text-white md:text-[82px] lg:text-[116px]">
              {title}
            </h2>
          </div>
        </div>
      </button>
    </section>
  );
}

// SVG paths shared between base and dodge layers
const LOGO_ICON_PATHS = (suffix: string, fillMain: string, fillAccent: string) => (
  <>
    <defs>
      <clipPath id={`gp-cp1${suffix}`}>
        <path d="M327.63,147.22l-97.87,108.5c-2.86,3.18-7.82,3.32-10.87.28l-10.2-10.21-50.95-50.93-45.47,59.89-26.87,35.4h41.75l33.51-44.13.52-.69,54.92,54.92c5.23,5.23,13.77,5.01,18.72-.48l92.81-102.89.15-.15v-49.66l-.15.16Z"/>
      </clipPath>
      <clipPath id={`gp-cp2${suffix}`}>
        <path fill="none" d="M226.23,184.97c-.91,1.01-2.12,1.54-3.37,1.64-1.37.09-2.8-.39-3.86-1.45l-30.74-30.74-20.95,27.7,52.83,52.86c.77.77,1.72,1.25,2.72,1.43,1.7.31,3.53-.24,4.78-1.62l99.99-110.84v-51.38l-101.4,112.41Z"/>
      </clipPath>
    </defs>
    <g>
      <path fill={fillMain} d="M327.63,147.22l-97.87,108.5c-2.86,3.18-7.82,3.32-10.87.28l-10.2-10.21-50.95-50.93-45.47,59.89-26.87,35.4h41.75l33.51-44.13.52-.69,54.92,54.92c5.23,5.23,13.77,5.01,18.72-.48l92.81-102.89.15-.15v-49.66l-.15.16Z"/>
      <g clipPath={`url(#gp-cp1${suffix})`}>
        <path fill={fillMain} d="M82.63,69.79h248.08v237.01H82.63V69.79Z"/>
      </g>
    </g>
    <g clipPath={`url(#gp-cp2${suffix})`}>
      <path fill={fillAccent} d="M82.63,69.79h248.08v237.01H82.63V69.79Z"/>
    </g>
  </>
);

const LOGO_TEXT_PATHS = (fill: string) => (
  <>
    <polygon fill={fill} points="399.32 53.95 383.08 53.95 351.89 111.4 366.91 111.4 389.53 68.23 398.78 110.85 398.9 111.4 412.35 111.4 399.36 54.15 399.32 53.95"/>
    <path fill={fill} d="M232.08,80.08h0c-.24-5.68-2.09-10.64-5.49-14.74-3.38-4.08-7.76-7.2-13.01-9.3-5.24-2.08-10.82-3.14-16.6-3.14-6.92,0-13.08,1.35-18.31,4-5.25,2.67-9.32,6.5-12.09,11.4-2.77,4.9-4.04,10.61-3.77,16.96.24,5.68,2.08,10.64,5.45,14.74,3.36,4.08,7.72,7.21,12.97,9.3,5.23,2.08,10.81,3.14,16.59,3.14,6.92,0,13.08-1.35,18.31-4,5.26-2.67,9.33-6.49,12.14-11.4,2.8-4.9,4.08-10.6,3.81-16.96ZM215.8,90.93h0c-1.66,2.78-4.11,4.97-7.26,6.51-3.17,1.55-6.95,2.33-11.23,2.33-3.32,0-6.56-.6-9.64-1.78-3.06-1.18-5.62-2.97-7.63-5.34-1.98-2.35-3.07-5.24-3.21-8.6-.16-3.59.6-6.83,2.23-9.61,1.64-2.78,4.07-4.97,7.22-6.51,3.18-1.55,6.95-2.33,11.23-2.33,3.32,0,6.56.6,9.65,1.78,3.05,1.18,5.64,2.97,7.67,5.35,2.01,2.34,3.1,5.24,3.24,8.6.16,3.59-.61,6.82-2.27,9.6Z"/>
    <path fill={fill} d="M294.61,70.8c-.14-3.25-1.02-6.16-2.61-8.68-1.6-2.52-3.99-4.53-7.1-5.99-3.08-1.45-6.81-2.18-11.08-2.18h-31.2l-10.53,57.14-.05.31h14.08l3.24-17.35h24.53c4.2,0,7.96-.99,11.18-2.93,3.22-1.95,5.69-4.72,7.35-8.23,1.65-3.49,2.39-7.56,2.19-12.09ZM279.75,77.39c-.66,1.28-1.63,2.31-2.89,3.04-1.26.74-2.71,1.11-4.29,1.11h-21.58l2.79-15.08h19c1.55,0,2.94.28,4.13.81,1.16.52,2.07,1.28,2.69,2.24.63.96.98,2.06,1.03,3.25.08,1.79-.22,3.34-.88,4.63Z"/>
    <polygon fill={fill} points="312.6 87.76 343.32 87.76 345.73 76.7 300.52 76.7 294.19 111.09 294.13 111.4 346.33 111.4 348.61 99.12 310.49 99.12 312.6 87.76"/>
    <polygon fill={fill} points="316.1 66.22 354.2 66.22 356.39 53.95 304.2 53.95 301.94 66.25 315.87 66.25 316.1 66.22"/>
    <polygon fill={fill} points="486.52 53.95 466.66 53.95 438.18 79 442.79 53.95 428.71 53.95 418.18 111.09 418.12 111.4 432.21 111.4 437.13 84.64 456.95 111.2 457.1 111.4 474.52 111.4 452.38 83.07 486.52 53.95"/>
    <path fill={fill} d="M536.05,83.09h-.01c-2.7-2.14-5.88-3.59-9.45-4.33-3.48-.72-8.07-1.31-13.62-1.74-3.7-.26-6.6-.55-8.63-.84-1.96-.28-3.62-.83-4.95-1.6-1.24-.71-1.87-1.69-1.92-2.97-.1-2.32,1.17-3.99,3.89-5.09,2.84-1.16,6.76-1.74,11.7-1.74,3.19,0,6.09.33,8.62.99,2.48.64,4.43,1.67,5.78,3.05,1.3,1.34,1.78,2.99,1.45,5.09l-.09,1.35,14.61-6.96-.03-.18c-.36-2.26-1.27-4.29-2.69-6.05-2.51-3.1-6.19-5.43-10.95-6.93-4.73-1.48-10.11-2.24-16.02-2.24-10.61,0-18.49,1.78-23.4,5.29-4.98,3.55-7.38,8.21-7.14,13.85.17,4.06,1.61,7.2,4.26,9.32,2.58,2.08,5.67,3.49,9.18,4.21,3.45.7,7.92,1.27,13.29,1.7,3.76.27,6.75.59,8.88.97,2.09.36,3.88.98,5.3,1.83,1.34.8,2.02,1.89,2.09,3.34.07,1.61-.47,2.94-1.61,3.97-1.19,1.07-3.05,1.88-5.54,2.39-2.54.53-5.82.8-9.75.8-5.41,0-9.65-.81-12.6-2.4-2.86-1.54-3.97-4.05-3.37-7.68l.17-1.43-14.85,7.69.03.17c.51,4.38,2.73,7.85,6.62,10.29,5.5,3.47,13.36,5.23,23.39,5.23,11.2,0,19.43-1.8,24.47-5.36,5.1-3.6,7.56-8.45,7.3-14.41-.18-4.17-1.66-7.39-4.41-9.58Z"/>
    <path fill={fill} d="M119,66c1.78-.39,3.72-.58,5.74-.58,2.77,0,5.53.39,8.17,1.19,2.61.79,5.02,2.07,7.15,3.82,1.52,1.24,2.77,2.77,3.71,4.54.38.69.72,1.44,1.01,2.22l.12.33h14.01l-.1-.57c-.14-.75-.3-1.46-.48-2.16-1.11-4.23-3.18-7.96-6.15-11.08-3.45-3.64-7.66-6.38-12.5-8.15-4.83-1.77-10-2.66-15.38-2.66-6.64,0-12.6,1.35-17.73,4.01-5.16,2.66-9.17,6.49-11.91,11.39-2.75,4.9-4.01,10.61-3.73,16.96.23,5.52,2,10.42,5.25,14.57,3.22,4.13,7.28,7.3,12.04,9.43,4.76,2.11,9.52,3.18,14.19,3.18,3.87,0,7.3-.61,10.19-1.81,2.89-1.2,5.3-2.82,7.15-4.83l.07-.08c.04-.05.08-.09.11-.13,1.67-1.85,3.05-3.96,4.09-6.3h.16l-5.01,12.11h12.61l5.56-30.18h-31.75l-2.27,10.01h19.25c-.2.4-.44.8-.69,1.22-1.42,2.32-3.56,4.22-6.35,5.67-2.81,1.46-6.42,2.21-10.75,2.21-2.01,0-3.96-.21-5.82-.63-1.36-.31-2.69-.74-3.96-1.27-2.97-1.25-5.41-3.13-7.27-5.57-1.85-2.43-2.87-5.4-3.01-8.83-.16-3.65.58-6.93,2.19-9.74,1.62-2.8,4-5.01,7.07-6.55h0c1.54-.76,3.23-1.35,5.02-1.74Z"/>
  </>
);

// ─── Login Modal ──────────────────────────────────────────────────────────────
function LoginModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!open) { setMounted(false); return; }
    requestAnimationFrame(() => setMounted(true));
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center px-4"
      onClick={onClose}
      style={{
        background: 'rgba(0,0,0,0.72)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        opacity: mounted ? 1 : 0,
        transition: 'opacity 280ms ease',
      }}
    >
      <div
        className="relative w-full max-w-[440px] overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0d11]"
        onClick={(e) => e.stopPropagation()}
        style={{
          transform: mounted ? 'scale(1) translate3d(0,0,0)' : 'scale(0.95) translate3d(0,20px,0)',
          transition: 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1)',
          boxShadow: '0 40px 120px rgba(0,0,0,0.6)',
        }}
      >
        {/* Header gradient accent */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#04EDF7]/40 to-transparent" />

        <div className="p-8">
          {/* Logo + close */}
          <div className="mb-8 flex items-center justify-between">
            <img
              src="https://res.cloudinary.com/dxai5ztql/image/upload/v1773042817/Gopeaks_Logo_3_c3x1yd.png"
              alt="Gopeaks"
              className="h-7"
            />
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/6 text-white/40 hover:bg-white/10 hover:text-white transition-all duration-200"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          <h2 className="mb-1 text-[22px] font-medium tracking-[-0.04em] text-white">Đăng nhập</h2>
          <p className="mb-8 text-[13px] text-white/40">Chào mừng trở lại với Gopeaks</p>

          <div className="space-y-4">
            {/* Email */}
            <div>
              <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.12em] text-white/40">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ten@email.com"
                className="w-full rounded-[12px] border border-white/10 bg-white/[0.04] px-4 py-3 text-[14px] text-white placeholder-white/24 outline-none transition-all duration-200 focus:border-[#04EDF7]/50 focus:bg-white/[0.06] focus:ring-1 focus:ring-[#04EDF7]/20"
              />
            </div>

            {/* Password */}
            <div>
              <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.12em] text-white/40">Mật khẩu</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-[12px] border border-white/10 bg-white/[0.04] px-4 py-3 pr-11 text-[14px] text-white placeholder-white/24 outline-none transition-all duration-200 focus:border-[#04EDF7]/50 focus:bg-white/[0.06] focus:ring-1 focus:ring-[#04EDF7]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                >
                  {showPassword ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23" strokeLinecap="round"/></svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  )}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <a href="/forgot-password" className="text-[12px] text-[#04EDF7]/70 hover:text-[#04EDF7] transition-colors">Quên mật khẩu?</a>
            </div>
          </div>

          {/* Submit */}
          <button
            type="button"
            className="mt-6 w-full rounded-[12px] bg-white py-3.5 text-[14px] font-semibold text-black transition-all duration-200 hover:bg-[#f0f0f0] active:scale-[0.98]"
            onClick={() => { /* handle login */ }}
          >
            Đăng nhập
          </button>

          <p className="mt-5 text-center text-[13px] text-white/36">
            Chưa có tài khoản?{' '}
            <a href="/register" className="text-[#04EDF7]/80 hover:text-[#04EDF7] transition-colors">Đăng ký ngay</a>
          </p>
        </div>

        {/* Bottom gradient accent */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#2C4ACE]/30 to-transparent" />
      </div>
    </div>
  );
}

// ─── Navigation ───────────────────────────────────────────────────────────────
function NavBar() {
  const [visible, setVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // KHÔNG auto-show khi scroll — chỉ show khi hover
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const show = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setVisible(true);
  }, []);

  const hide = useCallback(() => {
    timerRef.current = setTimeout(() => setVisible(false), 280);
  }, []);

  const navLinks = [
    { label: 'Magene', href: '/magene' },
    { label: 'Real EMS', href: '/real-ems' },
    { label: 'Blog', href: '/blog' },
  ];

  return (
    <>
      <LoginModal open={showLogin} onClose={() => setShowLogin(false)} />

      {/* Invisible hover trigger strip */}
      <div
        className="fixed top-0 left-0 right-0 z-[110] h-[48px]"
        style={{ pointerEvents: 'all' }}
        onMouseEnter={show}
        onMouseLeave={hide}
        aria-hidden="true"
      />

      {/* Nav wrapper */}
      <div
        className="fixed top-0 left-0 right-0 z-[105]"
        onMouseEnter={show}
        onMouseLeave={hide}
        style={{
          transform: visible ? 'translate3d(0,0,0)' : 'translate3d(0,-100%,0)',
          opacity: visible ? 1 : 0,
          transition: 'transform 380ms cubic-bezier(0.22,1,0.36,1), opacity 240ms ease',
          willChange: 'transform, opacity',
          pointerEvents: visible ? 'all' : 'none',
        }}
      >
        <nav
          style={{
            background: scrolled ? 'rgba(0,0,0,0.94)' : 'rgba(0,0,0,0.82)',
            backdropFilter: 'blur(20px) saturate(160%)',
            WebkitBackdropFilter: 'blur(20px) saturate(160%)',
            borderBottom: '0.5px solid rgba(255,255,255,0.06)',
            transition: 'background 300ms ease',
          }}
        >
          {/* height 96*0.75=72, px 12*0.75=9→px-6, gap 12*0.75=9 */}
          <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 lg:px-9" style={{ height: '72px' }}>

            {/* Logo h-12*0.75=h-9 */}
            <a href="/home" className="flex-shrink-0 flex items-center" aria-label="Gopeaks home">
              <img
                src="https://res.cloudinary.com/dxai5ztql/image/upload/v1773042817/Gopeaks_Logo_3_c3x1yd.png"
                alt="Gopeaks"
                className="h-9"
              />
            </a>

            {/* Center links — 26px*0.75≈20px, gap 12→9 */}
            <div className="hidden md:flex items-center gap-9 absolute left-1/2 -translate-x-1/2">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); window.location.href = item.href; }}
                  className="text-[20px] text-white/70 hover:text-white transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Right icons — 36*0.75=27, gap 8→6, lang text 22→16px */}
            <div className="hidden md:flex items-center gap-6">
              {/* Login */}
              <button
                type="button"
                onClick={() => setShowLogin(true)}
                className="text-white/60 hover:text-white transition-colors duration-150 cursor-pointer"
                aria-label="Đăng nhập"
              >
                <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </button>

              {/* Language */}
              <a
                href="/language"
                onClick={(e) => { e.preventDefault(); window.location.href = '/language'; }}
                className="flex items-center gap-1.5 text-[16px] font-medium text-white/60 hover:text-white transition-colors duration-150 cursor-pointer"
                aria-label="Language"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
                <span>EN</span>
              </a>

              {/* Cart */}
              <a
                href="/cart"
                onClick={(e) => { e.preventDefault(); window.location.href = '/cart'; }}
                className="text-white/60 hover:text-white transition-colors duration-150 cursor-pointer"
                aria-label="Giỏ hàng"
              >
                <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-white/70 hover:text-white p-1.5 transition-colors"
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg width="24" height="24" viewBox="0 0 18 18" fill="none"><path d="M3 3L15 15M15 3L3 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 18 18" fill="none"><path d="M2.5 5.5h13M2.5 9h13M2.5 12.5h13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
              )}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <div
          className="md:hidden overflow-hidden"
          style={{
            maxHeight: mobileOpen ? '320px' : '0px',
            opacity: mobileOpen ? 1 : 0,
            transition: 'max-height 300ms cubic-bezier(0.16,1,0.3,1), opacity 200ms ease',
            background: 'rgba(0,0,0,0.96)',
            backdropFilter: 'blur(20px)',
            borderTop: '0.5px solid rgba(255,255,255,0.06)',
          }}
        >
          <div className="px-6 py-4 space-y-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block py-3 text-sm text-white/70 hover:text-white border-b border-white/6 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="flex items-center gap-6 pt-4 pb-2">
              <a href="/login" className="text-sm text-white/60 hover:text-white transition-colors">Đăng nhập</a>
              <a href="/language" className="text-sm text-white/60 hover:text-white transition-colors">EN</a>
              <a href="/cart" className="text-sm text-white/60 hover:text-white transition-colors">Giỏ hàng</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function HeroSection({ onOpen }: { onOpen: (image: string, alt: string) => void }) {
  const scrollY = useViewportScroll();
  const mediaScale = 1 + Math.min(scrollY * 0.00004, 0.022);
  // Parallax: logo moves up slower than scroll → feels anchored in space
  const titleTranslate = Math.min(scrollY * 0.32, 60);
  const titleOpacity = Math.max(0, 1 - scrollY / 420);

  return (
    <section className="relative min-h-screen overflow-hidden bg-black text-white">
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={ASSETS.heroPoster}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ transform: `scale(${mediaScale})`, transition: 'transform 100ms linear' }}
        >
          <source src={ASSETS.heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/18" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.32)_0%,rgba(0,0,0,0)_28%,rgba(0,0,0,0)_52%,rgba(0,0,0,0.72)_100%)]" />
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 pb-12 pt-16 text-center md:px-8">
        <Reveal className="w-full">
          <div
            className="mx-auto flex flex-col items-center"
            style={{
              transform: `translate3d(0, ${titleTranslate}px, 0)`,
              opacity: titleOpacity,
              willChange: 'transform, opacity',
            }}
          >
            {/*
              SPACING RATIONALE:
              Icon viewBox 401.34px tall. Actual glyph occupies y≈69→307 ≈ 59% of height.
              Dead space: ~17% top + ~24% bottom.
              At rendered w=96px → h≈97px → bottom dead ≈ 23px → marginBottom: -23px

              Text viewBox 165.58px tall. Glyphs sit y≈54→111 ≈ 35% of height.
              Dead space: ~33% top (54px/165) + ~33% bottom (54px/165).
              At rendered w=500px (md) → h≈131px → top dead≈43px, bottom dead≈43px
              → marginTop: -43px, marginBottom: -38px (leave tiny air for tagline)

              Result: icon bottom aligns flush with GOPEAKS cap-height ✓
                      GOPEAKS baseline aligns flush with tagline ✓
            */}
            <div
              className="flex flex-col items-center"
              style={{ mixBlendMode: 'overlay', opacity: 0.96 }}
            >
              {/* Icon — sized to match GOPEAKS cap-height width ratio ~1:4.2 */}
              <svg
                viewBox="0 0 394.94 401.34"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                className="w-[88px] md:w-[116px] lg:w-[136px]"
                style={{ marginBottom: '-23px' }}
              >
                {LOGO_ICON_PATHS('-ov', '#ffffff', '#04EDF7')}
              </svg>

              {/* GOPEAKS wordmark */}
              <svg
                viewBox="0 0 634.33 165.58"
                xmlns="http://www.w3.org/2000/svg"
                className="w-[300px] md:w-[480px] lg:w-[640px] xl:w-[740px]"
                style={{ marginTop: '-40px', marginBottom: '-36px' }}
              >
                {LOGO_TEXT_PATHS('#ffffff')}
              </svg>

              {/* Tagline — spaced exactly one cap-height from GOPEAKS baseline */}
              <p
                className="text-[10px] md:text-[11px] lg:text-[12px] font-light text-white/72"
                style={{ letterSpacing: '0.5em', textTransform: 'uppercase' }}
              >
                Ride the Peak
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        style={{ opacity: titleOpacity }}
      >
        <div className="h-8 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent" />
        <span className="text-[9px] tracking-[0.3em] text-white/36 uppercase">Scroll</span>
      </div>
    </section>
  );
}

function ManifestoSection() {
  return (
    <section className="relative overflow-hidden bg-black py-18 text-white md:py-24 lg:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_84%_18%,rgba(4,237,247,0.08),transparent_22%),radial-gradient(circle_at_16%_82%,rgba(44,74,206,0.12),transparent_22%)] opacity-70" />

      <div className="relative mx-auto max-w-[1680px] px-4 md:px-8 lg:px-10">
        <Reveal>
          <div className="mb-6">
            <GlowPill>Sứ mệnh</GlowPill>
          </div>
        </Reveal>

        <KaraokeRevealParagraph
          text="Chuyên nghiệp hoá nền thể thao nước nhà. Khoa học, dữ liệu và sự tận tâm — để mỗi vận động viên chinh phục đỉnh cao của chính mình."
          className="max-w-[1500px] text-[38px] font-medium tracking-[-0.055em] md:text-[64px] lg:text-[88px]"
        />
      </div>
    </section>
  );
}

function CategoryTriptychSection({ onOpen }: { onOpen: (image: string, alt: string) => void }) {
  return (
    <section className="bg-black px-0 pb-6 text-white md:pb-8">
      <div className="grid grid-cols-1 gap-3 px-2 md:grid-cols-[1.08fr_0.92fr] md:px-2 lg:gap-4">
        <VisualReveal>
          <EditorialPanel
            image={ASSETS.road}
            alt="Cá nhân hóa toàn diện"
            onOpen={onOpen}
            className="h-[92svh] min-h-[640px]"
          />
        </VisualReveal>
        <div className="grid grid-cols-1 gap-3 lg:gap-4">
          <VisualReveal delay={90}>
            <EditorialPanel
              image={ASSETS.allroad}
              alt="Khoa học và công nghệ"
              onOpen={onOpen}
              className="h-[45svh] min-h-[320px] md:h-[calc(46svh-8px)]"
            />
          </VisualReveal>
          <VisualReveal delay={150}>
            <EditorialPanel
              image={ASSETS.gravel}
              alt="Đào tạo toàn diện"
              onOpen={onOpen}
              className="h-[45svh] min-h-[320px] md:h-[calc(46svh-8px)]"
            />
          </VisualReveal>
        </div>
      </div>
    </section>
  );
}

function SeriesSpotlightSection({ onOpen }: { onOpen: (image: string, alt: string) => void }) {
  return (
    <VisualReveal className="bg-black">
      <FullBleedFeature
        image={ASSETS.cSeries}
        alt="Chương trình đào tạo toàn diện"
        onOpen={onOpen}
        heightClassName="h-[94svh] min-h-[680px]"
        overlayClassName="bg-[linear-gradient(180deg,rgba(0,0,0,0.04)_0%,rgba(0,0,0,0.12)_34%,rgba(0,0,0,0.76)_100%)]"
      />
    </VisualReveal>
  );
}

function MakersSection({ onOpen }: { onOpen: (image: string, alt: string) => void }) {
  const [hoveredHistory, setHoveredHistory] = useState(false);

  return (
    <section className="bg-black px-2 py-6 text-white md:px-2 md:py-8">
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[0.86fr_1.14fr] lg:gap-4">
        <VisualReveal>
          <button
            type="button"
            onClick={() => onOpen(ASSETS.history, 'Đội ngũ Gopeaks')}
            onMouseEnter={() => setHoveredHistory(true)}
            onMouseLeave={() => setHoveredHistory(false)}
            className="relative block min-h-[480px] w-full overflow-hidden rounded-[18px] border border-white/8 bg-[#0b0d11] text-left md:min-h-[780px]"
          >
            <img src={ASSETS.history} alt="Đội ngũ Gopeaks" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.10)_0%,rgba(0,0,0,0.18)_40%,rgba(0,0,0,0.58)_100%)]" />
            <div className="absolute left-5 top-5 z-10 md:left-7 md:top-7">
              <GlowPill glowActive={hoveredHistory}>Đội ngũ</GlowPill>
            </div>
          </button>
        </VisualReveal>

        <VisualReveal delay={90}>
          <button
            type="button"
            onClick={() => onOpen(ASSETS.history, 'HLV chuyên nghiệp')}
            className="relative flex min-h-[480px] w-full items-end overflow-hidden rounded-[18px] border border-white/8 bg-[linear-gradient(180deg,#08090c_0%,#0c0f14_100%)] p-6 text-left md:min-h-[780px] md:p-10 lg:p-12"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_22%,rgba(4,237,247,0.10),transparent_26%)] mix-blend-screen" />
            <div className="relative z-10 max-w-[760px]">
              <div className="mb-4 md:mb-5">
                <GlowPill onClick={() => onOpen(ASSETS.history, 'HLV chuyên nghiệp')}>Chuyên môn</GlowPill>
              </div>
              <h2 className="text-[46px] font-medium leading-[0.92] tracking-[-0.06em] text-white md:text-[88px] lg:text-[118px]">
                HLV đẳng
                <br />
                cấp thế giới.
              </h2>
            </div>
          </button>
        </VisualReveal>
      </div>
    </section>
  );
}

function TimeTrialSection({ onOpen }: { onOpen: (image: string, alt: string) => void }) {
  return (
    <VisualReveal className="bg-black">
      <FullBleedFeature
        image={ASSETS.tt}
        alt="Khoa học thể thao số hóa"
        onOpen={onOpen}
        heightClassName="h-[88svh] min-h-[660px]"
        overlayClassName="bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.12)_32%,rgba(0,0,0,0.78)_100%)]"
      />
    </VisualReveal>
  );
}

function ServiceCard({ title, number, image, description, isHovered, onHover, onLeave, onOpen }: ServiceCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[18px] cursor-pointer ${isHovered ? 'flex-[1.85]' : 'flex-1'}`}
      style={{
        transition: 'flex 600ms cubic-bezier(0.16, 1, 0.3, 1)',
        minWidth: 0,
        height: '620px',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={() => onOpen(image, title)}
    >
      {/* Ảnh — scale nhẹ khi hover */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${image}')`,
          transform: isHovered ? 'scale(1.04)' : 'scale(1)',
          transition: 'transform 700ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />
      {/* Overlay — 30% khi idle, 0% khi hover */}
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{ background: isHovered ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,0.30)' }}
      />
    </div>
  );
}

function ServicesSection({ onOpen }: { onOpen: (image: string, alt: string) => void }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const services = [
    {
      title: 'Coaching cá nhân',
      number: '01',
      image: ASSETS.road,
      description: 'Lộ trình huấn luyện được xây dựng riêng cho từng học viên dựa trên dữ liệu thực tế và mục tiêu cụ thể.',
    },
    {
      title: 'Phân tích dữ liệu',
      number: '02',
      image: ASSETS.yellowBike,
      description: 'Ứng dụng WKO, TrainingPeaks, Power Meter và EMG để đo lường và tối ưu hiệu suất tập luyện.',
    },
    {
      title: 'Kỹ thuật thể thao',
      number: '03',
      image: ASSETS.allroad,
      description: 'Huấn luyện kỹ thuật bơi, đạp xe, chạy bộ theo chuẩn World Triathlon và USA Triathlon Level 2.',
    },
    {
      title: 'Tâm lý & Phục hồi',
      number: '04',
      image: ASSETS.gravel,
      description: 'Kết hợp tâm lý học thể thao, dinh dưỡng và phục hồi để phát triển bền vững, tránh chấn thương.',
    },
    {
      title: 'Cộng đồng Gopeaks',
      number: '05',
      image: ASSETS.showroom,
      description: 'Tham gia cộng đồng vận động viên năng động, cùng nhau chinh phục những đỉnh cao mới.',
    },
  ];

  return (
    <section className="bg-black py-14 text-white md:py-18">
      <div className="mx-auto max-w-[1780px] px-2 md:px-3">
        <VisualReveal delay={70}>
          <div className="flex h-[620px] gap-2.5 overflow-x-auto overflow-y-hidden pb-2 md:gap-3 md:overflow-hidden">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                {...service}
                onOpen={onOpen}
                isHovered={hoveredIndex === index}
                onHover={() => setHoveredIndex(index)}
                onLeave={() => setHoveredIndex(null)}
              />
            ))}
          </div>
        </VisualReveal>
      </div>
    </section>
  );
}

function JournalSection({ onOpen }: { onOpen: (image: string, alt: string) => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <section className="bg-black px-2 py-6 text-white md:px-2 md:py-8">
      <VisualReveal>
        <button
          type="button"
          onClick={() => onOpen(ASSETS.showroom, 'Showroom event')}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative block min-h-[80svh] w-full overflow-hidden rounded-[18px] border border-white/8 bg-[#0c0e12] text-left"
        >
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${ASSETS.showroom}')` }} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.10)_0%,rgba(0,0,0,0.16)_38%,rgba(0,0,0,0.72)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_24%,rgba(255,255,255,0.12),transparent_18%),radial-gradient(circle_at_48%_58%,rgba(123,214,255,0.14),transparent_20%)] mix-blend-screen opacity-80" />
          <div className="relative z-10 min-h-[80svh]" />
        </button>
      </VisualReveal>
    </section>
  );
}

export default function Home() {
  const [activeImage, setActiveImage] = useState<ModalImage | null>(null);

  const openImage = (src: string, alt: string) => {
    setActiveImage({ src, alt });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-white">
      <style>{`
        @keyframes gp-spin {
          to { transform: rotate(360deg); }
        }
        .gradient-ring {
          background: conic-gradient(
            from 0deg,
            rgba(255,255,255,0) 0deg,
            rgba(255,255,255,0) 42deg,
            rgba(4, 237, 247, 0.96) 88deg,
            rgba(44, 74, 206, 0.92) 120deg,
            rgba(255,255,255,0) 156deg,
            rgba(255,255,255,0) 232deg,
            rgba(4, 237, 247, 0.9) 288deg,
            rgba(255,255,255,0) 332deg,
            rgba(255,255,255,0) 360deg
          );
          animation: gp-spin 3.2s linear infinite;
        }
      `}</style>

      <NavBar />
      <HeroSection onOpen={openImage} />
      <ManifestoSection />
      <CategoryTriptychSection onOpen={openImage} />
      <SeriesSpotlightSection onOpen={openImage} />
      <MakersSection onOpen={openImage} />
      <TimeTrialSection onOpen={openImage} />
      <ServicesSection onOpen={openImage} />
      <JournalSection onOpen={openImage} />
      <Footer />
      <ImageModal image={activeImage} onClose={() => setActiveImage(null)} />
    </div>
  );
}