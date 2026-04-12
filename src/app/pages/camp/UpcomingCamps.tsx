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

export function getCampDateInfo(dateStr: string): { month: number, day: number, exact: number } {
  if (!dateStr) return { month: 12, day: 15, exact: 12 };
  const s = dateStr.toLowerCase().trim();
  let day = 15;
  let month = 12;

  const matchThang = s.match(/tháng\s*(\d+)/);
  if (matchThang) {
    month = parseInt(matchThang[1], 10);
  } else {
    // E.g: 29.03, 14-16.08, 15/11/2026
    const matchDot = s.match(/(\d{1,2})[./](\d{1,2})/);
    if (matchDot) {
      day = parseInt(matchDot[1], 10);
      month = parseInt(matchDot[2], 10);
    }
  }

  return { month, day, exact: month + (day - 15) / 30 };
}

function computeStatuses(campsList: UpcomingCamp[]): Map<string, CampStatus> {
  const now = new Date();
  const nowMonth = (now.getFullYear() - 2026) * 12 + now.getMonth() + 1;

  const sorted = [...campsList].sort(
    (a, b) => getCampDateInfo(a.date).exact - getCampDateInfo(b.date).exact,
  );

  const map = new Map<string, CampStatus>();
  let nextAssigned = false;

  for (const camp of sorted) {
    const m = getCampDateInfo(camp.date).exact;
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
          const sorted = mapped.sort((a, b) => getCampDateInfo(a.date).exact - getCampDateInfo(b.date).exact);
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
  const currentDayPct = (new Date().getDate() / 31) * 100;
  
  const [activeMonth, setActiveMonth] = useState<number>(nowMonth);
  const nextMonth = () => setActiveMonth(m => (m === 12 ? 1 : m + 1));
  const prevMonth = () => setActiveMonth(m => (m === 1 ? 12 : m - 1));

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

  const activeCamps = camps.filter(c => getCampDateInfo(c.date).month === activeMonth);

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
          { label: 'Camp trong tháng', value: String(activeCamps.length) },
          { label: 'Tổng camp năm', value: String(camps.length) },
          { label: 'Quy mô tối đa', value: '24 người' },
          { label: 'Còn chỗ', value: String(camps.reduce((s, c) => s + (c.seatsLeft ?? 0), 0)) },
        ]}
      />

      {/* ── Month timeline strip ── */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="py-6">
              <div className="relative">
                <div className="hidden rounded-[32px] border border-[#e5ebfa] bg-[linear-gradient(180deg,#ffffff_0%,#f7faff_100%)] p-4 shadow-[0_24px_70px_rgba(15,23,42,0.055)] md:block md:p-6">
                  <div className="flex justify-between items-center pb-4 px-2">
                    <div className="flex gap-2">
                       <button onClick={prevMonth} className="px-3 py-1.5 rounded-full bg-white border border-[#e5ebfa] shadow-sm hover:bg-slate-50 hover:text-[#162E97] text-slate-400 font-bold transition-all">&larr;</button>
                       <button onClick={nextMonth} className="px-3 py-1.5 rounded-full bg-white border border-[#e5ebfa] shadow-sm hover:bg-slate-50 hover:text-[#162E97] text-slate-400 font-bold transition-all">&rarr;</button>
                    </div>
                    <div className="text-right">
                      <div className="text-[13px] font-black uppercase tracking-[0.2em] text-[#162E97]">Tháng {activeMonth} / 2026</div>
                    </div>
                  </div>
                  <div className="relative h-[276px] overflow-hidden rounded-[24px] bg-[radial-gradient(circle_at_top,rgba(242,246,255,0.95),rgba(255,255,255,0)_58%)] lg:h-[292px]">
                    {[1, 5, 10, 15, 20, 25, 30].map((day) => {
                      const pct = (day / 31) * 100;
                      return (
                        <div key={`day-label-${day}`} className="absolute -translate-x-1/2 text-center" style={{ left: `${pct}%`, top: '220px' }}>
                          <div className={`text-[11px] font-semibold ${activeMonth === nowMonth && day === new Date().getDate() ? 'text-[#2C4ACE]' : 'text-slate-300'}`}>Ngày {day}</div>
                        </div>
                      );
                    })}
                    <div className="absolute left-0 right-0 h-[5px] rounded-full bg-[#eef2f8]" style={{ top: '198px' }}></div>
                    <div className="absolute h-[5px] rounded-full bg-[linear-gradient(90deg,#c2cffd_0%,#6f88f4_52%,#2C4ACE_100%)] transition-all duration-700" style={{ left: '0px', top: '198px', width: activeMonth < nowMonth ? '100%' : activeMonth === nowMonth ? `${currentDayPct}%` : '0%' }}></div>
                    
                    <div>
                      {activeCamps.map((camp, i) => {
                        const day = getCampDateInfo(camp.date).day;
                        const pct = (day / 31) * 100;
                        const status = statusMap.get(camp.id) ?? 'upcoming';
                        const topOffsets = [24, 70, 116];
                        const top = topOffsets[i % 3];
                        const lineHeight = 156 - top;
                        
                        return (
                          <div key={`desktop-${camp.id}`}>
                            <div className="group absolute -translate-x-1/2 text-center" aria-label={camp.title} style={{ left: `${pct}%`, top: `${top}px`, width: '152px' }}>
                              <div className={`rounded-[20px] border px-4 py-2.5 shadow-[0_12px_28px_rgba(15,23,42,0.07)] transition-all duration-300 ${status === 'next' ? 'border-[#2C4ACE]/20 bg-[#233ca8] text-white' : status === 'past' ? 'border-[#edf1f7] bg-[#f6f8fb] text-slate-500' : 'border-[#e3eaff] bg-white text-[#2C4ACE]'}`}>
                                <div className="text-left text-[12px] font-semibold leading-[1.16] text-balance">{camp.title}</div>
                              </div>
                              <div className="absolute top-full left-1/2 w-px -translate-x-1/2 bg-[linear-gradient(180deg,rgba(216,224,242,0.96),rgba(216,224,242,0.2))]" style={{ height: `${lineHeight}px` }}></div>
                            </div>
                            <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${pct}%`, top: '200.5px' }}>
                              <div className={`h-3.5 w-3.5 rounded-full border-2 border-white shadow-[0_0_0_5px_rgba(255,255,255,0.9)] ${status === 'next' ? 'bg-[#2C4ACE]' : status === 'past' ? 'bg-slate-300' : 'bg-[#93a3e8]'}${status === 'next' ? ' ring-4 ring-[#2C4ACE]/18' : ''}`}></div>
                            </div>
                            <div className="absolute -translate-x-1/2 text-center" style={{ left: `${pct}%`, top: '246px' }}>
                              <div className={`text-[10px] font-bold tracking-[-0.02em] ${status === 'next' ? 'text-[#2C4ACE]' : status === 'past' ? 'text-slate-500' : 'text-[#2C4ACE]'}`}>{camp.date}</div>
                            </div>
                          </div>
                        );
                      })}

                      {activeMonth === nowMonth && (
                        <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${currentDayPct}%`, top: '200.5px' }}>
                          <div className="relative flex h-6 w-6 items-center justify-center rounded-full border border-white bg-[#dce5ff] shadow-[0_0_0_6px_rgba(44,74,206,0.08)]">
                            <div className="pointer-events-none absolute inset-0 rounded-full bg-[#2C4ACE]/30 animate-ping"></div>
                            <div className="h-3 w-3 rounded-full bg-[#2C4ACE] shadow-[0_0_0_2px_white]"></div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="md:hidden">
                  <div className="flex items-center justify-between mb-4 px-2">
                    <button onClick={prevMonth} className="px-3 py-1.5 rounded-full bg-white border border-[#e5ebfa] hover:bg-slate-50 text-slate-400 font-bold">&larr;</button>
                    <div className="text-[13px] font-black uppercase text-[#162E97]">Tháng {activeMonth}</div>
                    <button onClick={nextMonth} className="px-3 py-1.5 rounded-full bg-white border border-[#e5ebfa] hover:bg-slate-50 text-slate-400 font-bold">&rarr;</button>
                  </div>
                  
                  <div className="relative h-20 rounded-[24px] border border-[#e6ebfa] bg-white px-4 shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
                    <div className="absolute left-4 right-4 top-10 h-[3px] rounded-full bg-[#eef2f8]"></div>
                    {activeCamps.map((camp) => {
                      const day = getCampDateInfo(camp.date).day;
                      const pct = (day / 31) * 100;
                      const status = statusMap.get(camp.id) ?? 'upcoming';
                      return (
                        <div key={`mobile-dot-${camp.id}`} className="absolute top-10 -translate-x-1/2 -translate-y-1/2" style={{ left: `calc(${pct}% - 4px)` }}>
                          <div className={`h-3.5 w-3.5 rounded-full border-2 border-white ${status === 'next' ? 'bg-[#2C4ACE] ring-4 ring-[#2C4ACE]/18' : status === 'past' ? 'bg-slate-300' : 'bg-[#93a3e8]'}`}></div>
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="mt-5 grid gap-3">
                    {activeCamps.length === 0 && (
                      <div className="text-center py-6 text-sm text-slate-400">Không có giải đấu nào.</div>
                    )}
                    {activeCamps.map((camp) => {
                      const status = statusMap.get(camp.id) ?? 'upcoming';
                      return (
                        <div key={`mobile-card-${camp.id}`} className={`rounded-[22px] border px-4 py-4 text-left shadow-[0_10px_26px_rgba(15,23,42,0.04)] transition-all duration-300 ${status === 'next' ? 'border-[#cfd8ff] bg-[#f5f7ff]' : 'border-slate-200 bg-white'}`}>
                          <div className="flex items-center justify-between gap-3">
                            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">{camp.date}</div>
                            <span className={`rounded-full px-3 py-1 text-[10px] font-semibold ${status === 'next' ? 'bg-[#162E97] text-white' : status === 'past' ? 'bg-slate-100 text-slate-500' : 'bg-[#eef2ff] text-[#2C4ACE]'}`}>
                              {status === 'next' ? 'Sắp diễn ra' : status === 'past' ? 'Đã diễn ra' : 'Sắp tới'}
                            </span>
                          </div>
                          <div className="mt-2 text-[18px] font-semibold leading-[1.2] text-slate-950 text-balance">{camp.title}</div>
                          <div className="mt-2 text-sm leading-6 text-slate-600">Race week tổ chức tại {camp.destinationName}.</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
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
