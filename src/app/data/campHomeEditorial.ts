import {
  CAMP_COACHES,
  CAMP_IMAGES,
  DESTINATIONS,
  PAST_CAMP_STORIES,
  UPCOMING_CAMPS,
  getCampById,
  getDestinationById,
} from './campData';

const bauTrang = getDestinationById('bau-trang');
const phuQuoc = getDestinationById('phu-quoc');
const daNang = getDestinationById('da-nang');

const bauTrangWeekend = getCampById('bau-trang-race-simulation');
const phuQuocCamp = getCampById('phu-quoc-coastal-camp');
const daNangBasecamp = getCampById('da-nang-race-week');

if (!bauTrang || !phuQuoc || !daNang || !bauTrangWeekend || !phuQuocCamp || !daNangBasecamp) {
  throw new Error('Thiếu dữ liệu homepage cho Training Camp.');
}

const maxSeats = Math.max(...UPCOMING_CAMPS.map((camp) => camp.seatsTotal));

export const homeStats = [
  { value: String(DESTINATIONS.length), label: 'điểm đến' },
  { value: String(UPCOMING_CAMPS.length), label: 'camp mở' },
  { value: String(CAMP_COACHES.length), label: 'coach' },
  { value: String(maxSeats), label: 'chỗ tối đa' },
] as const;

export const destinationShowcasePanels = [
  {
    title: 'Bàu Trắng cho race rehearsal.',
    eyebrow: 'Race rehearsal',
    description: 'Biển, transition và bike route trong một lịch ngắn.',
    image: bauTrang.image,
    to: `/camps/${bauTrangWeekend.id}`,
    cta: 'Xem camp',
  },
  {
    title: 'Phú Quốc cho tuần tập ven biển.',
    eyebrow: 'Đảo & recovery',
    description: 'Ride đẹp, bơi sớm và nhịp ở dễ chịu.',
    image: phuQuoc.image,
    to: `/destinations/${phuQuoc.id}`,
    cta: 'Khám phá Phú Quốc',
  },
  {
    title: 'Đà Nẵng cho race week gọn.',
    eyebrow: 'Basecamp race week',
    description: 'Ở gần race và ít phát sinh hơn.',
    image: daNang.image,
    to: `/camps/${daNangBasecamp.id}`,
    cta: 'Xem basecamp',
  },
  {
    title: 'Chọn theo điểm đến.',
    eyebrow: 'Destination guide',
    description: 'Ba nơi, ba kiểu race-cation.',
    image: CAMP_IMAGES.resort,
    to: '/destinations',
    cta: 'Xem điểm đến',
  },
] as const;

export const featuredPackages = [
  {
    eyebrow: 'Race-cation ngắn ngày',
    title: bauTrangWeekend.title,
    descriptor: 'Bàu Trắng',
    meta: `${bauTrangWeekend.duration} • ${bauTrangWeekend.destinationName}`,
    mood: 'Test form và chạm lại cảm giác race day.',
    image: bauTrangWeekend.image,
    to: `/camps/${bauTrangWeekend.id}`,
    cta: 'Xem lịch',
  },
  {
    eyebrow: 'Endurance ven biển',
    title: phuQuocCamp.title,
    descriptor: 'Phú Quốc',
    meta: `${phuQuocCamp.duration} • Ride + swim + recovery`,
    mood: 'Tập, ở và hồi phục trong cùng một chuyến đi.',
    image: phuQuocCamp.image,
    to: `/camps/${phuQuocCamp.id}`,
    cta: 'Xem trải nghiệm',
  },
  {
    eyebrow: 'Sẵn sàng race week',
    title: daNangBasecamp.title,
    descriptor: 'Đà Nẵng',
    meta: `${daNangBasecamp.duration} • Logistics gọn`,
    mood: 'Race week gọn và dễ vào nhịp hơn.',
    image: daNangBasecamp.image,
    to: `/camps/${daNangBasecamp.id}`,
    cta: 'Xem basecamp',
  },
  {
    eyebrow: 'Trip riêng cho nhóm',
    title: 'Race-cation riêng cho club hoặc nhóm bạn',
    descriptor: 'Theo mục tiêu thật',
    meta: '2 – 5 ngày • Theo yêu cầu',
    mood: 'Cho nhóm muốn đi cùng nhau với một target race rõ ràng.',
    image: CAMP_IMAGES.groupRide,
    to: '/apply',
    cta: 'Bắt đầu tư vấn',
  },
] as const;

