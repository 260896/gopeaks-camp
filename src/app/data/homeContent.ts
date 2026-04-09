import type { LucideIcon } from 'lucide-react';
import {
  BarChart3,
  BookOpen,
  Brain,
  CalendarRange,
  Clock3,
  HeartPulse,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Target,
  Trophy,
  Users,
} from 'lucide-react';

export type MetricItem = {
  value: string;
  label: string;
};

export type OverviewItem = {
  title: string;
  description: string;
  to: string;
  icon: LucideIcon;
};

export type PathwayItem = {
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  ctaPrimary: { label: string; to: string };
  ctaSecondary: { label: string; to: string };
  image: string;
};

export type PrincipleItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type CoachPreviewItem = {
  id: string;
  name: string;
  role: string;
  location: string;
  image: string;
  disciplines: readonly string[];
  excerpt: string;
  bestFor: string;
};

export type ServicePreviewItem = {
  title: string;
  description: string;
  icon: LucideIcon;
  to: string;
};

export type KnowledgePreviewItem = {
  title: string;
  description: string;
  image: string;
  to: string;
  meta: string;
};

export type TestimonialPreviewItem = {
  quote: string;
  name: string;
  role: string;
  result: string;
};

export type ContactQuickItem = {
  title: string;
  value: string;
  sub: string;
  icon: LucideIcon;
  href: string;
};

export type ProgramPreviewItem = {
  title: string;
  description: string;
  image: string;
  to: string;
};

export const homeMetrics: MetricItem[] = [
  { value: '488+', label: 'VĐV đã tham gia' },
  { value: '93%', label: 'Đạt cột mốc mục tiêu' },
  { value: '49+', label: 'Race hoàn thành' },
  { value: '4.8/5', label: 'Đánh giá trung bình' },
];

export const homeOverview: OverviewItem[] = [
  {
    title: 'Kiến thức',
    description:
      'Training, dinh dưỡng và phục hồi được trình bày rõ ràng để bạn hiểu vì sao mình đang tập như vậy.',
    to: '/knowledge',
    icon: BookOpen,
  },
  {
    title: 'Huấn luyện viên',
    description:
      'Kết nối với đội ngũ coach theo đúng discipline: Bơi, Đạp, Chạy, Dinh dưỡng, Mental và Endurance.',
    to: '/coaches',
    icon: Users,
  },
  {
    title: 'Dịch vụ',
    description:
      'Coaching, phân tích dữ liệu, dinh dưỡng, chiến lược thi đấu và recovery được gom thành một hệ vận hành rõ ràng.',
    to: '/services',
    icon: HeartPulse,
  },
  {
    title: 'Đánh giá',
    description:
      'Những câu chuyện thật, kết quả thật từ cộng đồng GoPeaks để bạn thấy lộ trình được triển khai ngoài đời ra sao.',
    to: '/testimonials',
    icon: MessageSquare,
  },
];

export const homePathways: PathwayItem[] = [
  {
    eyebrow: 'START WITH PROGRAMS',
    title: 'Khi bạn đã có mục tiêu tương đối rõ',
    description:
      'Programs phù hợp nếu bạn muốn xem trước các lộ trình cho Running, Cycling, Triathlon hoặc Swimming rồi mới đi sâu hơn.',
    bullets: ['Running', 'Cycling', 'Triathlon', 'Swimming'],
    ctaPrimary: { label: 'Xem chương trình', to: '/programs' },
    ctaSecondary: { label: 'Xem dịch vụ', to: '/services' },
    image:
      'https://images.unsplash.com/photo-1730251446354-bc3570752717?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400',
  },
  {
    eyebrow: 'START WITH COACHES',
    title: 'Khi bạn cần người đồng hành cá nhân hóa',
    description:
      'Nếu bạn cần định hướng rõ hơn, trang Huấn luyện viên là nơi tốt nhất để bắt đầu với profile, discipline và thế mạnh phù hợp.',
    bullets: ['Bơi', 'Đạp', 'Chạy', 'Dinh dưỡng', 'Mental', 'Endurance'],
    ctaPrimary: { label: 'Gặp huấn luyện viên', to: '/coaches' },
    ctaSecondary: { label: 'Xem đánh giá', to: '/testimonials' },
    image:
      'https://images.unsplash.com/photo-1552533406-9b4d6ea08df6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400',
  },
];

