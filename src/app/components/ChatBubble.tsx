import { MessageCircle, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from '../lib/nextNavigation';

export function ChatBubble() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-[80] inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
          style={{
            background: 'linear-gradient(135deg, #2C4ACE, #162E97)',
            boxShadow: '0 18px 40px rgba(44,74,206,0.24)',
          }}
          aria-label="Mở hỗ trợ nhanh"
        >
          <MessageCircle className="h-4 w-4" />
          Hỗ trợ nhanh
        </button>
      ) : (
        <div className="fixed bottom-6 right-6 z-[80] w-[360px] overflow-hidden rounded-[28px] border border-slate-200 bg-white text-slate-950 shadow-[0_30px_80px_rgba(2,8,23,0.14)]">
          <div className="flex items-start justify-between border-b border-slate-200 bg-[linear-gradient(135deg,rgba(239,245,255,1),rgba(230,255,253,0.86))] px-5 py-4">
            <div>
              <div className="text-sm font-semibold text-slate-950">Gopeaks Support</div>
              <p className="mt-1 text-[12px] leading-5 text-slate-600">
                Team sẽ giúp bạn chọn camp, xem chỗ còn và tư vấn nhanh về lưu trú hoặc người đi cùng.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-950"
              aria-label="Đóng hỗ trợ"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3 p-4">
            <Link
              to="/apply"
              className="block rounded-[22px] border border-slate-200 bg-[#f8fbff] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#dbe4ff]"
            >
              <div className="text-sm font-semibold text-slate-950">Tư vấn chọn camp</div>
              <p className="mt-1 text-[13px] leading-6 text-slate-600">
                Phù hợp nếu bạn đang phân vân giữa Bàu Trắng, Phú Quốc hay race week Đà Nẵng.
              </p>
            </Link>

            <Link
              to="/lien-he"
              className="block rounded-[22px] border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#dbe4ff]"
            >
              <div className="text-sm font-semibold text-slate-950">Xem địa chỉ & liên hệ</div>
              <p className="mt-1 text-[13px] leading-6 text-slate-600">
                Văn phòng, email và hotline của Gopeaks được đặt ở đây để bạn kiểm tra nhanh.
              </p>
            </Link>

            <a
              href="tel:0866036099"
              className="flex items-start gap-3 rounded-[22px] border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#dbe4ff]"
            >
              <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#eef2ff] text-[#2C4ACE]">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-950">Gọi ngay cho team</div>
                <p className="mt-1 text-[13px] leading-6 text-slate-600">0866 036 099</p>
              </div>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
