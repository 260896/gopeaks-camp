'use client';

import { useEffect, useState } from 'react';
import { Link } from '../../lib/nextNavigation';
import { ArrowRight, Calendar, CheckCircle2, Clock, MapPin, Users } from 'lucide-react';

import { CampNavigation } from '../../components/CampNavigation';
import { CampFooter } from '../../components/CampFooter';
import { ChatBubble } from '../../components/ChatBubble';
import {
  BRAND,
  DataPill,
  PageContainer,
  PageHero,
  PrimaryLinkButton,
  Reveal,
  SecondaryLinkButton,
  VisualReveal,
} from '../../components/camp/CampSiteUI';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { CAMP_IMAGES, UPCOMING_CAMPS, type UpcomingCamp } from '../../data/campData';
import { usePageSEO } from '../../hooks/usePageSEO';
import { fetchWPCamps, mapWPCampToUpcomingCamp } from '../../lib/wordpress';
import { getCamps } from '../../lib/api';

type CampStatus = 'past' | 'next' | 'upcoming';

function getCampMonth(dateStr: string): number {
  const match = dateStr.match(/tháng\s*(\d+)/i);
  return match ? parseInt(match[1]) : 12;
}

function computeStatuses(campsList: UpcomingCamp[]): Map<string, CampStatus> {
  const now = new Date();
  const nowMonth = (now.getFullYear() - 2026) * 12 + now.getMonth() + 1;

  const sorted = [...campsList].sort(
    (a, b) => getCampMonth(a.date) - getCampMonth(b.date),
  );

  const map = new Map<string, CampStatus>();
  let nextAssigned = false;

  for (const camp of sorted) {
    const m = getCampMonth(camp.date);
    if (m < nowMonth) {
      map.set(camp.id, 'past');
    } else if (!nextAssigned) {
      map.set(camp.id, 'next');
      nextAssigned = true;
    } else {
      map.set(camp.id, 'upcoming');
    }
  }
  return map;
}

const STATUS_CONFIG = {
  past: {
    badge: 'Đã diễn ra',
    badgeCls: 'bg-slate-100 text-slate-400',
    dotCls: 'bg-slate-300',
    lineCls: 'bg-slate-200',
    cardCls: 'opacity-70',
    imgOverlay: 'bg-black/30',
  },
  next: {
    badge: 'Camp tiếp theo',
    badgeCls: 'bg-[#162E97] text-white',
    dotCls: 'bg-[#2C4ACE] ring-4 ring-[#2C4ACE]/20',
    lineCls: 'bg-[#2C4ACE]',
    cardCls: 'ring-2 ring-[#2C4ACE]/30',
    imgOverlay: '',
  },
  upcoming: {
    badge: 'Sắp tới',
    badgeCls: 'bg-[#eef2ff] text-[#2C4ACE]',
    dotCls: 'bg-[#93a3e8]',
    lineCls: 'bg-slate-200',
    cardCls: '',
    imgOverlay: '',
  },
};

const TIMELINE_MONTHS = [
  { label: 'T1', pos: 1 }, { label: 'T2', pos: 2 }, { label: 'T3', pos: 3 },
  { label: 'T4', pos: 4 }, { label: 'T5', pos: 5 }, { label: 'T6', pos: 6 },
  { label: 'T7', pos: 7 }, { label: 'T8', pos: 8 }, { label: 'T9', pos: 9 },
  { label: 'T10', pos: 10 }, { label: 'T11', pos: 11 }, { label: 'T12', pos: 12 },
];

