import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong vòng 24 giờ.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-24 bg-[var(--gopeaks-light-grey)]">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2
          className="text-4xl md:text-5xl text-center mb-16 text-[var(--gopeaks-text-primary)] tracking-tight"
          style={{ fontWeight: 800 }}
        >
          LIÊN HỆ VỚI CHÚNG TÔI
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl mb-6 text-[var(--gopeaks-text-primary)]" style={{ fontWeight: 700 }}>
              Thông tin liên hệ
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[var(--gopeaks-deep-blue)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="mb-1 text-[var(--gopeaks-text-primary)]" style={{ fontWeight: 600 }}>
                    Địa chỉ
                  </h4>
                  <p className="text-[var(--gopeaks-text-secondary)]">
                    123 Nguyễn Huệ, Quận 1<br />
                    Thành phố Hồ Chí Minh, Việt Nam
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[var(--gopeaks-deep-blue)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="mb-1 text-[var(--gopeaks-text-primary)]" style={{ fontWeight: 600 }}>
                    Điện thoại
                  </h4>
                  <p className="text-[var(--gopeaks-text-secondary)]">
                    +84 123 456 789
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[var(--gopeaks-deep-blue)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="mb-1 text-[var(--gopeaks-text-primary)]" style={{ fontWeight: 600 }}>
                    Email
                  </h4>
                  <p className="text-[var(--gopeaks-text-secondary)]">
                    info@gopeaks.vn
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[var(--gopeaks-deep-blue)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="mb-1 text-[var(--gopeaks-text-primary)]" style={{ fontWeight: 600 }}>
                    Giờ làm việc
                  </h4>
                  <p className="text-[var(--gopeaks-text-secondary)]">
                    Thứ 2 - Thứ 6: 8:00 - 20:00<br />
                    Thứ 7 - Chủ nhật: 9:00 - 18:00
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl mb-6 text-[var(--gopeaks-text-primary)]" style={{ fontWeight: 700 }}>
              Gửi yêu cầu tư vấn
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block mb-2 text-[var(--gopeaks-text-primary)]">
                  Họ và tên
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--gopeaks-royal-blue)] bg-[var(--gopeaks-light-grey)]"
                  placeholder="Nhập họ và tên"
                />
              </div>

              <div>
                <label htmlFor="email" className="block mb-2 text-[var(--gopeaks-text-primary)]">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--gopeaks-royal-blue)] bg-[var(--gopeaks-light-grey)]"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block mb-2 text-[var(--gopeaks-text-primary)]">
                  Số điện thoại
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--gopeaks-royal-blue)] bg-[var(--gopeaks-light-grey)]"
                  placeholder="0123 456 789"
                />
              </div>

              <div>
                <label htmlFor="message" className="block mb-2 text-[var(--gopeaks-text-primary)]">
                  Nội dung
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--gopeaks-royal-blue)] bg-[var(--gopeaks-light-grey)] resize-none"
                  placeholder="Nhập nội dung cần tư vấn..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-4 bg-[var(--gopeaks-deep-blue)] text-white rounded-full hover:shadow-[0_0_30px_rgba(4,237,247,0.5)] transition-all duration-300 transform hover:scale-105"
                style={{ fontWeight: 600 }}
              >
                Gửi yêu cầu tư vấn
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
