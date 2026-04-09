import { AlertCircle } from 'lucide-react';
import { isRouteErrorResponse, Link, useRouteError } from 'react-router';

import { CampNavigation } from '../../components/CampNavigation';
import { CampFooter } from '../../components/CampFooter';
import { ChatBubble } from '../../components/ChatBubble';
import { PageContainer, PrimaryLinkButton, SecondaryLinkButton } from '../../components/camp/CampSiteUI';

export default function CampRouteError() {
  const error = useRouteError();

  const is404 = !error || (isRouteErrorResponse(error) && error.status === 404);

  const title = is404
    ? 'Trang này hiện không còn.'
    : 'Có lỗi xảy ra khi tải nội dung.';

  const description = is404
    ? 'Bạn có thể quay về trang chủ hoặc xem lại danh sách điểm đến và camp đang mở.'
    : 'Team đã chuẩn bị lối thoát an toàn để bạn không bị kẹt ở màn hình lỗi.';

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f7ff] text-slate-950">
      <CampNavigation />

      <section className="pt-28 pb-20">
        <PageContainer>
          <div className="mx-auto max-w-3xl rounded-[36px] border border-slate-200 bg-white p-8 shadow-[0_28px_90px_rgba(15,23,42,0.08)] md:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eef3ff] text-[#2C4ACE]">
              <AlertCircle className="h-6 w-6" />
            </div>

            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">Gopeaks Support</p>
            <h1 className="mt-4 text-[clamp(2rem,5vw,3.6rem)] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-slate-600">{description}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryLinkButton to="/">Về trang chủ</PrimaryLinkButton>
              <SecondaryLinkButton to="/destinations">Xem điểm đến</SecondaryLinkButton>
            </div>

            <div className="mt-8 rounded-[24px] bg-[#f6f8fc] p-5 text-sm leading-7 text-slate-500">
              Nếu lỗi vẫn lặp lại, bạn có thể chuyển sang trang <Link to="/lien-he" className="font-semibold text-[#2C4ACE]">Liên hệ</Link> để team hỗ trợ nhanh hơn.
            </div>
          </div>
        </PageContainer>
      </section>

      <CampFooter />
      <ChatBubble />
    </div>
  );
}
