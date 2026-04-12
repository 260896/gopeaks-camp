'use client';

import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from '../lib/nextNavigation';

import logoLight from '@/src/imports/Gopeaks_Logo_Light.svg';
import { PAGE_CONTAINER_CLASS } from './camp/CampSiteUI';

const quickLinks = [
  ['Điểm đến', '/destinations'],
  ['Camps', '/camps'],
  ['Huấn luyện viên', '/coaches'],
  ['Câu chuyện', '/stories'],
];

const supportLinks = [
  ['Du lịch & lưu trú', '/travel'],
  ['FAQ', '/faq'],
  ['Liên hệ', '/lien-he'],
  ['Đăng ký camp', '/apply'],
];

export function CampFooter() {
  return (
    <footer className="overflow-hidden bg-white text-slate-950">
      <div className="border-t border-slate-200">
        <div className={`${PAGE_CONTAINER_CLASS} flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-end`}>
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">Gopeaks race-cation</p>
            <h3 className="mt-4 text-[clamp(2rem,4vw,3.8rem)] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
              Chọn camp phù hợp, rồi để team lo phần còn lại.
            </h3>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-slate-600">
              Điểm đến đẹp, lịch gọn và support vừa đủ để bạn tập tốt hơn mà chuyến đi vẫn giữ được cảm giác đáng nhớ.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="tel:0866036099"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_8px_20px_rgba(15,23,42,0.08)]"
            >
              Gọi hotline
            </a>
            <Link
              to="/apply"
              className="inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: 'linear-gradient(135deg, #2C4ACE, #162E97)',
                boxShadow: '0 18px 40px rgba(44,74,206,0.22)',
              }}
            >
              Nhận tư vấn
            </Link>
          </div>
        </div>
      </div>

      <div className={`${PAGE_CONTAINER_CLASS} py-16`}>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img src={logoLight.src} alt="Gopeaks" className="h-16 w-auto" />
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-700">Training Camp</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[#2C4ACE]">Race-cation Việt Nam</div>
              </div>
            </div>

            <p className="mt-6 max-w-sm text-[14px] leading-7 text-slate-600">
              Chúng tôi xây dựng các kỳ tập huấn tập trung vào hiệu quả thực tế, hỗ trợ vận động viên tối ưu từ khâu nghỉ ngơi đến kiến thức thể thao và chiến thuật thi đấu.
            </p>

            <div className="mt-6 space-y-3 text-[14px] text-slate-600">
              <a href="mailto:info@fitzone.vn" className="flex items-center gap-2 transition-colors hover:text-[#162E97]">
                <Mail className="h-4 w-4 text-[#2C4ACE]" />
                info@fitzone.vn
              </a>
              <a href="tel:0866036099" className="flex items-center gap-2 transition-colors hover:text-[#162E97]">
                <Phone className="h-4 w-4 text-[#2C4ACE]" />
                0866 036 099
              </a>
              <Link to="/lien-he" className="inline-flex items-center gap-2 font-semibold text-[#2C4ACE] transition-all hover:gap-3">
                Xem địa chỉ Gopeaks
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">Khám phá</h4>
            <ul className="mt-5 space-y-3">
              {quickLinks.map(([label, href]) => (
                <li key={label}>
                  <Link to={href} className="text-[14px] text-slate-600 transition-all duration-200 hover:text-[#162E97] hover:translate-x-0.5">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">Hỗ trợ</h4>
            <ul className="mt-5 space-y-3">
              {supportLinks.map(([label, href]) => (
                <li key={label}>
                  <Link to={href} className="text-[14px] text-slate-600 transition-all duration-200 hover:text-[#162E97] hover:translate-x-0.5">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">SHOWROOM</h4>
            <div className="mt-5 divide-y divide-slate-200 text-[14px] text-slate-600">
              <div className="pb-4">
                <div className="flex items-center gap-2 font-semibold text-slate-950">
                  <MapPin className="h-4 w-4 text-[#2C4ACE]" />
                  Gopeaks Phú Mỹ Hưng
                </div>
                <p className="mt-2 text-[13px] leading-6">210 Phạm Thái Bường, Khu phố Mỹ Hoàng, phường Tân Phong, Quận 7, TP.HCM.</p>
              </div>
              <div className="pt-4">
                <div className="flex items-center gap-2 font-semibold text-slate-950">
                  <MapPin className="h-4 w-4 text-[#2C4ACE]" />
                  Gopeaks Thủ Thiêm
                </div>
                <p className="mt-2 text-[13px] leading-6">Tầng 1, Lake View 2, 21 Tố Hữu, Thủ Thiêm, TP. Thủ Đức, TP.HCM.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-slate-200 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-[12px] text-slate-500">
            <span>Công ty TNHH Gopeaks</span>
            <span>•</span>
            <span>MST 0316663564</span>
          </div>

          <div className="flex flex-wrap gap-5 text-[12px] text-slate-500">
            <Link to="/lien-he" className="transition-colors hover:text-[#162E97]">
              Liên hệ
            </Link>
            <span>© 2026 Gopeaks</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
