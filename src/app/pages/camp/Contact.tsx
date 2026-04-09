'use client';

import { Mail, MapPin, Phone } from 'lucide-react';

import { CampNavigation } from '../../components/CampNavigation';
import { CampFooter } from '../../components/CampFooter';
import { ChatBubble } from '../../components/ChatBubble';
import {
  PageContainer,
  PageHero,
  PrimaryLinkButton,
  Reveal,
  SectionHeading,
  SecondaryLinkButton,
  VisualReveal,
} from '../../components/camp/CampSiteUI';
import { CAMP_IMAGES } from '../../data/campData';
import { usePageSEO } from '../../hooks/usePageSEO';

const offices = [
  {
    name: 'Gopeaks Phú Mỹ Hưng',
    address: '210 Phạm Thái Bường, Khu phố Mỹ Hoàng, phường Tân Hưng, Thành phố Hồ Chí Minh, Việt Nam',
  },
  {
    name: 'Gopeaks Thủ Thiêm',
    address: 'Tầng 1 (trệt), tòa Lake View 2, căn LV2-00.10, số 21 Tố Hữu, Thủ Thiêm, Thủ Đức, Thành phố Hồ Chí Minh, Việt Nam',
  },
];

export default function Contact() {
  usePageSEO(
    'Liên hệ Gopeaks | Hotline, email và địa chỉ training camp',
    'Thông tin liên hệ Gopeaks gồm hotline, email, mã số thuế và địa chỉ văn phòng để bạn nhận tư vấn về training camp và race-cation.',
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f7ff] text-slate-950">
      <CampNavigation />

      <PageHero
        eyebrow="Liên hệ"
        title={<>Liên hệ nhanh để chốt camp.</>}
        description="Nếu bạn cần hỏi về lịch camp, chỗ còn, lưu trú hoặc người đi cùng, team Gopeaks có thể hỗ trợ từ đây."
        image={CAMP_IMAGES.resort}
        chips={['Hotline', 'Email', 'Địa chỉ văn phòng']}
        metrics={[
          { label: 'Hotline', value: '0866 036 099' },
          { label: 'Email', value: 'info@fitzone.vn' },
          { label: 'Văn phòng', value: '2' },
          { label: 'Mã số thuế', value: '0316663564' },
        ]}
        primaryAction={{ label: 'Nhận tư vấn camp', to: '/apply' }}
        secondaryAction={{ label: 'Xem camps', to: '/camps' }}
        compact
      />

      <section className="bg-white py-16 text-slate-950">
        <PageContainer>
          <SectionHeading
            eyebrow="Kết nối với Gopeaks"
            title="Bạn có thể bắt đầu bằng gọi nhanh, email hoặc ghé văn phòng."
            description="Mọi thông tin dưới đây đã được gom lại để dễ kiểm tra khi cần xác nhận chuyến đi."
          />

          <div className="grid gap-5 lg:grid-cols-3">
            <VisualReveal>
              <a href="tel:0866036099" className="group block rounded-[20px] border border-white/40 bg-white/60 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_16px_rgba(15,23,42,0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/80 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_16px_48px_rgba(15,23,42,0.08)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#eef2ff] text-[#2C4ACE] transition-colors duration-300 group-hover:bg-[#2C4ACE] group-hover:text-white">
                  <Phone className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-[24px] leading-[1.08] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                  Hotline
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">0866 036 099</p>
              </a>
            </VisualReveal>

            <VisualReveal delay={70}>
              <a href="mailto:info@fitzone.vn" className="group block rounded-[20px] border border-white/40 bg-white/60 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_16px_rgba(15,23,42,0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/80 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_16px_48px_rgba(15,23,42,0.08)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#e9fffd] text-[#162E97] transition-colors duration-300 group-hover:bg-[#162E97] group-hover:text-white">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-[24px] leading-[1.08] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                  Email
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">info@fitzone.vn</p>
              </a>
            </VisualReveal>

            <VisualReveal delay={140}>
              <div className="group rounded-[20px] border border-white/40 bg-white/60 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_16px_rgba(15,23,42,0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/80 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_16px_48px_rgba(15,23,42,0.08)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#eef2ff] text-[#2C4ACE] transition-colors duration-300 group-hover:bg-[#2C4ACE] group-hover:text-white">
                  <MapPin className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-[24px] leading-[1.08] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                  Công ty TNHH Gopeaks
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">Mã số thuế: 0316663564</p>
              </div>
            </VisualReveal>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {offices.map((office, index) => (
              <VisualReveal key={office.name} delay={index * 70}>
                <div className="group rounded-[20px] border border-white/40 bg-white/60 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_16px_rgba(15,23,42,0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/80 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_16px_48px_rgba(15,23,42,0.08)]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#eef2ff] text-[#2C4ACE] transition-colors duration-300 group-hover:bg-[#2C4ACE] group-hover:text-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">Văn phòng</p>
                  <h3 className="mt-2 text-[24px] leading-[1.08] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                    {office.name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{office.address}</p>
                </div>
              </VisualReveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <div className="border-t border-slate-200 pt-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">Cần tư vấn nhanh</p>
              <h3 className="mt-4 max-w-2xl text-[clamp(1.8rem,4vw,3rem)] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                Để lại thông tin và team sẽ liên hệ lại trong khung thời gian phù hợp.
              </h3>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <PrimaryLinkButton to="/apply">Đăng ký tư vấn</PrimaryLinkButton>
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