export default function UpcomingCamps() {
  const [camps, setCamps] = useState<UpcomingCamp[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCamps() {
      try {
        const wpData = await fetchWPCamps();
        if (wpData && wpData.length > 0) {
          const mapped = wpData.map(mapWPCampToUpcomingCamp) as UpcomingCamp[];
          // Sort camps by month once loaded
          const sorted = mapped.sort((a, b) => getCampMonth(a.date) - getCampMonth(b.date));
          setCamps(sorted);
        }
      } catch (err) {
        console.error('Failed to load camps from WordPress:', err);
      } finally {
        setLoading(false);
      }
    }
    loadCamps();
  }, []);

  const heroImage = camps[0]?.image ?? CAMP_IMAGES.coastalRoad;
  const statusMap = computeStatuses(camps);

  usePageSEO(
    'Camps sắp tới | Training camp triathlon, đạp xe và race-cation Gopeaks',
    'Khám phá các training camp sắp tới của Gopeaks theo điểm đến, bộ môn và thời gian. So sánh nhanh camp để chọn race-cation phù hợp nhất.',
  );

  const nowMonth = new Date().getMonth() + 1;
  const nowPct = ((nowMonth - 0.5) / 12) * 100;

  if (loading && camps.length === 0) {
    return (
      <div className="min-h-screen overflow-x-hidden bg-[#f4f7ff] text-slate-950">
        <CampNavigation />
        <PageHero
          eyebrow="Đang tải dữ liệu..."
          title={
            <>
              <div className="h-12 w-[60%] rounded-lg bg-white/20 animate-pulse mt-2" />
              <div className="h-6 w-[80%] rounded bg-white/20 animate-pulse mt-6" />
            </>
          }
          description=""
          image=""
          chips={['Loading', '...', '']}
          metrics={[
            { label: 'Camp trong năm', value: '...' },
            { label: 'Điểm đến', value: '...' },
            { label: 'Quy mô tối đa', value: '...' },
            { label: 'Còn chỗ', value: '...' },
          ]}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f7ff] text-slate-950">
      <CampNavigation />

      <PageHero
        eyebrow="Lịch camp 2026"
        title={<>Ba camp, ba thời điểm trong năm.</>}
        description="Mỗi camp diễn ra một lần, cố định trong năm. Chọn đúng thời điểm phù hợp với lịch race của bạn."
        image={heroImage}
        chips={['Training camp triathlon', 'Race-cation Việt Nam', 'Nhóm giới hạn']}
        metrics={[
          { label: 'Camp trong năm', value: String(camps.length) },
          { label: 'Điểm đến', value: '3' },
          { label: 'Quy mô tối đa', value: '24 người' },
          { label: 'Còn chỗ', value: String(camps.reduce((s, c) => s + (c.seatsLeft ?? 0), 0)) },
        ]}
      />

      {/* ── Year timeline strip ── */}
      <div className="bg-white border-b border-slate-100">
        <PageContainer>
          <Reveal>
            <div className="py-8">
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">Lịch năm 2026</p>

              <div className="relative">
                {/* Month labels */}
                <div className="flex justify-between">
                  {TIMELINE_MONTHS.map((m) => (
                    <span
                      key={m.label}
                      className={`text-[10px] font-medium ${m.pos === nowMonth ? 'font-bold text-[#2C4ACE]' : 'text-slate-300'}`}
                    >
                      {m.label}
                    </span>
                  ))}
                </div>

                {/* Base track */}
                <div className="relative mt-3 h-1.5 rounded-full bg-slate-100">
                  {/* Progress fill up to now */}
                  <div
                    className="absolute left-0 top-0 h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${nowPct}%`,
                      background: 'linear-gradient(90deg, #93a3e8 0%, #2C4ACE 100%)',
                    }}
                  />

                  {/* Camp dots */}
                  {camps.map((camp) => {
                    const month = getCampMonth(camp.date);
                    const pct = ((month - 0.5) / 12) * 100;
                    const status = statusMap.get(camp.id) ?? 'upcoming';
                    const cfg = STATUS_CONFIG[status];
                    return (
                      <div
                        key={camp.id}
                        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                        style={{ left: `${pct}%` }}
                      >
                        <div className={`h-4 w-4 rounded-full border-2 border-white ${cfg.dotCls}`} />
                      </div>
                    );
                  })}

                  {/* NOW indicator */}
                  <div
                    className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${nowPct}%` }}
                  >
                    <div className="h-3 w-3 rounded-full border-2 border-white bg-[#2C4ACE] shadow-[0_0_0_3px_rgba(44,74,206,0.22)]" />
                  </div>
                </div>

                {/* "Hôm nay" label above NOW indicator */}
                <div className="relative h-5">
                  <div
                    className="absolute -translate-x-1/2"
                    style={{ left: `${nowPct}%` }}
                  >
                    <span className="whitespace-nowrap text-[10px] font-bold text-[#2C4ACE]">Hôm nay</span>
                  </div>
                </div>

                {/* Camp labels + dates below dots */}
                <div className="relative mt-1 h-12">
                  {camps.map((camp) => {
                    const month = getCampMonth(camp.date);
                    const pct = ((month - 0.5) / 12) * 100;
                    const status = statusMap.get(camp.id) ?? 'upcoming';
                    const cfg = STATUS_CONFIG[status];
                    return (
                      <div
                        key={camp.id}
                        className="absolute -translate-x-1/2"
                        style={{ left: `${pct}%` }}
                      >
                        <span className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold ${cfg.badgeCls}`}>
                          {camp.destinationName}
                        </span>
                        <div className="mt-1 text-center text-[9px] font-medium text-slate-400">{camp.date}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </PageContainer>
      </div>

      {/* ── Camp cards ── */}
      <section className="bg-white py-14 text-slate-950">
        <PageContainer>
          <div className="space-y-6">
            {camps.map((camp, index) => {
              const status = statusMap.get(camp.id) ?? 'upcoming';
              const cfg = STATUS_CONFIG[status];
              const isPast = status === 'past';
              const isNext = status === 'next';

              return (
                <VisualReveal key={camp.id} delay={index * 60}>
                  <div className={`relative overflow-hidden rounded-[28px] border border-slate-200/70 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_50px_rgba(15,23,42,0.08)] ${cfg.cardCls}`}>

                    {/* Status stripe on left edge */}
                    <div
                      className={`absolute left-0 top-0 h-full w-1 ${isNext ? 'bg-[#2C4ACE]' : isPast ? 'bg-slate-200' : 'bg-[#93a3e8]'}`}
                    />

                    {isPast ? (
                      /* Past camps: use div so nested links work */
                      <div className="grid md:grid-cols-[320px_1fr_200px]">
                        <div className="relative min-h-[220px] overflow-hidden md:min-h-0">
                          <ImageWithFallback
                            src={camp.image}
                            alt={camp.title}
                            className="absolute inset-0 h-full w-full object-cover grayscale"
                          />
                          <div className={`absolute inset-0 ${cfg.imgOverlay || 'bg-[linear-gradient(180deg,rgba(5,10,18,0.02),rgba(5,10,18,0.18)_100%)]'}`} />
                          <div className="absolute left-4 top-4">
                            <DataPill>{camp.destinationName}</DataPill>
                          </div>
                        </div>

                        <div className="flex flex-col justify-between p-6 md:p-7">
                          <div>
                            <div className="flex flex-wrap items-center gap-3">
                              <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${cfg.badgeCls}`}>
                                <CheckCircle2 className="h-3 w-3" />
                                {cfg.badge}
                              </span>
                              <span className="inline-flex items-center gap-1.5 text-[13px] text-slate-400">
                                <Calendar className="h-3.5 w-3.5" />
                                {camp.date}
                              </span>
                              <span className="inline-flex items-center gap-1.5 text-[13px] text-slate-400">
                                <Users className="h-3.5 w-3.5" />
                                Đã đủ chỗ
                              </span>
                            </div>
                            <h2 className="mt-4 text-[clamp(1.5rem,3vw,2.2rem)] leading-[1.06] tracking-tight text-slate-400" style={{ fontWeight: 700 }}>
                              {camp.title}
                            </h2>
                            <p className="mt-2 text-[14px] leading-7 text-slate-400">{camp.subtitle}</p>
                            <div className="mt-4 flex flex-wrap gap-2">
                              <span className="inline-flex items-center gap-1.5 text-[12px] text-slate-400">
                                <MapPin className="h-3.5 w-3.5" />
                                {camp.destinationName}
                              </span>
                              {(Array.isArray(camp.disciplines) ? camp.disciplines : []).slice(0, 3).map((d) => (
                                <span key={d} className="rounded-full border border-slate-200 bg-[#f6f8fc] px-2.5 py-1 text-[11px] font-medium text-slate-400">
                                  {d}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col justify-between border-t border-slate-100 bg-slate-50 p-6 md:border-l md:border-t-0">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300">Camp đã qua</p>
                            <p className="mt-3 text-[13px] leading-6 text-slate-400">Xem lại câu chuyện từ camp này.</p>
                            <Link
                              to="/stories"
                              className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-slate-400 transition-all duration-300 hover:gap-3 hover:text-slate-600"
                            >
                              Xem stories
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Active camps: use Link for full-card navigation */
                      <Link
                        to={`/camps/${camp.id}`}
                        className="group grid md:grid-cols-[320px_1fr_200px]"
                      >
                        <div className="relative min-h-[220px] overflow-hidden md:min-h-0">
                          <ImageWithFallback
                            src={camp.image}
                            alt={camp.title}
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                          />
                          <div className={`absolute inset-0 ${cfg.imgOverlay || 'bg-[linear-gradient(180deg,rgba(5,10,18,0.02),rgba(5,10,18,0.18)_100%)]'}`} />
                          <div className="absolute left-4 top-4">
                            <DataPill>{camp.destinationName}</DataPill>
                          </div>
                          {isNext && (
                            <div className="absolute right-4 top-4 rounded-full bg-[#162E97] px-3 py-1 text-[11px] font-bold text-white">
                              Camp tiếp theo
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col justify-between p-6 md:p-7">
                          <div>
                            <div className="flex flex-wrap items-center gap-3">
                              <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${cfg.badgeCls}`}>
                                <Clock className="h-3 w-3" />
                                {cfg.badge}
                              </span>
                              <span className="inline-flex items-center gap-1.5 text-[13px] text-slate-400">
                                <Calendar className="h-3.5 w-3.5" />
                                {camp.date}
                              </span>
                              <span className="inline-flex items-center gap-1.5 text-[13px] text-slate-400">
                                <Users className="h-3.5 w-3.5" />
                                {`${camp.seatsLeft} chỗ còn`}
                              </span>
                            </div>
                            <h2 className="mt-4 text-[clamp(1.5rem,3vw,2.2rem)] leading-[1.06] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                              {camp.title}
                            </h2>
                            <p className="mt-2 text-[14px] leading-7 text-slate-500">{camp.subtitle}</p>
                            <div className="mt-4 flex flex-wrap gap-2">
                              <span className="inline-flex items-center gap-1.5 text-[12px] text-slate-400">
                                <MapPin className="h-3.5 w-3.5" />
                                {camp.destinationName}
                              </span>
                              {(Array.isArray(camp.disciplines) ? camp.disciplines : []).slice(0, 3).map((d) => (
                                <span key={d} className="rounded-full border border-slate-200 bg-[#f6f8fc] px-2.5 py-1 text-[11px] font-medium text-slate-500">
                                  {d}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="mt-5 flex flex-wrap gap-2">
                            {(Array.isArray(camp.highlights) ? camp.highlights : []).map((h) => (
                              <span key={h} className="rounded-full bg-[#eef2ff] px-2.5 py-1 text-[11px] font-semibold text-[#2C4ACE]">
                                {h}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col justify-between border-t border-slate-100 bg-[#f9fbff] p-6 md:border-l md:border-t-0">
                          <div>
                            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">Giá từ</div>
                            <div className="mt-2 text-[28px] leading-none tracking-tight" style={{ color: BRAND, fontWeight: 700 }}>
                              {camp.priceFrom}
                            </div>

                            <p className="mt-2 text-[13px] text-slate-400">{camp.duration}</p>
                          </div>
                          <div className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold transition-all duration-300 group-hover:gap-3" style={{ color: BRAND }}>
                            Xem chi tiết
                            <ArrowRight className="h-4 w-4" />
                          </div>
                        </div>
                      </Link>
                    )}
                  </div>
                </VisualReveal>
              );
            })}
          </div>
        </PageContainer>
      </section>

      <section className="bg-white py-16 text-slate-950">
        <PageContainer>
          <Reveal>
            <div className="border-t border-slate-200 pt-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">Chưa chắc camp nào</p>
              <h3 className="mt-4 max-w-2xl text-[clamp(1.8rem,4vw,3rem)] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                Để team tư vấn đúng camp theo lịch race và mục tiêu của bạn.
              </h3>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <PrimaryLinkButton to="/apply">Nhận tư vấn</PrimaryLinkButton>
                <SecondaryLinkButton to="/destinations">Xem điểm đến</SecondaryLinkButton>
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