export const homePrinciples: PrincipleItem[] = [
  {
    title: 'Huấn luyện cá nhân hóa',
    description:
      'Giáo án, tải lượng và cách đồng hành được điều chỉnh theo lịch sống, thể trạng và mục tiêu thi đấu của từng người.',
    icon: Target,
  },
  {
    title: 'Data-driven performance',
    description:
      'GoPeaks đọc dữ liệu để ra quyết định tốt hơn: từ tiến trình, tải tập đến các điều chỉnh giúp bạn tiến bộ bền vững.',
    icon: BarChart3,
  },
  {
    title: 'Chuẩn endurance thực chiến',
    description:
      'Mọi thứ xoay quanh sức bền, race readiness và phong độ dài hạn thay vì cảm hứng ngắn hạn hoặc lớp học đại trà.',
    icon: Trophy,
  },
  {
    title: 'Online + center + community',
    description:
      'Coaching online, cơ sở thực tế và cộng đồng được kết nối thành một trải nghiệm hoàn chỉnh hơn.',
    icon: CalendarRange,
  },
];

export const homeCoachPreviews: CoachPreviewItem[] = [
  {
    id: 'nicholas-chase',
    name: 'Nicholas Chase',
    role: 'Head Coach - Pro Triathlete',
    location: 'Hà Nội, Việt Nam',
    image: 'https://images.unsplash.com/photo-1552533406-9b4d6ea08df6?w=1200&q=80',
    disciplines: ['Bơi', 'Đạp', 'Chạy'],
    excerpt:
      'Chuyên gia huấn luyện Ironman với hơn 15 năm kinh nghiệm, đã giúp hơn 120 VĐV hoàn thành mục tiêu từ Olympic Distance đến Ironman Full.',
    bestFor: 'Ironman / sức bền dài',
  },
  {
    id: 'pham-duc',
    name: 'Phạm Minh Đức',
    role: 'Swim Coach - Former National Swimmer',
    location: 'Hà Nội, Việt Nam',
    image: 'https://images.unsplash.com/photo-1721096702258-e693f8977a83?w=1200&q=80',
    disciplines: ['Bơi', 'Technique'],
    excerpt:
      'Cựu VĐV bơi quốc gia và HCV SEA Games, chuyên cải thiện kỹ thuật và tốc độ cho VĐV Triathlon mọi cấp độ.',
    bestFor: 'Technique / pace bơi',
  },
  {
    id: 'tran-le',
    name: 'Trần Thị Lê',
    role: 'Running Coach & Nutrition Expert',
    location: 'Đà Nẵng, Việt Nam',
    image: 'https://images.unsplash.com/photo-1680024433473-3a526907d7a5?w=1200&q=80',
    disciplines: ['Chạy', 'Dinh dưỡng'],
    excerpt:
      'Chuyên gia chạy marathon và dinh dưỡng thể thao, giúp VĐV cải thiện thành tích và duy trì sức khỏe lâu dài.',
    bestFor: 'Marathon / race build',
  },
];

export const homeServicePreviews: ServicePreviewItem[] = [
  {
    title: 'Huấn luyện cá nhân',
    description: 'Được ghép đôi với huấn luyện viên chuyên nghiệp phù hợp với mục tiêu của bạn.',
    icon: Users,
    to: '/services',
  },
  {
    title: 'Phân tích dữ liệu',
    description: 'Công nghệ tiên tiến theo dõi và phân tích mọi chỉ số hiệu suất.',
    icon: Brain,
    to: '/services',
  },
  {
    title: 'Kế hoạch dinh dưỡng',
    description: 'Thực đơn được thiết kế riêng dựa trên nhu cầu năng lượng và lịch tập luyện.',
    icon: HeartPulse,
    to: '/services',
  },
  {
    title: 'Phục hồi & Recovery',
    description: 'Chương trình phục hồi khoa học với recovery và sleep optimization cho hiệu suất tối đa.',
    icon: ShieldCheck,
    to: '/services',
  },
];

