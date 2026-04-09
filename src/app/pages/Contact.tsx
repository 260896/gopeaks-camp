import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { ChatBubble } from '../components/ChatBubble';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router';

type FormData = {
  name: string;
  email: string;
  phone: string;
  program: string;
  message: string;
};

type FaqItem = {
  question: string;
  answer: string;
};

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    program: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const locations = useMemo(
    () => [
      {
        name: 'Gopeaks Thủ Thiêm',
        address: '21 Tố Hữu, Thủ Thiêm, Thủ Đức',
        city: 'Thành phố Hồ Chí Minh 71110, Vietnam',
        image:
          'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBmaXRuZXNzJTIwY2VudGVyJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzQxMTg2Nzk4fDA&ixlib=rb-4.1.0&q=80&w=1600',
        mapUrl: 'https://maps.google.com/?q=21+To+Huu+Thu+Thiem+Thu+Duc',
      },
      {
        name: 'Fitzone Phú Mỹ Hưng',
        address: '210 Phạm Thái Bường, Q7',
        city: 'TP.HCM',
        image:
          'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmaXRuZXNzJTIwZ3ltJTIwZXF1aXBtZW50fGVufDF8fHx8MTc0MTE4Njc5OHww&ixlib=rb-4.1.0&q=80&w=1600',
        mapUrl: 'https://maps.google.com/?q=210+Pham+Thai+Buong+Quan+7+TPHCM',
      },
    ],
    [],
  );

  const faqs: FaqItem[] = [
    {
      question: 'Làm thế nào để bắt đầu với GoPeaks?',
      answer:
        'Bạn có thể bắt đầu bằng cách điền form liên hệ hoặc gọi trực tiếp đến tổng đài 0866 036 099. Đội ngũ sẽ xác nhận nhu cầu, tư vấn chương trình phù hợp và sắp xếp bước tiếp theo theo mục tiêu của bạn.',
    },
    {
      question: 'Tôi cần trang bị gì để tham gia?',
      answer:
        'Tùy theo chương trình, bạn sẽ cần trang bị cơ bản như giày chạy, xe đạp hoặc đồ bơi. Chúng tôi sẽ tư vấn chi tiết về lựa chọn phù hợp với mục tiêu, nền tảng hiện tại và ngân sách của bạn.',
    },
    {
      question: 'Chương trình có phù hợp với người mới bắt đầu không?',
      answer:
        'Hoàn toàn có. Chúng tôi có lộ trình dành cho người mới bắt đầu với cường độ phù hợp và tăng dần theo tiến độ. Huấn luyện viên sẽ theo dõi sát sao và điều chỉnh kế hoạch theo thể trạng thực tế.',
    },
    {
      question: 'GoPeaks khác gì so với các phòng gym thông thường?',
      answer:
        'GoPeaks tập trung vào huấn luyện sức bền dựa trên khoa học dữ liệu và công nghệ. Chúng tôi áp dụng các chuẩn quốc tế như USA Triathlon, World Triathlon và TrainingPeaks, kết hợp online và offline với phân tích dữ liệu chi tiết.',
    },
    {
      question: 'Tôi có thể tham quan cơ sở trước khi đăng ký không?',
      answer:
        'Có. Bạn có thể đến tham quan cả hai cơ sở Thủ Thiêm và Phú Mỹ Hưng trong giờ mở cửa 09:00 – 21:00 hằng ngày. Đặt lịch trước sẽ giúp đội ngũ chuẩn bị hướng dẫn phù hợp hơn cho bạn.',
    },
    {
      question: 'Tôi có thể hủy hoặc tạm dừng gói tập không?',
      answer:
        'Có, bạn có thể tạm dừng hoặc điều chỉnh gói tập theo chính sách vận hành hiện hành. Hãy liên hệ với đội ngũ hỗ trợ để được tư vấn cụ thể theo chương trình bạn đang tham gia.',
    },
  ];

  const contactCards = [
    {
      title: 'Email',
      value: 'Info@fitzone.vn',
      sub: 'Phản hồi trong ngày',
      icon: Mail,
      href: 'mailto:Info@fitzone.vn',
      action: 'Gửi email',
    },
    {
      title: 'Tổng đài',
      value: '0866 036 099',
      sub: 'Kết nối nhanh với đội ngũ',
      icon: Phone,
      href: 'tel:0866036099',
      action: 'Gọi ngay',
    },
    {
      title: 'Giờ mở cửa',
      value: '09:00 - 21:00',
      sub: 'Hàng ngày',
      icon: Clock,
      href: '#contact-form',
      action: 'Đặt lịch liên hệ',
    },
    {
      title: 'Địa điểm',
      value: '2 trung tâm',
      sub: 'Xem bản đồ bên dưới',
      icon: MapPin,
      href: '#locations',
      action: 'Xem bản đồ',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="pt-16">
        <section className="relative flex min-h-[78vh] items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-black">
            <img
              src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmaXRuZXNzJTIwZ3ltJTIwZXF1aXBtZW50fGVufDF8fHx8MTc0MTE4Njc5OHww&ixlib=rb-4.1.0&q=80&w=1600"
              alt="Contact"
              className="h-full w-full object-cover opacity-45"
            />
          </div>
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black via-black/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black via-black/70 to-transparent" />

          <div className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-8">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.26em] text-white/55">
              GOPEAKS CONTACT
            </p>
            <h1
              className="text-5xl tracking-tight text-white md:text-7xl lg:text-[88px]"
              style={{ fontWeight: 700 }}
            >
              Liên hệ
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-gray-200 md:text-2xl">
              Chúng tôi sẵn sàng đồng hành cùng bạn để xác định đúng lộ trình, đúng chương trình và
              đúng bước tiếp theo cho mục tiêu thể thao của bạn.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#contact-form"
                className="inline-flex min-w-[210px] items-center justify-center rounded-full bg-[#3b62ff] px-8 py-4 text-sm font-semibold text-white shadow-[0_20px_50px_rgba(59,98,255,0.24)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                Nhận tư vấn
              </a>
              <a
                href="tel:0866036099"
                className="inline-flex min-w-[210px] items-center justify-center rounded-full border border-white/14 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-300 hover:bg-white/14"
              >
                Gọi 0866 036 099
              </a>
            </div>
          </div>
        </section>

        <section id="contact-form" className="bg-white py-20 md:py-28">
          <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-5 lg:gap-16">
              <div className="lg:col-span-2">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-black/45">
                  START HERE
                </p>
                <h2
                  className="text-4xl tracking-tight text-black md:text-5xl"
                  style={{ fontWeight: 700 }}
                >
                  Bắt đầu hành trình đúng cách
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-gray-600">
                  Điền thông tin để đội ngũ GoPeaks liên hệ với bạn trong vòng 24 giờ, xác định nhu
                  cầu hiện tại và đề xuất hướng đi phù hợp nhất.
                </p>

                <div className="mt-8 rounded-[28px] border border-black/8 bg-[#f6f7f9] p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-full bg-black px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                      Trust
                    </div>
                    <p className="text-sm text-gray-600">500+ vận động viên đã tham gia GoPeaks</p>
                  </div>

                  <div className="space-y-4">
                    {[
                      'Đánh giá mục tiêu và bối cảnh tập luyện hiện tại',
                      'Đề xuất chương trình phù hợp với lịch sống và thể trạng',
                      'Định hướng bước tiếp theo rõ ràng, dễ triển khai',
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-black text-white">
                          <Check className="h-3.5 w-3.5" />
                        </div>
                        <p className="text-gray-700">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className="rounded-[32px] border border-black/8 bg-white p-6 shadow-[0_20px_70px_rgba(0,0,0,0.06)] md:p-8">
                  {!isSubmitted ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                          <label htmlFor="name" className="mb-2 block text-sm font-medium text-black">
                            Họ và tên *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full rounded-2xl border border-gray-300 px-4 py-3.5 transition-all focus:border-black focus:outline-none focus:ring-2 focus:ring-black/10"
                            required
                          />
                        </div>

                        <div>
                          <label htmlFor="email" className="mb-2 block text-sm font-medium text-black">
                            Email *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full rounded-2xl border border-gray-300 px-4 py-3.5 transition-all focus:border-black focus:outline-none focus:ring-2 focus:ring-black/10"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                          <label htmlFor="phone" className="mb-2 block text-sm font-medium text-black">
                            Số điện thoại *
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full rounded-2xl border border-gray-300 px-4 py-3.5 transition-all focus:border-black focus:outline-none focus:ring-2 focus:ring-black/10"
                            required
                          />
                        </div>

                        <div>
                          <label htmlFor="program" className="mb-2 block text-sm font-medium text-black">
                            Chương trình quan tâm *
                          </label>
                          <select
                            id="program"
                            name="program"
                            value={formData.program}
                            onChange={handleChange}
                            className="w-full rounded-2xl border border-gray-300 px-4 py-3.5 transition-all focus:border-black focus:outline-none focus:ring-2 focus:ring-black/10"
                            required
                          >
                            <option value="">Chọn chương trình</option>
                            <option value="running">Running</option>
                            <option value="cycling">Cycling</option>
                            <option value="triathlon">Triathlon</option>
                            <option value="swimming">Swimming</option>
                            <option value="other">Khác</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="message" className="mb-2 block text-sm font-medium text-black">
                          Tin nhắn
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={5}
                          className="w-full resize-none rounded-2xl border border-gray-300 px-4 py-3.5 transition-all focus:border-black focus:outline-none focus:ring-2 focus:ring-black/10"
                          placeholder="Cho chúng tôi biết thêm về mục tiêu, nền tảng hiện tại hoặc race bạn đang hướng đến..."
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full rounded-full bg-black px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.01] hover:bg-gray-800 active:scale-[0.99]"
                      >
                        Nhận tư vấn ngay
                      </button>

                      <p className="text-center text-sm text-gray-500">
                        Chúng tôi cam kết bảo mật thông tin của bạn
                      </p>
                    </form>
                  ) : (
                    <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#3b62ff] text-white">
                        <Check className="h-7 w-7" />
                      </div>
                      <h3 className="text-3xl text-black" style={{ fontWeight: 700 }}>
                        Cảm ơn bạn!
                      </h3>
                      <p className="mt-4 max-w-md text-lg leading-relaxed text-gray-600">
                        GoPeaks đã nhận được thông tin. Đội ngũ sẽ liên hệ với bạn trong vòng 24 giờ để
                        tiếp tục tư vấn.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f6f7f9] py-20 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-black/45">
                VỀ GOPEAKS
              </p>
              <h2
                className="text-4xl tracking-tight text-black md:text-5xl"
                style={{ fontWeight: 700 }}
              >
                Endurance coaching dựa trên dữ liệu, công nghệ và thực hành thực tế
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-gray-700">
                GoPeaks là hệ sinh thái huấn luyện sức bền tập trung vào triathlon, đạp xe, chạy bộ và
                bơi lội, với mô hình cá nhân hóa, theo dõi dữ liệu và phân tích hiệu suất theo các chuẩn
                quốc tế.
              </p>

              <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
                {[
                  'Huấn luyện cá nhân hóa theo mục tiêu',
                  'Phân tích dữ liệu theo chuẩn TrainingPeaks',
                  'Kết nối coaching online, cơ sở thực tế và cộng đồng',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-black/8 bg-white px-5 py-5 text-sm font-medium text-gray-700 shadow-[0_10px_30px_rgba(0,0,0,0.04)]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 md:py-24">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
            <h2
              className="mb-14 text-center text-3xl tracking-tight text-black md:text-5xl"
              style={{ fontWeight: 700 }}
            >
              Thông tin liên hệ
            </h2>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
              {contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <a
                    key={card.title}
                    href={card.href}
                    className="group relative overflow-hidden rounded-[28px] bg-black p-8 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,98,255,0.18),transparent_35%)]" />
                    <div className="absolute inset-0 bg-gradient-to-br from-black to-gray-900" />
                    <div className="relative">
                      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <h3 className="mb-2 text-lg font-semibold text-white">{card.title}</h3>
                      <p className="text-xl text-white">{card.value}</p>
                      <p className="mt-1 text-sm text-gray-400">{card.sub}</p>

                      <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#b7c6ff]">
                        {card.action}
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section id="locations" className="bg-black py-20 md:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
            <h2
              className="mb-16 text-center text-3xl tracking-tight text-white md:text-5xl"
              style={{ fontWeight: 700 }}
            >
              Địa điểm
            </h2>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {locations.map((location) => (
                <div key={location.name} className="group relative h-[420px] overflow-hidden rounded-[32px]">
                  <div className="absolute inset-0">
                    <img
                      src={location.image}
                      alt={location.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />
                  </div>

                  <div className="relative flex h-full flex-col justify-end p-8">
                    <div className="mb-5 flex items-start gap-3">
                      <MapPin className="mt-1 h-6 w-6 flex-shrink-0 text-white" />
                      <div>
                        <h3 className="mb-2 text-2xl font-semibold text-white">{location.name}</h3>
                        <p className="text-gray-200">{location.address}</p>
                        <p className="mt-1 text-sm text-gray-300">{location.city}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={location.mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition-colors duration-300 hover:bg-gray-200"
                      >
                        Xem bản đồ
                      </a>
                      <a
                        href={location.mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center rounded-full border border-white/16 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white/14"
                      >
                        Chỉ đường
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f6f7f9] py-20 md:py-28">
          <div className="mx-auto max-w-4xl px-6">
            <h2
              className="mb-12 text-center text-3xl tracking-tight text-black md:text-5xl"
              style={{ fontWeight: 700 }}
            >
              Câu hỏi thường gặp
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-[28px] border border-black/6 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.04)]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-8 py-6 text-left"
                    >
                      <h3 className="text-lg font-semibold text-black md:text-xl">{faq.question}</h3>
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5 flex-shrink-0 text-black/70" />
                      ) : (
                        <ChevronDown className="h-5 w-5 flex-shrink-0 text-black/70" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-8 pb-7">
                        <p className="max-w-3xl leading-relaxed text-gray-600">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-12 text-center">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center rounded-full bg-black px-8 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-gray-800"
              >
                Gửi thông tin cho GoPeaks
              </a>
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-black py-24 md:py-28">
          <div className="absolute inset-0 bg-black">
            <img
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxhdGhsZXRlJTIwdHJhaW5pbmd8ZW58MXx8fHwxNzc1NjY2MDAwfDA&ixlib=rb-4.1.0&q=80&w=1600"
              alt="Athlete training"
              className="h-full w-full object-cover opacity-35"
            />
          </div>
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent" />

          <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-white/45">
              READY TO START
            </p>
            <h2
              className="text-4xl tracking-tight text-white md:text-6xl"
              style={{ fontWeight: 700 }}
            >
              Khi đã sẵn sàng, đội ngũ GoPeaks ở đây để hỗ trợ bạn
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/72 md:text-xl">
              Chọn cách liên hệ phù hợp nhất với bạn — điền form, gọi trực tiếp hoặc ghé cơ sở gần
              nhất để bắt đầu.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#contact-form"
                className="inline-flex min-w-[220px] items-center justify-center rounded-full bg-[#3b62ff] px-8 py-4 text-sm font-semibold text-white shadow-[0_20px_50px_rgba(59,98,255,0.24)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                Nhận tư vấn
              </a>
              <Link
                to="/programs"
                className="inline-flex min-w-[220px] items-center justify-center rounded-full border border-white/14 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-300 hover:bg-white/14"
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
