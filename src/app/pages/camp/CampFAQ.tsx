'use client';

import { useRef, useState } from 'react';
import { Link } from '../../lib/nextNavigation';
import { ArrowRight, ChevronDown } from 'lucide-react';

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
} from '../../components/camp/CampSiteUI';
import { CAMP_IMAGES, CAMP_FAQ } from '../../data/campData';
import { usePageSEO } from '../../hooks/usePageSEO';

export default function CampFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  usePageSEO(
    'FAQ training camp | Câu hỏi thường gặp về race-cation Gopeaks',
    'Giải đáp các câu hỏi thường gặp về training camp, race-cation, lưu trú, open water, người thân đi cùng và cách đăng ký cùng Gopeaks.',
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f7ff] text-slate-950">
      <CampNavigation />

      <PageHero
        eyebrow="FAQ"
        title={<>Câu hỏi thường gặp.</>}
        description="Level, lịch camp, chi phí và những thứ cần biết trước khi đặt chỗ."
        image={CAMP_IMAGES.resort}
        chips={['Level', 'Logistics', 'Open water', 'Đăng ký']}
        metrics={[
          { label: 'Câu hỏi', value: String(CAMP_FAQ.length) },
          { label: 'Chủ đề', value: 'Level & logistics' },
          { label: 'Đặt chỗ', value: 'Online' },
          { label: 'Phản hồi', value: 'Trong 24h' },
        ]}
        compact
      />

      <section className="bg-white py-16 text-slate-950">
        <PageContainer>
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              eyebrow="FAQ"
              title="Trả lời thẳng."
            />

            <div className="space-y-2">
              {CAMP_FAQ.map((faq, index) => {
                const open = openIndex === index;

                return (
                  <Reveal key={faq.q} delay={index * 30}>
                    <div className={`rounded-[16px] border backdrop-blur-xl transition-all duration-300 ${open ? 'border-[#2C4ACE]/20 bg-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_24px_rgba(44,74,206,0.08)]' : 'border-white/40 bg-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_12px_rgba(15,23,42,0.03)] hover:border-white/60 hover:bg-white/70'}`}>
                      <button
                        type="button"
                        onClick={() => setOpenIndex(open ? null : index)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span className="text-[15px] leading-7 text-slate-950" style={{ fontWeight: 600 }}>
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform duration-300 ${open ? 'rotate-180 text-[#2C4ACE]' : 'text-slate-400'}`}
                        />
                      </button>
                      <div
                        className="grid transition-all duration-300"
                        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                      >
                        <div className="overflow-hidden">
                          <div className="px-5 pb-4">
                            <p className="text-sm leading-7 text-slate-600">{faq.a}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="mt-8">
              <div className="border-t border-slate-200 pt-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">Vẫn còn băn khoăn</p>
                <h3 className="mt-4 max-w-2xl text-[clamp(1.8rem,4vw,3rem)] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                  Nếu câu trả lời bạn cần mang tính cá nhân hơn, hãy để team tư vấn trực tiếp.
                </h3>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <PrimaryLinkButton to="/apply">Đăng ký tư vấn</PrimaryLinkButton>
                  <Link
                    to="/camps"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    Xem camp đang mở
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </PageContainer>
      </section>

      <CampFooter />
      <ChatBubble />
    </div>
  );
}
