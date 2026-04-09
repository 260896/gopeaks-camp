import { useMemo, useState } from 'react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { ChatBubble } from '../components/ChatBubble';
import { StatsSection } from '../components/StatsSection';
import { Link } from 'react-router';
import { Star, Quote, ArrowRight, Paperclip, ImagePlus, Send, SmilePlus } from 'lucide-react';

type Testimonial = {
  name: string;
  title: string;
  image: string;
  rating: number;
  text: string;
  achievement: string;
};

const STORY_VIDEO_URL =
  'https://videos.pexels.com/video-files/5319759/5319759-hd_1920_1080_25fps.mp4';

const CTA_VIDEO_URL =
  'https://videos.pexels.com/video-files/855828/855828-hd_1920_1080_25fps.mp4';

const HERO_IMAGE_URL =
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600';

const testimonials: Testimonial[] = [
  {
    name: 'Nguyễn Minh Anh',
    title: 'Marathon Runner',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    rating: 5,
    text: 'GoPeaks đã giúp tôi hoàn thành marathon đầu tiên trong 3 giờ 45 phút. Kế hoạch tập luyện khoa học và sự hỗ trợ nhiệt tình từ huấn luyện viên thật tuyệt vời.',
    achievement: 'Sub 4-hour Marathon',
  },
  {
    name: 'Trần Văn Hùng',
    title: 'Triathlon Athlete',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    rating: 5,
    text: 'Chương trình triathlon của GoPeaks đã biến giấc mơ Ironman của tôi thành hiện thực. Tôi không thể tin được mình đã làm được điều đó!',
    achievement: 'Ironman Finisher',
  },
  {
    name: 'Lê Thị Hương',
    title: 'Cycling Enthusiast',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    rating: 5,
    text: 'Sau 6 tháng tập luyện với GoPeaks, tôi đã cải thiện FTP của mình lên 30%. Đội ngũ huấn luyện viên rất chuyên nghiệp và tận tâm.',
    achievement: '+30% FTP Improvement',
  },
  {
    name: 'Phạm Đức Long',
    title: 'Ultra Runner',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    rating: 5,
    text: 'GoPeaks đã giúp tôi hoàn thành ultra marathon 100km đầu tiên. Phương pháp tập luyện của họ thực sự hiệu quả và phù hợp với người Việt.',
    achievement: '100km Ultra Finisher',
  },
  {
    name: 'Võ Thị Mai',
    title: 'Running Coach',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
    rating: 5,
    text: 'Là một huấn luyện viên, tôi rất ấn tượng với chương trình của GoPeaks. Họ kết hợp hoàn hảo giữa khoa học và thực tế.',
    achievement: 'Professional Coach',
  },
  {
    name: 'Đỗ Hoàng Nam',
    title: 'Beginner Runner',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    rating: 5,
    text: 'Từ một người chưa bao giờ chạy, GoPeaks đã giúp tôi hoàn thành 10K đầu tiên chỉ sau 3 tháng. Cảm ơn đội ngũ GoPeaks!',
    achievement: 'First 10K Runner',
  },
];

const filters = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Chạy bộ', value: 'running' },
  { label: 'Triathlon', value: 'triathlon' },
  { label: 'Đạp xe', value: 'cycling' },
  { label: 'Beginner', value: 'beginner' },
];

function getCategory(title: string) {
  if (title.toLowerCase().includes('triathlon')) return 'triathlon';
  if (title.toLowerCase().includes('cycling')) return 'cycling';
  if (title.toLowerCase().includes('beginner')) return 'beginner';
  return 'running';
}