export const homeKnowledgePreviews: KnowledgePreviewItem[] = [
  {
    title: 'The Science of Zone 2 Training for Endurance Athletes',
    description:
      'Hiểu về vùng nhịp tim Zone 2 và tại sao đây là nền tảng quan trọng cho sức bền dài hạn.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80',
    to: '/knowledge',
    meta: 'Training • 12 min',
  },
  {
    title: 'Optimizing Nutrition for Ironman Distance Events',
    description:
      'Chiến lược dinh dưỡng hoàn chỉnh từ training camp đến race day cho các sự kiện sức bền dài.',
    image: 'https://images.unsplash.com/photo-1535879335191-618713ec3e3f?w=1200&q=80',
    to: '/knowledge',
    meta: 'Nutrition • 15 min',
  },
  {
    title: 'Recovery Strategies',
    description:
      'Các nguyên lý recovery giúp bạn không chỉ tập nhiều hơn mà còn hồi phục thông minh hơn.',
    image: 'https://images.unsplash.com/photo-1649751361457-01d3a696c7e6?w=400&q=80',
    to: '/knowledge',
    meta: 'Recovery • Podcast',
  },
];

export const homeTestimonialPreviews: TestimonialPreviewItem[] = [
  {
    quote:
      'GoPeaks đã giúp tôi hoàn thành marathon đầu tiên trong 3 giờ 45 phút. Kế hoạch tập luyện khoa học và sự hỗ trợ nhiệt tình từ huấn luyện viên thật tuyệt vời.',
    name: 'Nguyễn Minh Anh',
    role: 'Marathon Runner',
    result: 'Sub 4-hour Marathon',
  },
  {
    quote:
      'Chương trình triathlon của GoPeaks đã biến giấc mơ Ironman của tôi thành hiện thực. Tôi không thể tin được mình đã làm được điều đó!',
    name: 'Trần Văn Hùng',
    role: 'Triathlon Athlete',
    result: 'Ironman Finisher',
  },
];

export const homeContactQuick: ContactQuickItem[] = [
  {
    title: 'Email',
    value: 'Info@fitzone.vn',
    sub: 'Phản hồi trong ngày',
    icon: Mail,
    href: 'mailto:Info@fitzone.vn',
  },
  {
    title: 'Tổng đài',
    value: '0866 036 099',
    sub: 'Kết nối nhanh với đội ngũ',
    icon: Phone,
    href: 'tel:0866036099',
  },
  {
    title: 'Giờ mở cửa',
    value: '09:00 - 21:00',
    sub: 'Hàng ngày',
    icon: Clock3,
    href: '/contact#contact-form',
  },
  {
    title: 'Địa điểm',
    value: '2 trung tâm',
    sub: 'Thủ Thiêm & Phú Mỹ Hưng',
    icon: MapPin,
    href: '/contact#locations',
  },
];

export const homeProgramPreviews: ProgramPreviewItem[] = [
  {
    title: 'Running',
    description: 'Huấn luyện chạy bộ chuyên nghiệp',
    image:
      'https://images.unsplash.com/photo-1730251446354-bc3570752717?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    to: '/programs',
  },
  {
    title: 'Cycling',
    description: 'Phát triển sức mạnh và tốc độ',
    image:
      'https://images.unsplash.com/photo-1707233821255-f2085ca513c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    to: '/programs',
  },
  {
    title: 'Triathlon',
    description: 'Sprint đến Ironman',
    image:
      'https://images.unsplash.com/photo-1628689529124-3e0db67e984c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    to: '/programs',
  },
  {
    title: 'Swimming',
    description: 'Kỹ thuật bơi chuyên nghiệp',
    image:
      'https://images.unsplash.com/photo-1650112692339-4bb894780ae0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    to: '/programs',
  },
];