export const experienceFlow = [
  {
    step: '01',
    title: 'Đến nơi',
    description: 'Check-in nhanh và vào nhịp ngay.',
    image: CAMP_IMAGES.resort,
  },
  {
    step: '02',
    title: 'Làm quen địa hình',
    description: 'Biển, route và gió được cảm trước buổi chính.',
    image: CAMP_IMAGES.coastalRoad,
  },
  {
    step: '03',
    title: 'Tập cùng nhóm',
    description: 'Nhóm nhỏ giúp support chắc tay hơn.',
    image: CAMP_IMAGES.groupRide,
  },
  {
    step: '04',
    title: 'Chạm race vibe',
    description: 'Transition và pacing được đặt đúng chỗ.',
    image: CAMP_IMAGES.raceDay,
  },
  {
    step: '05',
    title: 'Hồi phục & tận hưởng',
    description: 'Bữa tối và khoảng nghỉ làm nên ký ức chuyến đi.',
    image: CAMP_IMAGES.dinner,
  },
] as const;

export const destinationHighlights = [
  {
    eyebrow: 'Route đẹp',
    title: 'Điểm đến nên khiến bạn muốn ra đường ngay.',
    description: 'Road ven biển, nước mở và buổi sáng đủ đẹp để muốn tập ngay.',
    image: CAMP_IMAGES.coastalAerial,
    to: '/destinations',
    cta: 'Xem điểm đến',
  },
  {
    eyebrow: 'Lưu trú & hồi phục',
    title: 'Ờ tốt, tập ngày mai dễ vào nhịp hơn.',
    description: 'Gần route, ngủ yên và nghỉ đúng lúc.',
    image: CAMP_IMAGES.villa,
    to: '/travel',
    cta: 'Xem lưu trú',
  },
  {
    eyebrow: 'Ăn uống & nhịp sống',
    title: 'Coffee và bữa tối cũng là một phần của camp.',
    description: 'Khoảng giữa hai buổi tập tạo nên ký ức.',
    image: CAMP_IMAGES.breakfast,
    to: '/stories',
    cta: 'Xem stories',
  },
  {
    eyebrow: 'Năng lượng cộng đồng',
    title: 'Nhóm nhỏ, chuyến đi gần và dễ kết nối.',
    description: 'Đi một mình vẫn không lạc nhịp.',
    image: CAMP_IMAGES.groupRide,
    to: '/coaches',
    cta: 'Gặp coaches',
  },
  {
    eyebrow: 'Nhịp race day',
    title: 'Rõ trước, athlete thi với tinh thần khác hẳn.',
    description: 'Giá trị lớn nhất của rehearsal camp.',
    image: CAMP_IMAGES.raceDay,
    to: '/camps',
    cta: 'Xem camps',
  },
] as const;

export const memoryStories = PAST_CAMP_STORIES.map((story) => ({
  title: story.title,
  destination: story.destination,
  excerpt: story.excerpt,
  quote: story.testimonial.text,
  person: story.testimonial.name,
  role: 'Athlete tham gia camp',
  image: story.image,
  avatar: story.testimonial.avatar,
  to: `/stories/${story.id}`,
})) as const;

export const includedSupport = [
  {
    title: 'Lưu trú đúng nhu cầu',
    description: 'Ưu tiên vị trí, giấc ngủ và nhịp sinh hoạt.',
  },
  {
    title: 'Hỗ trợ route & session',
    description: 'Route, swim spot và lịch buổi tập được cẩn bị trước — bạn chỉ cần đến và tập.',
  },
  {
    title: 'Race logistics gọn',
    description: 'Transition, giờ ăn và hậu cần race day được sắp xếp từ trước.'
  },
  {
    title: 'Nhịp cộng đồng nhỏ',
    description: 'Ít người hơn, dễ theo sát và dễ nhớ nhau hơn.',
  },
  {
    title: 'Khoảng hồi phục có chủ đích',
    description: 'Cà phê, đi bộ hay bữa tối đều là một phần của hiệu quả tập.',
  },
] as const;

export const finalCtaContent = {
  eyebrow: 'Chọn chuyến tiếp theo',
  title: 'Chọn điểm đến phù hợp với mục tiêu của bạn.',
  description: 'Dù bạn đang chuẩn bị cho giải đấu hay cần một lộ trình tập luyện bài bản, chúng tôi luôn có điểm đến phù hợp nhất.',
  image: CAMP_IMAGES.phuQuoc,
  primary: { label: 'Xem điểm đến', to: '/destinations' },
  secondary: { label: 'Nhận tư vấn', to: '/apply' },
  chips: ['Training camp triathlon', 'Race-cation Việt Nam', 'Nhóm giới hạn'],
} as const;
