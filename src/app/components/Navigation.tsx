import { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { MegaMenu } from './MegaMenu';

export function Navigation() {
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const menuItems = [
    { label: 'Kiến thức', href: '/knowledge' },
    { label: 'Huấn luyện viên', href: '/coaches' },
    { label: 'Dịch vụ', href: '/services', mega: true },
    { label: 'Chương trình', href: '/programs', mega: true },
    { label: 'Training Camp', href: '/camp' },
    { label: 'Đánh giá', href: '/testimonials' },
    { label: 'Liên hệ', href: '/contact' },
  ];

  const handleEnter = (label: string, mega?: boolean) => {
    if (mega) setActiveMegaMenu(label);
  };

  const handleLeave = () => {
    setActiveMegaMenu(null);
  };

  useEffect(() => {
    setActiveMegaMenu(null);
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [isMobileMenuOpen]);

  const servicesMegaMenu = {
    cards: [
      {
        title: 'Personal Coaching',
        description: 'Huấn luyện viên cá nhân 1-1 với kế hoạch tập luyện được thiết kế riêng cho bạn.',
        image: 'https://images.unsplash.com/photo-1540206063137-4a88ca974d1a',
        primaryCta: {
          label: 'Khám phá',
          href: '/services',
        },
        secondaryCta: {
          label: 'Tìm hiểu thêm',
          href: '/services',
        },
      },
      {
        title: 'Data Analysis',
        description: 'Phân tích dữ liệu chi tiết và theo dõi hiệu suất tập luyện với công nghệ tiên tiến.',
        image: 'https://images.unsplash.com/photo-1585834567627-62b9392423a1',
        primaryCta: {
          label: 'Khám phá',
          href: '/services',
        },
        secondaryCta: {
          label: 'Tìm hiểu thêm',
          href: '/services',
        },
      },
    ],
    columns: [
      {
        title: 'Tìm hiểu thêm',
        links: [
          { label: 'So sánh các dịch vụ', href: '/services' },
          { label: 'Hướng dẫn sử dụng', href: '/services' },
          { label: 'Giá đặc biệt', href: '/programs' },
          { label: 'Tư vấn miễn phí', href: '/contact' },
          { label: 'Phụ kiện', href: '/services' },
        ],
      },
      {
        title: 'Trải nghiệm',
        links: [
          { label: 'Dùng thử tại cơ sở', href: '/contact' },
          { label: 'Lớp học miễn phí', href: '/programs' },
          { label: 'Đánh giá khách hàng', href: '/testimonials' },
          { label: 'Peloton Teams', href: '/services' },
          { label: 'Câu chuyện thành viên', href: '/testimonials' },
        ],
      },
    ],
  };

  const programsMegaMenu = {
    cards: [
      {
        title: 'Running',
        description: 'Từ 5K đến Marathon, chương trình running chuyên nghiệp cho mọi cấp độ.',
        image: 'https://images.unsplash.com/photo-1740932636889-8c0ee9af6491',
        primaryCta: {
          label: 'Khám phá',
          href: '/programs',
        },
        secondaryCta: {
          label: 'Xem gói tập',
          href: '/programs',
        },
      },
      {
        title: 'Cycling',
        description: 'Tối ưu sức mạnh và tốc độ với lộ trình phát triển toàn diện cùng chuyên gia.',
        image: 'https://images.unsplash.com/photo-1760462569032-bcc625d06beb',
        primaryCta: {
          label: 'Khám phá',
          href: '/programs',
        },
        secondaryCta: {
          label: 'Xem gói tập',
          href: '/programs',
        },
      },
    ],
    columns: [
      {
        title: 'Chương trình',
        links: [
          { label: 'Running (5K - Marathon)', href: '/programs' },
          { label: 'Cycling (All Levels)', href: '/programs' },
          { label: 'Triathlon (Sprint - Ironman)', href: '/programs' },
          { label: 'Tìm hiểu thêm', href: '/programs' },
          { label: 'Xem tất cả chương trình', href: '/programs' },
        ],
      },
      {
        title: 'Gói dịch vụ',
        links: [
          { label: 'Basic Plan', href: '/programs' },
          { label: 'Pro Plan', href: '/programs' },
          { label: 'Elite Plan', href: '/programs' },
          { label: 'So sánh các gói', href: '/programs' },
        ],
      },
    ],
  };

  return (
    <div ref={navContainerRef} className="fixed left-0 right-0 top-0 z-50" onMouseLeave={handleLeave}>
      <nav className="relative z-50 bg-black">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link to="/home">
              <img
                src="https://res.cloudinary.com/dxai5ztql/image/upload/v1773042817/Gopeaks_Logo_3_c3x1yd.png"
                className="h-8"
              />
            </Link>

            <div className="hidden items-center gap-10 md:flex">
              {menuItems.map((item) => (
                <div key={item.href} onMouseEnter={() => handleEnter(item.label, item.mega)} className="flex items-center gap-1">
                  <Link
                    to={item.href}
                    className={`text-sm transition ${
                      location.pathname === item.href ? 'text-white' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.mega ? <ChevronDown className="h-3 w-3 text-white/40" /> : null}
                </div>
              ))}
            </div>

            <Link to="/contact" className="edge-glow-btn edge-glow-ready edge-glow-btn-light hidden rounded-full p-[1.25px] md:inline-flex">
              <span className="edge-glow-btn__inner inline-flex rounded-full bg-white px-5 py-2 text-sm font-medium text-black">
                Bắt đầu
              </span>
            </Link>

            <button
              className="p-1 text-white md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`overflow-hidden border-t border-white/10 bg-black transition-all duration-300 md:hidden ${
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="space-y-1 px-6 py-4">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`block border-b border-white/10 py-3 text-sm transition-colors ${
                location.pathname === item.href ? 'font-semibold text-white' : 'text-white/70 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pb-2 pt-4">
            <Link to="/contact" className="edge-glow-btn edge-glow-ready block w-full rounded-full p-[1.25px]">
              <span className="edge-glow-btn__inner block w-full rounded-full bg-[#3b62ff] px-5 py-3 text-center text-sm font-semibold text-white">
                Bắt đầu ngay
              </span>
            </Link>
          </div>
        </div>
      </div>

      <MegaMenu isOpen={activeMegaMenu === 'Dịch vụ'} {...servicesMegaMenu} />
      <MegaMenu isOpen={activeMegaMenu === 'Chương trình'} {...programsMegaMenu} />
    </div>
  );
}
