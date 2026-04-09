'use client';

import { type ReactNode } from 'react';
import { Link } from '../../lib/nextNavigation';
import { ArrowRight, CalendarRange, CarFront, Clock3, Compass, MapPin } from 'lucide-react';

import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../ui/dialog';
import { DataPill, PageContainer, PrimaryLinkButton, Reveal, SecondaryLinkButton, VisualReveal } from './CampSiteUI';
import type { DestinationEditorialData } from '../../data/destinationDetailContent';
import type { UpcomingCamp } from '../../data/campData';

type LightboxImage = {
  image: string;
  title: string;
  caption: string;
};

function SectionIntro({
  eyebrow,
  title,
  description,
  className = '',
}: {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <Reveal className={className}>
      <div className="max-w-[760px]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-400">{eyebrow}</p>
        <h2
          className="mt-3 max-w-[14ch] text-[clamp(2rem,4vw,4.2rem)] leading-[0.96] tracking-tight text-slate-950"
          style={{ fontWeight: 700, textWrap: 'balance' }}
        >
          {title}
        </h2>
        {description ? <p className="mt-4 max-w-[48ch] text-[15px] leading-7 text-slate-600">{description}</p> : null}
      </div>
    </Reveal>
  );
}

function ImageTile({
  image,
  alt,
  className = '',
  overlay = false,
  children,
  onClick,
}: {
  image: string;
  alt: string;
  className?: string;
  overlay?: boolean;
  children?: ReactNode;
  onClick?: () => void;
}) {
  const sharedClassName = `group relative overflow-hidden bg-slate-100 ${className}`;

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`${sharedClassName} text-left`}>
        <ImageWithFallback src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        {overlay ? <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,28,0.05)_0%,rgba(8,14,28,0.16)_44%,rgba(8,14,28,0.62)_100%)]" /> : null}
        {children}
      </button>
    );
  }

  return (
    <div className={sharedClassName}>
      <ImageWithFallback src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      {overlay ? <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,28,0.05)_0%,rgba(8,14,28,0.16)_44%,rgba(8,14,28,0.62)_100%)]" /> : null}
      {children}
    </div>
  );
}

export function DestinationHeroCinematic({
  destination,
  content,
  primaryTo,
}: {
  destination: DestinationEditorialData['directory'];
  content: DestinationEditorialData;
  primaryTo: string;
}) {
  const iconMap = [Compass, CalendarRange, Clock3, MapPin];

  return (
    <section className="relative min-h-[88svh] overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0">
        <ImageWithFallback src={content.hero.image} alt={destination.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,12,24,0.76)_0%,rgba(7,12,24,0.44)_36%,rgba(7,12,24,0.14)_68%,rgba(7,12,24,0.46)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,12,24,0.08)_0%,rgba(7,12,24,0.12)_26%,rgba(7,12,24,0.22)_56%,rgba(7,12,24,0.72)_100%)]" />
      </div>

      <PageContainer className="relative z-10 flex min-h-[88svh] flex-col justify-end pb-10 pt-28 md:pb-14">
        <Reveal className="max-w-[560px]">
          <DataPill light>{content.hero.eyebrow}</DataPill>
          <h1
            className="mt-6 max-w-[12.5ch] text-[clamp(2.8rem,5vw,4.8rem)] leading-[0.94] tracking-tight text-white"
            style={{ fontWeight: 700, textWrap: 'balance' }}
          >
            {content.hero.title}
          </h1>
          <p className="mt-5 max-w-[30ch] text-[16px] leading-7 text-white/76">{content.hero.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryLinkButton to={primaryTo}>Xem camp</PrimaryLinkButton>
            <SecondaryLinkButton to="#showcase-gallery" light>Xem hình ảnh</SecondaryLinkButton>
          </div>
        </Reveal>

        <VisualReveal delay={100} className="mt-12">
          <div className="grid gap-y-6 border-t border-white/16 pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:pt-8">
            {content.hero.facts.map((fact, index) => {
              const Icon = iconMap[index] ?? Compass;

              return (
                <div key={fact.label} className="px-1 sm:px-5 lg:px-7 [&:not(:first-child)]:sm:border-l [&:not(:first-child)]:sm:border-white/14">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/54">
                    <Icon className="h-3.5 w-3.5" />
                    {fact.label}
                  </div>
                  <div className="mt-3 max-w-[14ch] text-[clamp(1.25rem,1.8vw,1.9rem)] leading-[1.04] tracking-tight text-white" style={{ fontWeight: 700 }}>
                    {fact.value}
                  </div>
                </div>
              );
            })}
          </div>
        </VisualReveal>
      </PageContainer>
    </section>
  );
}