function Stars({ count, size = 'w-4 h-4' }: { count: number; size?: string }) {
  return (
    <div className="flex gap-1">
      {[...Array(count)].map((_, i) => (
        <Star key={i} className={`${size} fill-white text-white`} />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [activeFilter, setActiveFilter] = useState('all');

  const featured = testimonials.slice(0, 2);
  const regular = useMemo(() => {
    const items = testimonials.slice(2);
    if (activeFilter === 'all') return items;
    return items.filter((item) => getCategory(item.title) === activeFilter);
  }, [activeFilter]);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <main className="pt-16">
        <section className="relative isolate min-h-[88vh] overflow-hidden">
          <div className="absolute inset-0 bg-black">
            <img
              src={HERO_IMAGE_URL}
              alt="Athlete training"
              className="h-full w-full object-cover opacity-60"
            />
          </div>

          <div className="absolute inset-0 bg-black/35" />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black via-black/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black via-black/70 to-transparent" />

          <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-7xl items-end px-6 pb-16 pt-24 lg:px-8 lg:pb-20">
            <div className="max-w-5xl">
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/8 px-4 py-2 backdrop-blur-md">
                <Stars count={5} />
                <span className="text-sm font-medium text-white/85">4.8/5 từ cộng đồng GoPeaks</span>
              </div>

              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-white/55">
                GOPEAKS REVIEWS
              </p>

              <h1
                className="max-w-4xl text-5xl leading-[0.92] tracking-tight text-white md:text-7xl lg:text-[92px]"
                style={{ fontWeight: 700 }}
              >
                Câu chuyện thật.
                <br />
                Kết quả thật.
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/75 md:text-2xl">
                Khám phá cách các vận động viên GoPeaks chinh phục cột mốc đầu tiên, bứt phá thành tích
                và xây dựng hiệu suất bền vững với coaching cá nhân hóa.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                {[
                  '488+ VĐV đã tham gia',
                  '93% đạt cột mốc mục tiêu',
                  '49+ race hoàn thành',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-full border border-white/12 bg-white/8 px-5 py-3 text-sm font-medium text-white/88 backdrop-blur-md"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-[#3b62ff] px-8 py-4 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Tư vấn ngay
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/14 bg-white/8 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-300 hover:bg-white/12"
                >
                  Xem dịch vụ phù hợp
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className="bg-black">
          <StatsSection />
        </div>

        <section className="bg-black py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-white/45">
                  FEATURED STORIES
                </p>
                <h2 className="text-4xl tracking-tight text-white md:text-5xl" style={{ fontWeight: 700 }}>
                  Những bước ngoặt đáng nhớ
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-white/62">
                  Không chỉ là lời khen. Đây là những dấu mốc thật, đến từ hành trình luyện tập thật.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {['Sub 4h Marathon', 'Ironman', 'FTP +30%', 'First 10K'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-white/65"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {featured.map((testimonial, index) => (
                <article
                  key={index}
                  className="group relative overflow-hidden rounded-[32px] border border-white/8 bg-white/[0.04] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.25)] transition-transform duration-500 hover:-translate-y-1 md:p-10"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,98,255,0.16),transparent_42%)]" />
                  <Quote className="absolute right-8 top-8 h-16 w-16 text-white/[0.06]" />

                  <div className="relative z-10 flex h-full flex-col">
                    <div className="mb-6 flex items-center justify-between gap-4">
                      <Stars count={testimonial.rating} size="w-5 h-5" />
                      <span className="rounded-full border border-[#3b62ff]/30 bg-[#3b62ff]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9bb0ff]">
                        {testimonial.achievement}
                      </span>
                    </div>

                    <p className="text-2xl leading-[1.45] text-white/92 md:text-[30px]">
                      “{testimonial.text}”
                    </p>

                    <div className="mt-10 flex items-center gap-4 border-t border-white/8 pt-6">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="h-16 w-16 rounded-full object-cover ring-1 ring-white/10"
                      />
                      <div>
                        <h3 className="text-lg text-white" style={{ fontWeight: 700 }}>
                          {testimonial.name}
                        </h3>
                        <p className="text-sm text-white/62">{testimonial.title}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#06080d] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-white/40">
                  SOCIAL PROOF
                </p>
                <h2 className="text-4xl tracking-tight text-white md:text-5xl" style={{ fontWeight: 700 }}>
                  Nhiều mục tiêu khác nhau. Cùng một kết quả: tiến bộ rõ rệt.
                </h2>
              </div>

              <div className="flex flex-wrap gap-3">
                {filters.map((filter) => {
                  const isActive = activeFilter === filter.value;
                  return (
                    <button
                      key={filter.value}
                      type="button"
                      onClick={() => setActiveFilter(filter.value)}
                      className={`rounded-full px-5 py-3 text-sm font-medium transition-all duration-300 ${
                        isActive
                          ? 'bg-[#3b62ff] text-white shadow-[0_18px_40px_rgba(59,98,255,0.24)]'
                          : 'border border-white/10 bg-white/[0.04] text-white/66 hover:bg-white/[0.08]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
              {regular.map((testimonial, index) => (
                <article
                  key={index}
                  className="group flex h-full flex-col rounded-[28px] border border-white/8 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.06] hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
                >
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <Stars count={testimonial.rating} />
                    <Quote className="h-8 w-8 text-white/[0.08]" />
                  </div>

                  <p className="text-base leading-8 text-white/74">“{testimonial.text}”</p>

                  <div className="mt-7 flex items-center gap-3">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="h-12 w-12 rounded-full object-cover ring-1 ring-white/10"
                    />
                    <div>
                      <h3 className="text-base text-white" style={{ fontWeight: 700 }}>
                        {testimonial.name}
                      </h3>
                      <p className="text-sm text-white/55">{testimonial.title}</p>
                    </div>
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="rounded-2xl border border-white/8 bg-black/20 px-4 py-3 text-sm text-[#b9c7ff]">
                      {testimonial.achievement}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-black py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-white/40">
                COMMUNITY VOICE
              </p>
              <h2 className="text-4xl tracking-tight text-white md:text-5xl" style={{ fontWeight: 700 }}>
                Chia sẻ trải nghiệm của chính bạn
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/62">
                Một phiên bản minh hoạ cho trải nghiệm đăng cảm nhận từ cộng đồng: ngắn gọn, dễ dùng, có thể
                thêm ảnh hoặc tệp đính kèm.
              </p>
            </div>

            <div className="mx-auto max-w-5xl rounded-[32px] border border-black/10 bg-white p-6 shadow-[0_30px_80px_rgba(0,0,0,0.12)] transition-all duration-300 hover:shadow-[0_40px_100px_rgba(0,0,0,0.16)] md:p-8">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
                <div className="flex min-w-0 flex-1 items-start gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=240"
                    alt="Community member"
                    className="h-11 w-11 rounded-full object-cover ring-1 ring-black/10"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="text-sm font-semibold text-black">Bạn muốn chia sẻ điều gì?</span>
                      <span className="rounded-full border border-black/10 bg-black/5 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-black/50">
                        Demo UI
                      </span>
                    </div>

                    <div className="rounded-[26px] border border-black/10 bg-black/5 px-5 py-4 focus-within:ring-2 focus-within:ring-[#3b62ff]/40">
                      <p className="text-sm leading-7 text-black/40">
                        Ví dụ: “Tôi vừa hoàn thành race đầu tiên sau 4 tháng theo giáo án GoPeaks...”
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/5 px-4 py-2 text-xs font-medium text-black/70 transition-colors hover:bg-black/10"
                      >
                        <Paperclip className="h-4 w-4" />
                        Đính kèm tệp
                      </button>
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/5 px-4 py-2 text-xs font-medium text-black/70 transition-colors hover:bg-black/10"
                      >
                        <ImagePlus className="h-4 w-4" />
                        Thêm ảnh
                      </button>
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/5 px-4 py-2 text-xs font-medium text-black/70 transition-colors hover:bg-black/10"
                      >
                        <SmilePlus className="h-4 w-4" />
                        Cảm xúc
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#3b62ff] px-6 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(59,98,255,0.3)] transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Đăng chia sẻ
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-black py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-white/40">
                ATHLETE STORY
              </p>
              <h2 className="text-4xl tracking-tight text-white md:text-5xl" style={{ fontWeight: 700 }}>
                Hành trình không chỉ nằm trên giấy.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/62">
                Một góc nhìn gần hơn về cách cộng đồng GoPeaks luyện tập, vượt ngưỡng và chạm tới những cột mốc
                lớn.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-[36px] border border-white/8 bg-[#071127]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,98,255,0.16),transparent_48%)]" />
              <video
                autoPlay
                muted
                loop
                playsInline
                className="aspect-video w-full object-cover opacity-60"
                poster="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=1600"
              >
                <source src={STORY_VIDEO_URL} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/70 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 to-transparent" />

              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                <h3 className="max-w-2xl text-3xl tracking-tight text-white md:text-5xl" style={{ fontWeight: 700 }}>
                  Từ mục tiêu đầu tiên đến cột mốc lớn tiếp theo
                </h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/72 md:text-lg">
                  Coaching tốt không chỉ tạo ra giáo án tốt. Nó tạo ra sự tự tin, tính kỷ luật và cảm giác mình có
                  thể làm được.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-black py-24 md:py-32">
          <div className="absolute inset-0 bg-black">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
              poster="https://images.unsplash.com/photo-1486218119243-13883505764c?w=1600"
            >
              <source src={CTA_VIDEO_URL} type="video/mp4" />
            </video>
          </div>
          <div className="absolute inset-0 bg-black/38" />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black via-black/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/75 to-transparent" />

          <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-white/55">
              YOUR STORY NEXT
            </p>
            <h2 className="text-4xl tracking-tight text-white md:text-6xl" style={{ fontWeight: 700 }}>
              Bạn có thể là câu chuyện tiếp theo của GoPeaks
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/76 md:text-xl">
              Bắt đầu bằng một cuộc tư vấn ngắn để tìm lộ trình phù hợp với thể trạng, lịch sống và mục tiêu thi
              đấu của bạn.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex min-w-[220px] items-center justify-center rounded-full bg-[#3b62ff] px-8 py-4 text-sm font-semibold text-white shadow-[0_20px_50px_rgba(59,98,255,0.24)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                Tư vấn ngay
              </Link>
              <Link
                to="/programs"
                className="inline-flex min-w-[220px] items-center justify-center rounded-full border border-white/16 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-300 hover:bg-white/14"
              >
                Xem chương trình
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ChatBubble />
    </div>
  );
}
