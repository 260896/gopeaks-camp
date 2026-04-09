'use client';

import { Link } from '../../lib/nextNavigation';
import { ArrowRight, Calendar, Compass, MapPin } from 'lucide-react';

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
  SectionHeading,
  VisualReveal,
} from '../../components/camp/CampSiteUI';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { DESTINATION_DIRECTORY } from '../../data/destinationDetailContent';
import { usePageSEO } from '../../hooks/usePageSEO';

export default function Destinations() {
  usePageSEO(
    'Điểm đến race-cation | Phú Quốc, Bàu Trắng, Đà Nẵng cùng Gopeaks',
    'Khám phá các điểm đến training camp và race-cation của Gopeaks với trải nghiệm thiên về hình ảnh, nhịp tập và chất lượng lưu trú.',
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f7ff] text-slate-950">
      <CampNavigation />

      <PageHero
        eyebrow="Điểm đến"
        title={<>Chọn điểm đến theo kiểu chuyến đi bạn muốn.</>}
        description="Bàu Trắng, Phú Quốc và Đà Nẵng. Mỗi nơi có một nhịp tập, một mood ảnh và một cách tận hưởng rất khác."
        image={DESTINATION_DIRECTORY[0].image}
        chips={['Coast', 'Race rehearsal', 'Recovery stay']}
        metrics={[
          { label: 'Điểm đến', value: String(DESTINATION_DIRECTORY.length) },
          { label: 'Camp đang mở', value: '3' },
          { label: 'Bờ biển', value: 'Miền Trung và Nam' },
          { label: 'Xuất phát', value: 'Bay hoặc road trip' },
        ]}
      />

      <section className="bg-white py-16 text-slate-950">
        <PageContainer>
          <SectionHeading
            eyebrow="Điểm đến"
            title="Mỗi nơi có một chất riêng."
            description="Ít chữ hơn, hình ảnh và trải nghiệm đi trước."
          />

          <div className="space-y-12">
            {DESTINATION_DIRECTORY.map((destination, index) => (
              <VisualReveal key={destination.id} delay={index * 60}>
                <Link
                  to={`/destinations/${destination.id}`}
                  className={`grid gap-6 overflow-hidden border-t border-slate-200 pt-8 transition-all duration-300 hover:translate-y-[-2px] ${
                    index % 2 === 0 ? 'lg:grid-cols-[1.08fr_0.92fr]' : 'lg:grid-cols-[0.92fr_1.08fr]'
                  }`}
                >
                  <div className={`relative min-h-[380px] overflow-hidden rounded-[28px] ${index % 2 !== 0 ? 'lg:order-2' : ''}`}>
                    <ImageWithFallback
                      src={destination.image}
                      alt={destination.name}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,10,18,0.05),rgba(5,10,18,0.34)_100%)]" />
                    <div className="absolute left-5 top-5">
                      <DataPill>{destination.tagline}</DataPill>
                    </div>
                  </div>

                  <div className={`flex flex-col justify-between px-0 py-2 lg:px-8 ${index % 2 !== 0 ? 'lg:order-1' : ''}`}>
                    <div>
                      <h2
                        className="max-w-[9ch] text-[clamp(2.1rem,4vw,3.5rem)] leading-[0.98] tracking-tight text-slate-950"
                        style={{ fontWeight: 700, textWrap: 'balance' }}
                      >
                        {destination.name}
                      </h2>
                      <p className="mt-4 max-w-[44ch] text-[15px] leading-7 text-slate-600">{destination.description}</p>

                      <div className="mt-7 grid gap-0 divide-y divide-slate-100 border-y border-slate-100 md:grid-cols-3 md:divide-x md:divide-y-0">
                        {[
                          { icon: Compass, label: 'Phù hợp', value: destination.bestFor },
                          { icon: Calendar, label: 'Mùa đẹp', value: destination.season },
                          { icon: MapPin, label: 'Di chuyển', value: destination.airport },
                        ].map((item) => (
                          <div key={item.label} className="py-4 md:px-4 md:py-3">
                            <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                              <item.icon className="h-3.5 w-3.5" />
                              {item.label}
                            </div>
                            <p className="mt-2 text-sm leading-6 text-slate-600">{item.value}</p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap gap-2">
                        {destination.terrain.map((item) => (
                          <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500">
                            {item}
                          </span>
                        ))}
                        {destination.disciplines.map((item) => (
                          <span key={item} className="rounded-full bg-[#eef2ff] px-3 py-2 text-xs font-semibold text-[#2C4ACE]">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-[#d8e2ff] bg-[#f7f9ff] px-4 py-2.5 text-sm font-semibold transition-all duration-300 hover:gap-3" style={{ color: BRAND }}>
                      Khám phá {destination.name}
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>
              </VisualReveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <div className="border-t border-slate-200 pt-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">Chưa chắc nên đi đâu</p>
              <h3 className="mt-4 max-w-[16ch] text-[clamp(1.8rem,4vw,3rem)] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                Hãy bắt đầu từ target race hoặc kiểu chuyến đi bạn muốn.
              </h3>
              <p className="mt-4 max-w-[44ch] text-sm leading-7 text-slate-500">
                Team sẽ giúp bạn chọn điểm đến phù hợp với lịch, trình độ và nhu cầu đi cùng người thân nếu có.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <PrimaryLinkButton to="/apply">Nhận tư vấn điểm đến</PrimaryLinkButton>
                <SecondaryLinkButton to="/camps">Xem camp đang mở</SecondaryLinkButton>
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