export function DestinationOverviewSpotlight({
  content,
  onOpen,
}: {
  content: DestinationEditorialData;
  onOpen: (image: string, title: string, caption: string) => void;
}) {
  const infoIcons = [Compass, CalendarRange, CarFront];

  return (
    <section className="bg-[#edf3ff] py-16 md:py-20">
      <PageContainer>
        <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div>
            <SectionIntro
              eyebrow={content.overviewSpotlight.eyebrow}
              title={content.overviewSpotlight.title}
              description={content.overviewSpotlight.description}
              className="mb-8"
            />

            <VisualReveal>
              <ImageTile
                image={content.overviewSpotlight.image}
                alt={content.overviewSpotlight.imageTitle}
                overlay
                onClick={() =>
                  onOpen(
                    content.overviewSpotlight.image,
                    content.overviewSpotlight.imageTitle,
                    content.overviewSpotlight.imageDescription,
                  )
                }
                className="min-h-[360px] rounded-[30px] shadow-[0_24px_60px_rgba(15,23,42,0.10)]"
              >
                <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-8">
                  <DataPill light>{content.overviewSpotlight.imageLabel}</DataPill>
                  <div className="max-w-[24rem]">
                    <h3 className="max-w-[12ch] text-[clamp(1.8rem,3.5vw,3rem)] leading-[0.95] tracking-tight text-white" style={{ fontWeight: 700 }}>
                      {content.overviewSpotlight.imageTitle}
                    </h3>
                  </div>
                </div>
              </ImageTile>
            </VisualReveal>
          </div>

          <VisualReveal delay={60}>
            <div className="rounded-[30px] border border-white/75 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.08)] md:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">Vì sao điểm đến này đáng xem</p>
              <div className="mt-5 divide-y divide-slate-200">
                {content.overviewSpotlight.facts.map((fact, index) => {
                  const Icon = infoIcons[index] ?? Compass;

                  return (
                    <div key={fact.label} className="flex gap-4 py-4">
                      <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-[#eef4ff] text-[#5B74D6]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">{fact.label}</p>
                        <p className="mt-2 text-sm leading-7 text-slate-600">{fact.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {content.overviewSpotlight.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-[11px] font-medium text-slate-500">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </VisualReveal>
        </div>
      </PageContainer>
    </section>
  );
}

export function DestinationShowcaseGallery({
  gallery,
  onOpen,
}: {
  gallery: DestinationEditorialData['showcaseGallery'];
  onOpen: (image: string, title: string, caption: string) => void;
}) {
  const aspectClass: Record<'wide' | 'portrait' | 'square', string> = {
    wide: 'aspect-[1.55/1]',
    portrait: 'aspect-[0.82/1]',
    square: 'aspect-square',
  };

  return (
    <section id="showcase-gallery" className="bg-white py-18 md:py-24">
      <PageContainer>
        <SectionIntro eyebrow={gallery.eyebrow} title={gallery.title} description={gallery.description} className="mb-8 md:mb-10" />
      </PageContainer>

      <PageContainer>
        <VisualReveal className="mb-5">
          <button
            type="button"
            onClick={() => onOpen(gallery.panorama.image, gallery.panorama.title, gallery.panorama.label)}
            className="group block h-[68svh] min-h-[420px] w-full overflow-hidden rounded-[34px] text-left shadow-[0_22px_52px_rgba(15,23,42,0.10)]"
          >
            <div className="relative h-full w-full">
              <ImageWithFallback src={gallery.panorama.image} alt={gallery.panorama.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,28,0.06)_0%,rgba(8,14,28,0.2)_46%,rgba(8,14,28,0.58)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 px-6 pb-8 lg:px-10">
                <div>
                  <span className="inline-flex rounded-full border border-white/24 bg-white/10 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/84 backdrop-blur-sm">
                    {gallery.panorama.label}
                  </span>
                  <h3 className="mt-4 max-w-[12ch] text-[clamp(2rem,4vw,3.5rem)] leading-[0.96] tracking-tight text-white" style={{ fontWeight: 700 }}>
                    {gallery.panorama.title}
                  </h3>
                </div>
              </div>
            </div>
          </button>
        </VisualReveal>
      </PageContainer>

      <PageContainer>
        <div className="grid gap-5 md:grid-cols-12">
          {gallery.items.map((item, index) => {
            const wideSpan = item.aspect === 'wide' ? 'md:col-span-7' : 'md:col-span-5';
            const regularSpan = item.aspect === 'portrait' ? 'md:col-span-3' : 'md:col-span-4';
            const span = index === 0 ? wideSpan : regularSpan;

            return (
              <VisualReveal key={`${item.label}-${index}`} delay={index * 45}>
                <button type="button" onClick={() => onOpen(item.image, item.title ?? item.label, item.label)} className={`group block text-left ${span}`}>
                  <div className={`relative overflow-hidden rounded-[28px] bg-slate-100 shadow-[0_18px_42px_rgba(15,23,42,0.08)] ${aspectClass[item.aspect ?? 'square']}`}>
                    <ImageWithFallback src={item.image} alt={item.label} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,28,0.02)_0%,rgba(8,14,28,0.14)_48%,rgba(8,14,28,0.54)_100%)]" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <span className="inline-flex rounded-full border border-white/22 bg-black/16 px-3 py-1.5 text-[11px] font-medium text-white/88 backdrop-blur-sm">
                        {item.label}
                      </span>
                    </div>
                  </div>
                </button>
              </VisualReveal>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}

export function DestinationImmersiveMedia({
  media,
}: {
  media: DestinationEditorialData['immersiveMedia'];
}) {
  return (
    <section className="bg-[#edf3ff] py-18 md:py-24">
      <PageContainer>
        <SectionIntro eyebrow={media.eyebrow} title={media.title} description={media.description} className="mb-8 md:mb-10" />
      </PageContainer>

      <PageContainer>
        <VisualReveal className="mb-5">
          <div className="relative h-[66svh] min-h-[420px] overflow-hidden rounded-[34px] bg-slate-950 shadow-[0_22px_52px_rgba(15,23,42,0.10)]">
            <video autoPlay loop muted playsInline preload="metadata" poster={media.video.poster} className="absolute inset-0 h-full w-full object-cover">
              <source src={media.video.src} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,28,0.14)_0%,rgba(8,14,28,0.12)_42%,rgba(8,14,28,0.66)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 px-6 pb-8 lg:px-10">
              <span className="inline-flex rounded-full border border-white/24 bg-white/10 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/84 backdrop-blur-sm">
                {media.video.label}
              </span>
              <h3 className="mt-4 max-w-[12ch] text-[clamp(2rem,4vw,3.5rem)] leading-[0.96] tracking-tight text-white" style={{ fontWeight: 700 }}>
                {media.video.title}
              </h3>
            </div>
          </div>
        </VisualReveal>
      </PageContainer>

      <PageContainer>
        <div className="grid gap-5 md:grid-cols-3">
          {media.moments.map((item, index) => (
            <VisualReveal key={item.title} delay={index * 45}>
              <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_18px_42px_rgba(15,23,42,0.08)]">
                <div className="relative aspect-[1.08/1] overflow-hidden">
                  <ImageWithFallback src={item.image} alt={item.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,28,0.04)_0%,rgba(8,14,28,0.42)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/72">{item.label}</p>
                    <h3 className="mt-2 max-w-[14ch] text-[24px] leading-[1] tracking-tight text-white" style={{ fontWeight: 700 }}>
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            </VisualReveal>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}

export function DestinationSampleSchedule({
  schedule,
}: {
  schedule: DestinationEditorialData['sampleSchedule'];
}) {
  return (
    <section className="bg-white py-18 md:py-24">
      <PageContainer>
        <SectionIntro eyebrow={schedule.eyebrow} title={schedule.title} description={schedule.description} className="mb-8 md:mb-10" />
        <div className="grid gap-5 xl:grid-cols-3">
          {schedule.items.map((item, index) => (
            <VisualReveal key={item.title} delay={index * 45}>
              <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-[#fbfcff] shadow-[0_16px_34px_rgba(15,23,42,0.05)]">
                <div className="relative aspect-[1.35/1] overflow-hidden">
                  <ImageWithFallback src={item.image} alt={item.title} className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,28,0.04)_0%,rgba(8,14,28,0.28)_100%)]" />
                  <div className="absolute left-4 top-4 rounded-full border border-white/22 bg-black/14 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/88 backdrop-blur-sm">
                    {item.label}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="max-w-[12ch] text-[28px] leading-[0.98] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-[30ch] text-sm leading-7 text-slate-600">{item.description}</p>
                </div>
              </div>
            </VisualReveal>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}

export function DestinationTrainingExperience({
  experience,
}: {
  experience: DestinationEditorialData['trainingExperience'];
}) {
  return (
    <section className="bg-[#edf3ff] py-18 md:py-24">
      <PageContainer>
        <SectionIntro eyebrow={experience.eyebrow} title={experience.title} description={experience.description} className="mb-8 md:mb-10" />
        <div className="grid gap-5 xl:grid-cols-3">
          {experience.items.map((item, index) => (
            <VisualReveal key={item.title} delay={index * 45}>
              <div className="overflow-hidden rounded-[26px] border border-white/85 bg-white shadow-[0_18px_34px_rgba(15,23,42,0.06)]">
                <div className="relative aspect-[1.18/1] overflow-hidden">
                  <ImageWithFallback src={item.image} alt={item.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,28,0.02)_0%,rgba(8,14,28,0.34)_100%)]" />
                  <div className="absolute left-4 top-4 rounded-full border border-white/24 bg-black/12 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/88 backdrop-blur-sm">
                    {item.label}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="max-w-[12ch] text-[26px] leading-[1] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-[28ch] text-sm leading-7 text-slate-600">{item.description}</p>
                </div>
              </div>
            </VisualReveal>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}

export function DestinationRouteStaySection({
  content,
  travelFlow,
  localRhythm,
}: {
  content: DestinationEditorialData['routeStay'];
  travelFlow: DestinationEditorialData['travelFlow'];
  localRhythm: string[];
}) {
  return (
    <section id="route-stay" className="bg-white py-18 md:py-24">
      <PageContainer>
        <SectionIntro eyebrow={content.eyebrow} title={content.title} description={content.description} className="mb-8 md:mb-10" />
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <VisualReveal>
            <div className="rounded-[30px] border border-slate-200 bg-[#fbfcff] p-6 shadow-[0_18px_42px_rgba(15,23,42,0.05)] md:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">{travelFlow.eyebrow}</p>
              <h3 className="mt-4 max-w-[15ch] text-[clamp(1.8rem,3vw,3rem)] leading-[0.98] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                {travelFlow.title}
              </h3>
              <p className="mt-4 max-w-[36ch] text-sm leading-7 text-slate-600">{travelFlow.description}</p>

              <div className="mt-8 space-y-5">
                {travelFlow.timeline.map((item, index) => (
                  <div key={`${item.day}-${item.time}-${index}`} className="grid gap-4 rounded-[24px] border border-slate-200 bg-white p-5 md:grid-cols-[120px_1fr]">
                    <div className="border-slate-200 md:border-r md:pr-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7f92d9]">{item.day}</p>
                      <p className="mt-2 text-[22px] leading-none tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                        {item.time}
                      </p>
                    </div>
                    <div>
                      <h4 className="max-w-[16ch] text-[22px] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                        {item.title}
                      </h4>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </VisualReveal>

          <div className="grid gap-5">
            {travelFlow.planner.map((item, index) => (
              <VisualReveal key={item.label} delay={index * 45}>
                <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-[0_14px_32px_rgba(15,23,42,0.05)]">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">{item.label}</p>
                  <h4 className="mt-3 max-w-[10ch] text-[30px] leading-[0.98] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                    {item.value}
                  </h4>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{item.note}</p>
                </div>
              </VisualReveal>
            ))}

            <VisualReveal delay={150}>
              <div className="rounded-[26px] border border-[#d7e1ff] bg-[#eef3ff] p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7f92d9]">Local rhythm</p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {localRhythm.map((item) => (
                    <span key={item} className="rounded-full border border-[#d7e1ff] bg-white/80 px-3.5 py-2 text-[12px] font-medium text-[#5B74D6]">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </VisualReveal>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function DestinationCampOffering({
  content,
  camps,
}: {
  content: DestinationEditorialData['campOffering'];
  camps: UpcomingCamp[];
}) {
  if (!camps.length) return null;

  return (
    <section id="camp-offering" className="bg-[#edf3ff] py-18 md:py-24">
      <PageContainer>
        <SectionIntro eyebrow={content.eyebrow} title={content.title} description={content.description} className="mb-8 md:mb-10" />
        <div className="grid gap-6">
          {camps.map((camp, index) => (
            <VisualReveal key={camp.id} delay={index * 55}>
              <Link
                to={`/camps/${camp.id}`}
                className="group relative block overflow-hidden rounded-[34px] bg-slate-100 shadow-[0_24px_60px_rgba(15,23,42,0.08)]"
              >
                <ImageWithFallback src={camp.image} alt={camp.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,10,20,0.06)_0%,rgba(7,10,20,0.14)_36%,rgba(7,10,20,0.72)_100%)]" />
                <div className="relative z-10 flex min-h-[340px] flex-col justify-between p-6 md:min-h-[420px] md:p-8">
                  <div className="flex flex-wrap gap-2">
                    <DataPill light>{camp.duration}</DataPill>
                    {camp.date && (
                      <span className="rounded-full border border-white/24 bg-white/12 px-3.5 py-2 text-[11px] font-medium text-white/86 backdrop-blur-sm">
                        {camp.date}
                      </span>
                    )}
                  </div>

                  <div className="max-w-[40rem]">
                    <h3 className="max-w-[14ch] text-[clamp(1.9rem,3.5vw,3.2rem)] leading-[0.97] tracking-tight text-white" style={{ fontWeight: 700 }}>
                      {camp.title}
                    </h3>
                    <p className="mt-4 max-w-[38ch] text-[15px] leading-7 text-white/76">
                      {camp.overview || camp.subtitle}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {camp.highlights && camp.highlights.slice(0, 4).map((tag: string) => (
                        <span key={tag} className="rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-[11px] text-white/84 backdrop-blur-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#b9f6fb] transition-all duration-300 group-hover:gap-3">
                      Xem camp
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </VisualReveal>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}

export function DestinationFinalCta({
  content,
}: {
  content: DestinationEditorialData['finalCta'];
}) {
  return (
    <section className="bg-white py-20 md:py-28">
      <PageContainer>
        <Reveal>
          <div className="mx-auto max-w-[900px] text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-400">{content.eyebrow}</p>
            <h2 className="mx-auto mt-4 max-w-[14ch] text-[clamp(2rem,4vw,4rem)] leading-[0.96] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
              {content.title}
            </h2>
            <p className="mx-auto mt-4 max-w-[36ch] text-[15px] leading-7 text-slate-600">{content.description}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <PrimaryLinkButton to="/apply">Nhận tư vấn</PrimaryLinkButton>
              <SecondaryLinkButton to="/camps">Xem camp</SecondaryLinkButton>
            </div>
          </div>
        </Reveal>
      </PageContainer>
    </section>
  );
}

export function DestinationImageLightbox({
  item,
  onClose,
}: {
  item: LightboxImage | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={Boolean(item)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-[min(1200px,94vw)] border-slate-200 bg-white p-4 sm:p-5">
        {item ? (
          <>
            <DialogTitle className="text-[18px] font-semibold text-slate-950">{item.title || 'Khoảnh khắc điểm đến'}</DialogTitle>
            <DialogDescription className="text-[13px] text-slate-500">{item.caption || 'Destination showcase'}</DialogDescription>
            <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-slate-50">
              <ImageWithFallback src={item.image} alt={item.title || 'Destination image'} className="max-h-[78vh] w-full object-contain" />
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
