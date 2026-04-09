'use client';

import { Link } from '../../lib/nextNavigation';
import { ArrowRight, BedDouble, Bike, Bus, Coffee, HeartPulse, Users } from 'lucide-react';

import { CampNavigation } from '../../components/CampNavigation';
import { CampFooter } from '../../components/CampFooter';
import { ChatBubble } from '../../components/ChatBubble';
import {
  BRAND,
  PageContainer,
  PageHero,
  PrimaryLinkButton,
  Reveal,
  SectionHeading,
  SecondaryLinkButton,
  VisualReveal,
} from '../../components/camp/CampSiteUI';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import {
  CAMP_IMAGES,
  TRAVEL_SUPPORT_METRICS,
  TRAVEL_SUPPORT_SECTIONS,
} from '../../data/campData';
import { usePageSEO } from '../../hooks/usePageSEO';

const supportIcons = [BedDouble, Bus, Coffee, Bike, HeartPulse, Users];

export default function TravelStay() {
  usePageSEO(
    'Du lịch & lưu trú | Flow di chuyển, ở và support cho training camp Gopeaks',
    'Xem cách Gopeaks tối ưu lưu trú, di chuyển, meal timing và support cho các training camp và race-cation tại Việt Nam.',
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f7ff] text-slate-950">
      <CampNavigation />

      <PageHero
        eyebrow="Du lịch & lưu trú"
        title={<>Ở gần điểm tập thì chuyến đi sẽ nhẹ hơn nhiều.</>}
        description="Chỗ ở gần điểm tập, ít phải di chuyển — những thứ nhỏ giúp chuyến đi nhẹ hơn nhiều."
        image={CAMP_IMAGES.villa}
        chips={['Lưu trú gần điểm tập', 'Di chuyển ít phát sinh', 'Recovery có chủ đích']}
        metrics={[...TRAVEL_SUPPORT_METRICS]}
        compact
      />

      <section className="bg-white py-16 text-slate-950">
        <PageContainer>
          <SectionHeading
            eyebrow="Trước khi đặt chỗ"
            title="Hay được hỏi nhất."
          />

          <div className="grid gap-x-10 gap-y-8 border-t border-slate-200 pt-8 md:grid-cols-2 xl:grid-cols-3">
            {TRAVEL_SUPPORT_SECTIONS.map((section, index) => {
              const Icon = supportIcons[index % supportIcons.length];

              return (
                <VisualReveal key={section.title} delay={index * 60}>
                  <div className="group h-full border-t border-slate-200 pt-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#eef2ff] text-[#2C4ACE] transition-colors duration-300 group-hover:bg-[#2C4ACE] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-[24px] leading-[1.08] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                      {section.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{section.description}</p>
                  </div>
                </VisualReveal>
              );
            })}
          </div>
        </PageContainer>
      </section>

      <section className="bg-[#eef4ff] py-16 text-slate-950">
        <PageContainer>
          <SectionHeading
            eyebrow="Chỗ ở & route"
            title="Gần điểm tập là một lợi thế nhỏ nhưng đáng kể."
            description="Khoảng cách ngắn đồng nghĩa buổi sáng bắt đầu đúng giờ, không ai bỏ lỡ warm-up."
          />

          <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr]">
            <VisualReveal>
              <div className="relative min-h-[420px] overflow-hidden rounded-[24px]">
                <ImageWithFallback src={CAMP_IMAGES.resort} alt="Lưu trú race-cation" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,10,18,0.08),rgba(5,10,18,0.82)_100%)]" />
                <div className="relative z-10 flex h-full flex-col justify-end p-7 md:p-8">
                  <h2 className="max-w-[10ch] text-[clamp(2rem,5vw,4.4rem)] leading-[0.96] tracking-tight text-white" style={{ fontWeight: 700 }}>
                    Recovery tốt bắt đầu từ flow gọn.
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-white/62">
                    Không cần cầu kỳ. Chỉ cần đúng chỗ, đúng timing và ít bước thừa hơn.
                  </p>
                </div>
              </div>
            </VisualReveal>

            <div className="grid gap-10">
              <VisualReveal delay={70}>
                <div className="border-t border-slate-200 pt-6">
                  <h3 className="text-[28px] leading-[1.04] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                    Trước khi đi
                  </h3>
                  <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
                    <li>Team xác nhận điểm hẹn, flow di chuyển và những gì cần chuẩn bị.</li>
                    <li>Checklist cá nhân được giữ ngắn và bám đúng camp bạn chọn.</li>
                    <li>Người đi cùng có thể được tư vấn riêng nếu cần.</li>
                  </ul>
                </div>
              </VisualReveal>

              <VisualReveal delay={120}>
                <div className="border-t border-slate-200 pt-6">
                  <h3 className="text-[28px] leading-[1.04] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                    Trong camp
                  </h3>
                  <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
                    <li>Support tập luyện, route và timing bữa ăn được đặt sẵn.</li>
                    <li>Khoảng nghỉ không bị lấp đầy bằng nội dung thừa.</li>
                    <li>Nhóm nhỏ giúp mọi thứ dễ kiểm soát hơn.</li>
                  </ul>
                </div>
              </VisualReveal>
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="bg-white py-16 text-slate-950">
        <PageContainer>
          <Reveal>
            <div className="border-t border-slate-200 pt-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">Cần team hỗ trợ</p>
              <h3 className="mt-4 max-w-2xl text-[clamp(1.8rem,4vw,3rem)] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                Nếu logistics đang khiến bạn chưa chốt camp, đây là phần team có thể gỡ nhanh nhất.
              </h3>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <PrimaryLinkButton to="/apply">Để lại thông tin</PrimaryLinkButton>
                <SecondaryLinkButton to="/faq">Xem FAQ</SecondaryLinkButton>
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
