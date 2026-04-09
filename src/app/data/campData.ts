export type CampPackage = {
  name: string;
  price: string;
  note: string;
};

export type CampPricingOption = {
  name: string;
  title: string;
  price: string;
  note: string;
  summary: string;
  featured?: boolean;
};

export type CampProgramItem = {
  time: string;
  title: string;
  details?: string[];
};

export type CampProgramDay = {
  id: string;
  label: string;
  date: string;
  summary: string;
  items: CampProgramItem[];
};

export type Destination = {
  id: string;
  name: string;
  tagline: string;
  vibe: string;
  bestFor: string;
  terrain: string[];
  disciplines: string[];
  season: string;
  airport: string;
  idealDuration: string;
  image: string;
  gallery: string[];
  description: string;
  whyTrain: string;
  routes: string[];
  stayHighlights: string[];
  localRhythm: string[];
};

export type UpcomingCamp = {
  id: string;
  destination: string;
  destinationName: string;
  title: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  date: string;
  duration: string;
  disciplines: string[];
  level: string;
  priceFrom: string;
  seatsTotal: number;
  seatsLeft: number;
  image: string;
  image_banner: string;
  gallery: string[];
  coaches: string[];
  highlights: string[];
  overview: string;
  itinerary: Array<{ day: number; title: string; activities: string[] }>;
  included: string[];
  notIncluded: string[];
  packages: CampPackage[];
  pricingOptions: CampPricingOption[];
  companionOption?: CampPricingOption;
  programDays?: CampProgramDay[];
  logistics: string[];
  stay: string;
  routeBrief: string;
  workshopTopics?: string[];
  trainingFeatures?: string[];
  safetyFeatures?: string[];
  stayFeatures?: string[];
  gettingThere?: {
    address: string;
    options: Array<{ label: string; description: string }>;
    firstEvent?: string;
  };
};

export type CampCoach = {
  id: string;
  name: string;
  role: string;
  discipline: string;
  expertise: string;
  style: string;
  bestFor: string;
  camps: string[];
  image: string;
  certifications: string[];
  certificationImages?: string[];
  experience: string;
  athletes: number;
  quote: string;
};

type StoryDetailSection =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'image'; src: string; caption: string; wide?: boolean }
  | { type: 'pullQuote'; text: string; author: string; role: string }
  | { type: 'grid'; images: { src: string; caption: string }[] };

export const CAMP_IMAGES = {
  heroVideo: 'https://videos.pexels.com/video-files/3195650/3195650-hd_1920_1080_25fps.mp4',
  heroPoster: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
  coastalAerial: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
  groupRide: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=1600&q=80',
  openWater: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?auto=format&fit=crop&w=1600&q=80',
  resort: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80',
  coastalRoad: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1600&q=80',
  raceDay: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1600&q=80',
  phuQuoc: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80',
  dinner: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80',
  recovery: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1600&q=80',
  villa: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80',
  breakfast: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1600&q=80',
  sunriseRun: 'https://images.unsplash.com/photo-1486218119243-13883505764c?auto=format&fit=crop&w=1600&q=80',
  bikeFocus: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1600&q=80',
  athletePortrait: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80',
  coachOne: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80',
  coachTwo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80',
  coachThree: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
  coachFour: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=900&q=80',
  coachThuVi: 'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775199371/vi_b1lh4n.webp',
  coachXuanTrung: 'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775199369/trung_gzul5y.webp',
  memoryOne: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1600&q=80',
  memoryTwo: 'https://images.unsplash.com/photo-1486218119243-13883505764c?auto=format&fit=crop&w=1600&q=80',
  memoryThree: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1600&q=80',
} as const;

export const DESTINATIONS: Destination[] = [
  {
    id: 'bau-trang',
    name: 'Bàu Trắng',
    tagline: 'Thi thử ven biển',
    vibe: 'Biển sớm, gió cát và cuối tuần mô phỏng race day rất thật.',
    bestFor: 'Triathlon, bơi biển, race rehearsal',
    terrain: ['Ven biển gió lớn', 'Đường phẳng nhanh', 'Khu transition rộng'],
    disciplines: ['Bơi biển', 'Đạp xe', 'Chạy bộ'],
    season: 'Tháng 2 – Tháng 4',
    airport: 'TP.HCM + xe riêng 4,5 giờ',
    idealDuration: '2 ngày 1 đêm',
    image: CAMP_IMAGES.coastalRoad,
    gallery: [CAMP_IMAGES.coastalRoad, CAMP_IMAGES.raceDay, CAMP_IMAGES.groupRide, CAMP_IMAGES.resort],
    description:
      'Bàu Trắng là lựa chọn nổi bật cho vận động viên muốn vừa thay đổi không khí cuối tuần, vừa có một buổi race simulation đủ chỉn chu để kiểm tra kỹ thuật, pacing và tâm lý thi đấu.',
    whyTrain:
      'Cung đường thoáng, mặt đường dễ kiểm soát tốc độ, biển đủ mở để làm quen open water, và khoảng cách từ TP.HCM vừa đẹp cho một race-cation ngắn ngày nhưng hiệu quả.',
    routes: [
      'Stop & Go – QD1 – QD2 – Us&Me cho buổi bike mô phỏng race',
      'Loop chạy 4km quanh khu transition dễ theo dõi và support',
      'Khu bơi biển có SUP hỗ trợ, phù hợp cho cả người mới open water',
    ],
    stayHighlights: ['Resort sát khu tập', 'Dễ phục hồi sau buổi dài', 'Thuận tiện cho setup race day'],
    localRhythm: ['BBQ tối thứ Bảy', 'Cà phê sáng ven biển', 'Nhịp lịch ngắn gọn, ít di chuyển'],
  },
  {
    id: 'phu-quoc',
    name: 'Phú Quốc',
    tagline: 'Đảo cho block tập đẹp',
    vibe: 'Đạp biển, chạy bình minh và hồi phục đúng nghĩa ở đảo.',
    bestFor: 'Đạp xe đường dài, bơi biển, recovery trip',
    terrain: ['Ven biển dài', 'Rolling hills nhẹ', 'Resort biển'],
    disciplines: ['Đạp xe', 'Bơi biển', 'Chạy bộ'],
    season: 'Tháng 11 – Tháng 4',
    airport: 'Bay thẳng đến Phú Quốc (PQC)',
    idealDuration: '4 – 6 ngày',
    image: CAMP_IMAGES.phuQuoc,
    gallery: [CAMP_IMAGES.phuQuoc, CAMP_IMAGES.openWater, CAMP_IMAGES.sunriseRun, CAMP_IMAGES.villa],
    description:
      'Phú Quốc phù hợp với những athlete muốn kéo dài vài ngày tập chất lượng trong một điểm đến thật sự đáng ở lại: đường ven biển đẹp, nước ấm, khách sạn tốt và nhịp nghỉ dưỡng rõ ràng.',
    whyTrain:
      'Đảo cho phép bạn tập đủ sâu nhưng không căng thẳng như một block khép kín. Mỗi buổi tập đều đi kèm cảm giác đang ở đúng một chuyến đi đáng nhớ.',
    routes: [
      'Sunrise coastal ride phía nam đảo',
      'Open water block tại bãi biển sóng êm',
      'Brick session ngắn và chạy hồi phục lúc hoàng hôn',
    ],
    stayHighlights: ['Khách sạn gần biển', 'Pool và spa thuận cho recovery', 'Phù hợp đi cùng người thân'],
    localRhythm: ['Seafood dinner', 'Cà phê sáng ven biển', 'Khoảng trống đủ để thật sự nghỉ'],
  },
  {
    id: 'da-nang',
    name: 'Đà Nẵng',
    tagline: 'Basecamp race week',
    vibe: 'Không khí giải đấu, route thật và cảm giác mọi thứ đã vào guồng.',
    bestFor: 'Race week, pacing, logistics, confidence build',
    terrain: ['Đường biển rộng', 'Run course dễ theo dõi', 'Nhiều lựa chọn stay'],
    disciplines: ['Triathlon', 'Đạp xe', 'Chạy bộ'],
    season: 'Tháng 4 – Tháng 8',
    airport: 'Bay thẳng đến Đà Nẵng (DAD)',
    idealDuration: '3 – 4 ngày',
    image: CAMP_IMAGES.raceDay,
    gallery: [CAMP_IMAGES.raceDay, CAMP_IMAGES.groupRide, CAMP_IMAGES.breakfast, CAMP_IMAGES.recovery],
    description:
      'Đà Nẵng phù hợp cho athlete đang bước vào race week và cần một lịch trình gọn, rõ, giảm áp lực logistics nhưng vẫn giữ được cảm giác trải nghiệm điểm đến.',
    whyTrain:
      'Từ route briefing, coffee stop trước race đến những buổi shake-out ngắn, Đà Nẵng là nơi tối ưu để vào guồng mà không bị quá tải.',
    routes: [
      'Shake-out ride ven biển trước race day',
      'Run course preview ngắn, dễ kiểm tra pacing',
      'Recovery walk, coffee và meal planning quanh khu lưu trú',
    ],
    stayHighlights: ['Gần khu race expo', 'Thuận tiện ra sân bay', 'Dễ phối hợp stay cho cả nhóm'],
    localRhythm: ['Coffee stop sáng', 'Sea breeze recovery', 'Không khí race-week rõ rệt'],
  },
];

export const UPCOMING_CAMPS: UpcomingCamp[] = [
  {
    id: 'bau-trang-race-simulation',
    destination: 'bau-trang',
    destinationName: 'Bàu Trắng',
    title: 'Cuối Tuần Thi Thử Bàu Trắng',
    subtitle: 'Thi thử, workshop và nghỉ ngắn ngày trước mùa race',
    seoTitle: 'Cuối Tuần Thi Thử Bàu Trắng | Training camp triathlon Gopeaks',
    seoDescription:
      'Training camp triathlon tại Bàu Trắng với bơi biển, đạp xe, chạy bộ, workshop route và race simulation cuối tuần dành cho athlete muốn test form trước mùa giải.',
    date: '7 – 8 tháng 3, 2026',
    duration: '2 ngày 1 đêm',
    disciplines: ['Triathlon', 'Bơi biển', 'Đạp xe', 'Chạy bộ'],
    level: 'Mọi cấp độ đã có nền tảng tập luyện',
    priceFrom: '3.500.000đ',
    seatsTotal: 24,
    seatsLeft: 7,
    image_banner: CAMP_IMAGES.coastalRoad,
    image: CAMP_IMAGES.coastalRoad,
    gallery: [CAMP_IMAGES.coastalRoad, CAMP_IMAGES.raceDay, CAMP_IMAGES.groupRide, CAMP_IMAGES.resort],
    coaches: ['Phạm Thúy Vi', 'Điều Xuân Trung'],
    highlights: ['Open water practice', 'Transition rehearsal', 'Race simulation', 'BBQ cộng đồng'],
    overview:
      'Một cuối tuần race-cation gọn và sâu: đến Bàu Trắng để làm quen nước mở, rà lại route, tập transition, thi thử và trở về với nhiều dữ liệu hơn, tâm lý vững hơn.',
    itinerary: [
      {
        day: 1,
        title: 'Làm quen địa điểm và rà lại route',
        activities: ['Di chuyển từ TP.HCM', 'Practice bơi biển số 1', 'Check route & transition', 'Workshop route + BBQ'],
      },
      {
        day: 2,
        title: 'Race simulation và trở về',
        activities: ['Setup T1 / T2', 'Bơi 1km hoặc 2km', 'Bike 56.5 hoặc 70.3', 'Run 4km và về lại TP.HCM'],
      },
    ],
    included: [
      'Lưu trú tại Stop and Go Làng Chài Resort (2 người/phòng, sắp xếp theo giới tính)',
      'Di chuyển khứ hồi TP.HCM – Bàu Trắng (1 người + 1 xe đạp)',
      'Các bữa ăn: Sáng (CN), Trưa (T7, CN), Tiệc tối BBQ (T7)',
      'Các buổi tập luyện, workshop với HLV Gopeaks',
      'Công tác tổ chức buổi thi thử: An toàn đường bơi (SUP), phao bơi, khu vực chuyển tiếp (bike rack), trông giữ xe, nhiếp ảnh, trạm tiếp nước, hỗ trợ viên, biển báo',
    ],
    notIncluded: [
      'Phụ thu 400.000đ nếu ở phòng đơn',
      'Chi phí cá nhân ngoài chương trình',
      'Thiết bị thi đấu cá nhân và bảo hiểm riêng',
    ],
    packages: [
      { name: 'Lựa chọn A', price: '3.500.000đ', note: 'Trọn gói, phổ biến nhất' },
      { name: 'Lựa chọn B', price: 'Liên hệ Zalo', note: 'Không lưu trú hoặc không di chuyển' },
      { name: 'Lựa chọn C', price: 'Liên hệ Zalo', note: 'Không lưu trú và không di chuyển' },
    ],
    pricingOptions: [
      {
        name: 'Lựa chọn A',
        title: 'Trọn gói',
        price: '3.500.000 VNĐ/VDV',
        note: 'Phụ thu 400.000 VNĐ nếu ở phòng đơn',
        summary: 'Phù hợp nhất nếu bạn muốn đi trọn trải nghiệm, từ di chuyển, lưu trú đến race simulation.',
        featured: true,
      },
      {
        name: 'Lựa chọn B',
        title: 'Liên hệ Zalo',
        price: 'Tuỳ nhu cầu',
        note: 'Không lưu trú hoặc không di chuyển',
        summary: 'Dành cho athlete chủ động một phần logistics nhưng vẫn muốn vào chương trình tập và race day support.',
      },
      {
        name: 'Lựa chọn C',
        title: 'Liên hệ Zalo',
        price: 'Tuỳ nhu cầu',
        note: 'Không lưu trú và không di chuyển',
        summary: 'Phù hợp nếu bạn đã ở gần điểm camp hoặc muốn tối ưu chi phí theo kế hoạch riêng.',
      },
    ],
    companionOption: {
      name: 'Người thân đi cùng',
      title: 'Bao gồm ăn, ở',
      price: '1.400.000 VNĐ/người',
      note: 'Di chuyển tự túc',
      summary: 'Giữ trải nghiệm gọn gàng cho người đồng hành mà không cần tham gia phần training.',
      featured: true,
    },
    programDays: [
      {
        id: 'day-1',
        label: 'Day 1',
        date: 'Thứ Bảy, ngày 7/3/2026',
        summary: 'Di chuyển, bơi biển làm quen, rà route và workshop trước buổi thi thử.',
        items: [
          { time: '5:30', title: 'Xe đón VĐV và xe đạp tại Phú Mỹ Hưng (Quận 7, TP.HCM)' },
          { time: '9:00', title: 'Dự kiến đến Stop and Go Làng Chài Resort, Bàu Trắng. Nhận phòng hoặc gửi đồ.' },
          {
            time: '9:30 – 11:00',
            title: '[Practice] Buổi tập bơi biển số 1',
            details: [
              'Làm quen nước mở, thực hành sighting, drafting, kỹ năng xuất phát và lên bờ.',
              'HLV hướng dẫn kỹ thuật và đảm bảo an toàn với SUP hỗ trợ.',
            ],
          },
          { time: '12:00', title: 'Nhận phòng chính thức, tắm rửa và nghỉ ngơi' },
          { time: '12:30 – 15:00', title: 'Ăn trưa và nghỉ trưa, chuẩn bị cho buổi chiều' },
          {
            time: '15:00',
            title: '[Transition & Check route]',
            details: ['Đạp đến vị trí T1, tập transition 1 và 2 tại điểm race rồi đạp về.'],
          },
          {
            time: '17:00',
            title: '[Phân tích & Dữ liệu]',
            details: ['Phân tích route FesTRIval / Ironman Đà Nẵng và workshop cùng coaches.'],
          },
          {
            time: '19:00',
            title: '[Ăn tối / BBQ]',
            details: ['Nạp năng lượng chuẩn bị race day và chào đón tất cả thành viên, gia đình đi cùng.'],
          },
          { time: '21:00', title: 'Nghỉ ngơi, chuẩn bị trang phục và dinh dưỡng cho buổi thi thử' },
        ],
      },
      {
        id: 'day-2',
        label: 'Day 2',
        date: 'Chủ Nhật, ngày 8/3/2026',
        summary: 'Setup race, hoàn thành bơi - đạp - chạy mô phỏng và trở về TP.HCM.',
        items: [
          { time: '5:40', title: 'Khởi động, setup T1 / T2 và giao túi đồ dùng T2 cho BTC' },
          { time: '6:00', title: 'Swim: 2 lựa chọn 1km hoặc 2km (1 hoặc 2 vòng)' },
          { time: '7:15', title: 'T1: Chuyển tiếp tại Stop and Go' },
          {
            time: '7:30',
            title: '[Bike] Xuất phát đạp xe',
            details: [
              'Cự ly 56.5: T1 → QD1 → QD2 → QD1, vòng 2 rẽ phải vào T2 tại Us&Me.',
              'Cự ly 70.3: T1 → QD1 → 4 vòng QD1-QD2, vòng 5 đi thêm 3.5km rồi rẽ trái vào T2.',
            ],
          },
          { time: '9:30', title: 'T2: Chuyển tiếp tại Us&Me' },
          {
            time: '9:45',
            title: '[Run] Xuất phát chạy',
            details: ['1 loop 4km: T2 → rẽ trái 1km quay đầu → T2 → tiếp 1km quay đầu → T2.'],
          },
          { time: '13:00', title: 'Xe đón vận động viên và xe đạp trở lại resort' },
          { time: '15:00', title: 'Trở về Sài Gòn' },
        ],
      },
    ],
    logistics: [
      'Xe hỗ trợ chở người và xe đạp khứ hồi',
      'Race day support với tiếp nước, chụp ảnh và biển báo',
      'Setup transition rõ ràng để giảm stress trước buổi thi thử',
      'Nhóm nhỏ nên coaches theo sát từng athlete hơn',
    ],
    stay: 'Stop and Go Làng Chài Resort',
    routeBrief: 'Một cuối tuần lý tưởng để kiểm tra form, học thêm từ route thật và bước vào mùa race với đầu óc gọn hơn.',
    workshopTopics: [
      'Xử lý trực trặc về xe đạp: Tập trung vào các kỹ năng thực tế và cần thiết trong thi đấu, ví dụ như thay ruột xe cấp tốc, sửa xích cơ bản',
      'Kỹ năng thi đấu ironman (cụ thể là 70.3 và 140.6): Bao gồm các chiến thuật pacing (phân phối sức), chiến lược dinh dưỡng và bù nước trong cuộc đua, kỹ năng mental game (tâm lý thi đấu)',
      'Kiến thức tập luyện: Chia sẻ kinh nghiệm, các nguyên tắc tập luyện quan trọng trong giai đoạn chuẩn bị cuối cùng trước giải đấu',
      'Hỏi đáp chuyên sâu: Cơ hội để các vận động viên đặt câu hỏi trực tiếp và nhận giải đáp từ các Huấn luyện viên Gopeaks',
    ],
    trainingFeatures: [
      'Tập làm quen với bơi open: biển và hồ',
      'Tập kỹ năng bơi đạp và chạy áp dụng thực tế vào race',
      'Workshops với các chủ đề cập nhật xu hướng tập luyện khoa học',
      'Chúng tôi cho các bạn trải nghiệm như một cuộc đua thực sự với trạm hỗ trợ, phần thưởng.',
    ],
    safetyFeatures: [
      'Chúng tôi đảm bảo an toàn cho các bạn',
      'Cứu hộ trên đường bơi: SUP, cano, phao định hướng',
      'Hỗ trợ trên đường đạp và chạy: đánh dấu điểm quay đầu, trạm nước, hỗ trợ kỹ thuật.',
      'Khu vực transition',
    ],
    stayFeatures: [
      '2 ngày 1 đêm tại Resort Stop And Go Làng Chài',
      'Tận hưởng những món ăn đặc sản địa phương',
      'Giao lưu cùng các "đồng Tri", các HLV và gia đình',
      'Trải nghiệm khu vực nghỉ ngơi, chuẩn bị cho cuộc thi Triathlon tại Bàu Trắng diễn ra vào 19/4',
    ],
    gettingThere: {
      address: 'STOP AND GO LÀNG CHÀI RESORT, XÃ HOÀ THẮNG, BÌNH THUẬN',
      options: [
        {
          label: 'Lựa chọn 1',
          description: 'Tự đến bằng xe riêng. Nếu đi từ sài gòn nên đi bằng đường cao tốc 01, thời gian dự kiến 2h30.',
        },
        {
          label: 'Lựa chọn 2',
          description: 'Đi bằng xe khách của BTC. Xe đạp gửi theo xe.',
        },
      ],
      firstEvent:
        'Thời gian gặp gỡ: 8:30 sáng tại stop and go làng chài resort; check in.\n9:30am chào mừng và Briefing ngắn trước buổi tập bơi.',
    },
  },
  {
    id: 'phu-quoc-coastal-camp',
    destination: 'phu-quoc',
    destinationName: 'Phú Quốc',
    title: 'Training Camp Ven Biển Phú Quốc',
    subtitle: 'Đạp biển, bơi sớm và nhịp nghỉ dưỡng đủ sang',
    seoTitle: 'Training camp Phú Quốc | Race-cation đạp xe, bơi biển và hồi phục',
    seoDescription:
      'Training camp tại Phú Quốc dành cho athlete yêu ride ven biển, bơi nước mở và trải nghiệm nghỉ dưỡng cân bằng giữa tập luyện, phục hồi và khám phá điểm đến.',
    date: '21 – 25 tháng 5, 2026',
    duration: '5 ngày 4 đêm',
    disciplines: ['Đạp xe', 'Bơi biển', 'Chạy bộ'],
    level: 'Trung cấp đến nâng cao',
    priceFrom: '15.800.000đ',
    seatsTotal: 16,
    seatsLeft: 6,
    image: CAMP_IMAGES.phuQuoc,
    gallery: [CAMP_IMAGES.phuQuoc, CAMP_IMAGES.openWater, CAMP_IMAGES.sunriseRun, CAMP_IMAGES.villa],
    coaches: ['Phạm Thúy Vi', 'Điều Xuân Trung'],
    highlights: ['Sunrise ride', 'Open water session', 'Recovery spa', 'Seafood dinner'],
    overview:
      'Một camp đúng tinh thần race-cation: mỗi sáng là một buổi tập có chất lượng, mỗi chiều là khoảng trống đủ để hồi phục và tận hưởng Phú Quốc như một chuyến đi đáng giá.',
    itinerary: [
      { day: 1, title: 'Check-in và spin nhẹ', activities: ['Đón sân bay', 'Bike setup', 'Welcome dinner'] },
      { day: 2, title: 'Ride ven biển', activities: ['Long coastal ride', 'Mobility session', 'Coffee briefing'] },
      { day: 3, title: 'Bơi biển và brick', activities: ['Open water drills', 'Brick run ngắn', 'Dữ liệu và pacing'] },
      { day: 4, title: 'Recovery day', activities: ['Easy swim', 'Spa / free time', 'Sunset community dinner'] },
      { day: 5, title: 'Kết thúc', activities: ['Shake-out nhẹ', 'Brunch', 'Ra sân bay'] },
    ],
    included: [
      'Khách sạn 4 đêm gần biển',
      'Đón tiễn sân bay',
      'Các buổi tập và route support',
      'Bữa ăn chọn lọc trong chương trình',
      'Workshop ngắn về pacing và recovery',
    ],
    notIncluded: ['Vé máy bay', 'Thuê xe nếu cần', 'Chi phí cá nhân ngoài lịch chung'],
    packages: [
      { name: 'Phòng tiêu chuẩn', price: '15.800.000đ', note: 'Phòng đôi tiêu chuẩn' },
      { name: 'Phòng riêng', price: '19.600.000đ', note: 'Thoải mái hơn cho recovery' },
      { name: 'Đi cùng người thân', price: 'Liên hệ', note: 'Tư vấn theo nhu cầu' },
    ],
    pricingOptions: [
      {
        name: 'Phòng tiêu chuẩn',
        title: 'Tiêu chuẩn race-cation',
        price: '15.800.000 VNĐ',
        note: 'Phòng đôi, phù hợp đa số athlete',
        summary: 'Lựa chọn cân bằng giữa trải nghiệm ở, support tập luyện và chi phí hợp lý.',
        featured: true,
      },
      {
        name: 'Phòng riêng',
        title: 'Riêng tư hơn',
        price: '19.600.000 VNĐ',
        note: 'Phù hợp nếu bạn ưu tiên ngủ và hồi phục sâu',
        summary: 'Thêm không gian riêng nhưng vẫn giữ trọn nhịp race-cation của camp.',
      },
    ],
    logistics: [
      'Đón sân bay và chuyển đồ về khách sạn',
      'Support cho open water và route ride',
      'Meal selection phù hợp athlete',
      'Khung giờ nghỉ đủ dài để không bị quá tải',
    ],
    stay: 'Khách sạn ven biển Phú Quốc',
    routeBrief: 'Camp dành cho người muốn vừa có block tập đẹp mắt, vừa trở về với cảm giác được nghỉ thật sự.',
    workshopTopics: [
      'Kỹ thuật đạp xe đường dài: Tư thế, cadence và phân phối sức trên cung đường ven biển',
      'Dinh dưỡng cho multi-day camp: Chiến lược nạp carb, bổ sung điện giải và phục hồi giữa các ngày',
      'Open water nâng cao: Sighting, drafting và kỹ năng vào bờ – ra bờ biển thực chiến',
      'Hỏi đáp cá nhân: Đặt câu hỏi trực tiếp với HLV Gopeaks về kế hoạch race riêng của bạn',
    ],
    trainingFeatures: [
      'Ride ven biển với cung đường đẹp và dữ liệu power/HR thực',
      'Buổi bơi open water sáng sớm tại vịnh Phú Quốc',
      'Brick session kết hợp đạp xe và chạy',
      'Recovery có chủ đích: mobility, pool swim và khoảng nghỉ đủ dài',
    ],
    safetyFeatures: [
      'Kayak và phao đảm bảo an toàn trên đường bơi',
      'Xe hỗ trợ theo sát toàn bộ cung đường đạp xe',
      'Trạm tiếp nước và hỗ trợ kỹ thuật trên route',
    ],
    stayFeatures: [
      '4 đêm tại khách sạn ven biển Phú Quốc',
      'Bữa ăn được chọn lọc phù hợp cho athlete',
      'Giao lưu cộng đồng và chia sẻ dữ liệu sau mỗi buổi tập',
      'Khoảng nghỉ tự do để khám phá đảo theo cách riêng',
    ],
    gettingThere: {
      address: 'Phú Quốc, Kiên Giang',
      options: [
        {
          label: 'Lựa chọn 1 — Bay thẳng',
          description: 'Bay thẳng từ TP.HCM hoặc Hà Nội đến sân bay Phú Quốc. Team đón tại sân bay và hỗ trợ vận chuyển xe đạp.',
        },
        {
          label: 'Lựa chọn 2 — Tự sắp xếp',
          description: 'Tự di chuyển và check-in khách sạn camp. Team hỗ trợ bike setup và welcome briefing buổi tối.',
        },
      ],
      firstEvent: 'Check-in và bike setup tại khách sạn. Welcome dinner cùng cả nhóm lúc 19:00.',
    },
  },
  {
    id: 'da-nang-race-week',
    destination: 'da-nang',
    destinationName: 'Đà Nẵng',
    title: 'Basecamp Race Week Đà Nẵng',
    subtitle: 'Ở gần race, lịch gọn và logistics rất sạch',
    seoTitle: 'Race week Đà Nẵng | Basecamp triathlon với stay, route và support',
    seoDescription:
      'Basecamp race week tại Đà Nẵng giúp athlete tối ưu lưu trú, route preview, meal planning và support trước ngày thi đấu với user flow gọn, dễ quyết định.',
    date: '14 – 17 tháng 8, 2026',
    duration: '4 ngày 3 đêm',
    disciplines: ['Triathlon', 'Chạy bộ', 'Đạp xe'],
    level: 'Mọi cấp độ chuẩn bị cho race',
    priceFrom: '11.900.000đ',
    seatsTotal: 18,
    seatsLeft: 9,
    image: CAMP_IMAGES.raceDay,
    gallery: [CAMP_IMAGES.raceDay, CAMP_IMAGES.groupRide, CAMP_IMAGES.breakfast, CAMP_IMAGES.recovery],
    coaches: ['Phạm Thúy Vi', 'Điều Xuân Trung'],
    highlights: ['Shake-out ride', 'Route briefing', 'Meal planning', 'Race morning support'],
    overview:
      'Basecamp này không cố nhồi thêm volume. Mục tiêu là giúp bạn bước vào ngày đua với đầu óc nhẹ, lịch trình rõ, địa điểm ở hợp lý và mọi decision fatigue được xử lý từ trước.',
    itinerary: [
      { day: 1, title: 'Check-in và expo orientation', activities: ['Nhận phòng', 'Đi expo', 'Meal planning'] },
      { day: 2, title: 'Route feel', activities: ['Shake-out ride', 'Run course preview', 'Briefing tối'] },
      { day: 3, title: 'Nghỉ có chủ đích', activities: ['Recovery', 'Setup đồ race', 'Early dinner'] },
      { day: 4, title: 'Race morning support', activities: ['Di chuyển ra điểm thi', 'After-race recovery', 'Checkout'] },
    ],
    included: ['Khách sạn gần khu race', 'Briefing route và meal plan', 'Support di chuyển trong lịch camp', 'Recovery snack / coffee stop'],
    notIncluded: ['Phí đăng ký giải', 'Vé máy bay', 'Chi tiêu cá nhân'],
    packages: [
      { name: 'Basecamp cá nhân', price: '11.900.000đ', note: 'Ở gần race, lịch gọn' },
      { name: 'Đi cùng người thân', price: 'Liên hệ', note: 'Tối ưu lưu trú và lịch trình riêng' },
    ],
    pricingOptions: [
      {
        name: 'Basecamp cá nhân',
        title: 'Basecamp tiêu chuẩn',
        price: '11.900.000 VNĐ',
        note: '3 đêm ở, route briefing và support race week',
        summary: 'Dành cho athlete muốn giữ race week thật gọn và ít phát sinh nhất.',
        featured: true,
      },
      {
        name: 'Đi cùng người thân',
        title: 'Đi cùng người thân',
        price: 'Liên hệ',
        note: 'Tối ưu lưu trú và lịch trình riêng',
        summary: 'Phù hợp nếu bạn muốn race week vẫn thoải mái cho cả người đồng hành.',
      },
    ],
    logistics: [
      'Khách sạn gần khu race để giảm di chuyển',
      'Meal suggestion phù hợp race week',
      'Timeline rõ để không bị quá tải thông tin',
      'Support day-before và race morning',
    ],
    stay: 'Khách sạn trung tâm Đà Nẵng gần khu race',
    routeBrief: 'Một basecamp được thiết kế để bạn bớt lo logistics và tập trung vào ngày đua.',
    workshopTopics: [
      'Route briefing FesTRIval / Ironman Đà Nẵng: Phân tích chi tiết từng đoạn bơi, đạp và chạy',
      'Chiến thuật race week: Dinh dưỡng, lịch nghỉ ngơi và quản lý tâm lý ngày trước race',
      'Setup thiết bị và check đồ đua: Transition bag, đồ dự phòng và kế hoạch sáng race day',
      'Hỏi đáp cá nhân: Giải đáp từng câu hỏi cụ thể về race week cho từng athlete',
    ],
    trainingFeatures: [
      'Shake-out ride trên cung đường race thực tế để làm quen địa hình',
      'Run course preview nhẹ nhàng, bảo tồn sức trước race day',
      'Briefing chi tiết từng đoạn với dữ liệu và checkpoint thực tế',
      'Lịch trình gọn để athlete không bị quá tải trong tuần race',
    ],
    safetyFeatures: [
      'Xe hỗ trợ theo sát trong tất cả buổi tập tuần race',
      'Trạm tiếp nước và snack sau mỗi session',
      'Hỗ trợ vận chuyển đồ và xe đạp trong suốt tuần race',
      'Race morning support: đưa đón đến khu vực thi đấu và after-race recovery',
    ],
    stayFeatures: [
      '3 đêm tại khách sạn gần khu race, giảm thời gian di chuyển buổi sáng',
      'Meal planning phù hợp race week: carb load, timing bữa ăn',
      'Không gian yên tĩnh để nghỉ ngơi và tập trung trước ngày đua',
      'Checklist race day được chuẩn bị sẵn và review cùng HLV',
    ],
    gettingThere: {
      address: 'Đà Nẵng',
      options: [
        {
          label: 'Lựa chọn 1 — Bay thẳng',
          description: 'Bay thẳng đến sân bay Đà Nẵng. Team đón và chuyển về khách sạn gần khu race.',
        },
        {
          label: 'Lựa chọn 2 — Đến sớm',
          description: 'Đến Đà Nẵng trước 1–2 ngày để làm quen địa bàn và tránh mệt do di chuyển ngay trước camp.',
        },
      ],
      firstEvent: 'Check-in khách sạn và đi expo nhận packet. Briefing tổng quan race week lúc 18:00 tại khách sạn.',
    },
  },
];

export const CAMP_COACHES: CampCoach[] = [
  {
    id: 'pham-thuy-vi',
    name: 'Phạm Thúy Vi',
    role: 'Đồng sáng lập · Huấn luyện viên trưởng Gopeaks',
    discipline: 'Triathlon · Bơi lội · Open water',
    expertise:
      'Từ nền tảng kiện tướng bơi lội quốc gia đến ngôi vô địch nữ Việt Nam Ironman 70.3 Vietnam 2019, HLV Phạm Thúy Vi theo đuổi hướng huấn luyện đặt nền tảng hiếu khí, kỹ thuật và tư duy bền bỉ lên trước thành tích ngắn hạn. Chị từng dẫn dắt Đội tuyển Ba môn phối hợp Quốc gia tại SEA Games 31 và 32 giành 2 HCV, 2 HCB và 2 HCĐ.',
    style:
      'Triết lý của chị là xây nền vững trước khi tăng tải: cá nhân hóa theo từng cơ thể, ưu tiên cải thiện điểm yếu để tạo nên VĐV toàn diện, và giữ niềm vui tập luyện như một phần bắt buộc của hành trình dài. Kinh nghiệm đỉnh cao cùng chứng chỉ World Triathlon và World Aquatics giúp mọi giáo án vừa khoa học vừa thực tế.',
    bestFor:
      'Athlete muốn xây nền aerobic chắc, nâng kỹ thuật bơi và open water, hoặc cần một HLV có kinh nghiệm thi đấu đỉnh cao và dẫn dắt đội tuyển quốc gia.',
    camps: ['Cuối Tuần Thi Thử Bàu Trắng', 'Phú Quốc Coastal Camp', 'Đà Nẵng Race Week Basecamp'],
    image: CAMP_IMAGES.coachThuVi,
    certifications: [
      'HLV trưởng Đội tuyển Ba môn phối hợp Quốc gia SEA Games 31 & 32',
      'World Triathlon Certified Educator',
      'World Triathlon Level 2 Coach',
      'World Aquatics (FINA) Level 2 Coach',
      'Vô địch nữ Việt Nam Ironman 70.3 Vietnam 2019',
      '8 năm làm việc cùng đội tuyển Singapore',
    ],
    certificationImages: [
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1773737834/5_cnveal.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1773737834/6_ikgli1.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1773737834/4_u30xgp.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1773737834/1_ldoyty.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1773737834/3_xpnoqm.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1773737836/2_keewax.jpg',
    ],
    experience: '15+ năm',
    athletes: 200,
    quote:
      'Muốn đi xa và mạnh ở cuối cuộc đua, trước hết phải xây một nền tảng thật vững và đủ vui để bạn còn muốn tiếp tục lâu dài.',
  },
  {
    id: 'dieu-xuan-trung',
    name: 'Điều Xuân Trung',
    role: 'Sáng lập Gopeaks · Fitzone · Trikids',
    discipline: 'Triathlon · Đạp xe · Data-driven coaching',
    expertise:
      'HLV Điều Xuân Trung xây giáo án dựa trên dữ liệu chứ không dựa vào cảm tính. Anh đọc cơ thể VĐV qua FTP, VO2max, FRC và nhịp tim để tạo nên lộ trình cá nhân hóa 100%, giúp học viên mạnh hơn, nhanh hơn, phục hồi tốt hơn và giảm nguy cơ chấn thương.',
    style:
      'Phong cách của anh là huấn luyện thông minh, logic và rất thực tế cho người bận rộn. Tại Gopeaks, anh là người đứng sau các giáo án số hóa, đồng hành cùng nhiều học viên là doanh nhân và nhân viên văn phòng chinh phục Ironman 70.3, Ironman 140.6 và các cự ly sức bền dài hơi.',
    bestFor:
      'Athlete muốn tập bằng dữ liệu, tối ưu thời gian sống bận rộn, hoặc cần kế hoạch rõ ràng để hướng tới 70.3, 140.6 và race dài ngày.',
    camps: ['Cuối Tuần Thi Thử Bàu Trắng', 'Phú Quốc Coastal Camp', 'Đà Nẵng Race Week Basecamp'],
    image: CAMP_IMAGES.coachXuanTrung,
    certifications: [
      'TrainingPeaks Level 2 Certified Coach',
      'USA Triathlon Level 2 Certified Coach',
      'USA Cycling Level 3 Certified Coach',
      'Giảng viên USA Triathlon Level 2',
      'Race Director USA Triathlon',
      'WKO · How to Coach Kids · Esport · Master EMS',
    ],
    certificationImages: [
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462930/4_rzimtq.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462930/18_hw2gna.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462930/16_tlcavd.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462930/2_uyapyg.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462930/3_tnbnyp.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462930/1_sg5pey.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462929/10_rec5k6.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462930/13_xpvwbc.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462929/17_sqrw3m.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462929/7_lbae52.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462929/15_r9dxlh.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462929/12_y6hb2n.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462929/14_yzpemz.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462928/6_lusjo1.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462929/5_oui2rd.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462928/9_awfmzl.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462928/11_shyeh6.jpg',
      'https://res.cloudinary.com/dxai5ztql/image/upload/q_auto/f_auto/v1775462928/8_thifkq.jpg',
    ],
    experience: '10+ năm',
    athletes: 150,
    quote:
      'Một giáo án tốt không chỉ bắt bạn tập đủ, mà phải chứng minh bằng dữ liệu vì sao bạn nên tập như vậy.',
  },
];

export const PAST_CAMP_STORIES = [
  {
    id: 'story-bau-trang',
    title: 'Bàu Trắng Race Simulation: cuối tuần vào race mode',
    excerpt: 'Một cuối tuần ngắn nhưng đủ để cả nhóm test form, sửa transition và rời camp với tâm lý thi đấu chắc hơn.',
    image: CAMP_IMAGES.memoryOne,
    gallery: [CAMP_IMAGES.memoryOne, CAMP_IMAGES.groupRide, CAMP_IMAGES.raceDay],
    destination: 'Bàu Trắng',
    testimonial: {
      name: 'Lê Thành Tùng',
      text: 'Điều mình thích nhất là mọi thứ rất gọn, không rối và đủ thật để cảm nhận race day.',
      avatar: CAMP_IMAGES.coachThree,
    },
  },
  {
    id: 'story-phu-quoc',
    title: 'Phú Quốc Coastal Camp: tập sâu nhưng vẫn thấy mình đang đi nghỉ',
    excerpt: 'Ride ven biển, bơi sớm và những buổi tối đúng nghĩa recovery làm nên cảm giác race-cation rất rõ.',
    image: CAMP_IMAGES.memoryTwo,
    gallery: [CAMP_IMAGES.memoryTwo, CAMP_IMAGES.phuQuoc, CAMP_IMAGES.villa],
    destination: 'Phú Quốc',
    testimonial: {
      name: 'Nguyễn Hà My',
      text: 'Ít khi một chuyến tập lại cho cảm giác thoải mái và đẹp đến vậy.',
      avatar: CAMP_IMAGES.coachFour,
    },
  },
  {
    id: 'story-da-nang',
    title: 'Đà Nẵng Race Week: ít stress hơn, race cũng gọn hơn',
    excerpt: 'Khi nơi ở, bữa ăn và lịch race week đều đã được sắp gọn, athlete sẽ giữ đầu óc rất khác vào ngày thi.',
    image: CAMP_IMAGES.memoryThree,
    gallery: [CAMP_IMAGES.memoryThree, CAMP_IMAGES.breakfast, CAMP_IMAGES.recovery],
    destination: 'Đà Nẵng',
    testimonial: {
      name: 'Phạm Đức Anh',
      text: 'Basecamp giúp mình tập trung vào race thay vì mệt vì logistics.',
      avatar: CAMP_IMAGES.coachOne,
    },
  },
] as const;

export const STORY_DETAIL_CONTENT: Record<
  string,
  {
    date: string;
    readTime: string;
    heroImage: string;
    heroCaption: string;
    tags: string[];
    stats: { value: string; unit: string; label: string }[];
    intro: string;
    sections: StoryDetailSection[];
    gallery: string[];
    foodMoments: { label: string; desc: string; icon: string }[];
    testimonials: { name: string; text: string; avatar: string; role: string }[];
    relatedIds: string[];
  }
> = {
  'story-bau-trang': {
    date: '12 tháng 3, 2026',
    readTime: '5 phút',
    heroImage: CAMP_IMAGES.coastalRoad,
    heroCaption: 'Race simulation ở Bàu Trắng là kiểu trải nghiệm vừa đủ thật để thấy mình đang ở đâu trước mùa giải.',
    tags: ['Bàu Trắng', 'Race simulation', 'Triathlon'],
    stats: [
      { value: '2', unit: 'ngày', label: 'Thời lượng' },
      { value: '24', unit: 'VĐV', label: 'Quy mô tối đa' },
      { value: '4', unit: '', label: 'Touchpoints chính' },
      { value: '1', unit: '', label: 'Race vibe rất thật' },
    ],
    intro:
      'Không phải ai cũng cần một training camp dài. Với nhiều athlete, thứ cần nhất trước mùa race chỉ là một cuối tuần đủ thật để rà lại mọi thứ: bơi biển, transition, pacing và tâm lý thi đấu.',
    sections: [
      {
        type: 'paragraph',
        text: 'Bàu Trắng Race Simulation Weekend được thiết kế để giảm bớt sự hỗn loạn mà athlete thường gặp khi tự test form. Lịch trình ngắn, rõ, có support đúng chỗ và vẫn giữ được cảm giác đi một chuyến cuối tuần đáng nhớ.',
      },
      {
        type: 'image',
        src: CAMP_IMAGES.raceDay,
        caption: 'Buổi thi thử giúp cả nhóm chạm đúng cảm giác race day mà không bị áp lực thành tích.',
        wide: true,
      },
      {
        type: 'pullQuote',
        text: 'Mình không cần thêm một buổi tập nặng. Mình cần một cuối tuần giúp mọi thứ rõ ràng hơn, và camp này làm đúng điều đó.',
        author: 'Lê Thành Tùng',
        role: 'Athlete tham gia race simulation',
      },
      {
        type: 'heading',
        text: 'Điều giá trị nhất là sự gọn gàng',
      },
      {
        type: 'paragraph',
        text: 'Từ việc xe chở cả người và xe đạp đi khứ hồi, đến cách team setup T1 và T2, rồi workshop route trước buổi thi thử, toàn bộ flow được sắp để athlete không phải tiêu hao năng lượng cho chuyện lặt vặt.',
      },
      {
        type: 'grid',
        images: [
          { src: CAMP_IMAGES.groupRide, caption: 'Check route trước race giúp bike leg bớt căng thẳng hơn.' },
          { src: CAMP_IMAGES.resort, caption: 'Resort gần khu tập giúp lịch trình ngắn và dễ thở hơn.' },
        ],
      },
    ],
    gallery: [CAMP_IMAGES.coastalRoad, CAMP_IMAGES.raceDay, CAMP_IMAGES.groupRide, CAMP_IMAGES.resort],
    foodMoments: [
      { label: 'BBQ tối thứ Bảy', desc: 'Một bữa ăn cộng đồng đủ vui để kết nối cả nhóm trước race day.', icon: '01' },
      { label: 'Bữa sáng nhẹ trước thi', desc: 'Gọn, dễ tiêu và đúng tinh thần chuẩn bị cho buổi mô phỏng.', icon: '02' },
      { label: 'Tiếp nước trong race', desc: 'Support không phô trương nhưng đủ để athlete yên tâm.', icon: '03' },
    ],
    testimonials: [
      {
        name: 'Lê Thành Tùng',
        text: 'Điều mình thích nhất là mọi thứ rất gọn, không rối và đủ thật để cảm nhận race day.',
        avatar: CAMP_IMAGES.coachThree,
        role: 'Half-distance athlete',
      },
      {
        name: 'Nguyễn Khánh Linh',
        text: 'Open water practice và phần transition giúp mình tự tin hơn rất nhiều so với tự tập một mình.',
        avatar: CAMP_IMAGES.coachFour,
        role: 'First-time triathlete',
      },
    ],
    relatedIds: ['story-phu-quoc', 'story-da-nang'],
  },
  'story-phu-quoc': {
    date: '29 tháng 5, 2026',
    readTime: '6 phút',
    heroImage: CAMP_IMAGES.phuQuoc,
    heroCaption: 'Phú Quốc cho cảm giác rất khác: mỗi buổi tập đều như được đặt trong một kỳ nghỉ có chủ đích.',
    tags: ['Phú Quốc', 'Race-cation', 'Recovery'],
    stats: [
      { value: '5', unit: 'ngày', label: 'Trải nghiệm' },
      { value: '16', unit: 'VĐV', label: 'Nhóm tối đa' },
      { value: '3', unit: '', label: 'Môn phối hợp' },
      { value: '100', unit: '%', label: 'Tinh thần muốn quay lại' },
    ],
    intro:
      'Nhiều camp tập tốt nhưng ít camp thật sự đẹp. Phú Quốc Coastal Endurance Camp cố tình giữ cả hai: đủ chất lượng cho athlete và đủ đẹp để ai cũng nhớ đến như một chuyến đi.',
    sections: [
      {
        type: 'paragraph',
        text: 'Phú Quốc phù hợp với kiểu athlete không muốn đóng khung mình trong một trại tập “căng cứng”. Ở đây, training vẫn nghiêm túc, nhưng phần trải nghiệm điểm đến cũng được thiết kế để trở thành một phần của hiệu quả tập luyện.',
      },
      {
        type: 'image',
        src: CAMP_IMAGES.openWater,
        caption: 'Bơi biển buổi sớm là một trong những khoảnh khắc được nhắc lại nhiều nhất sau camp.',
        wide: true,
      },
      {
        type: 'pullQuote',
        text: 'Ít khi một chuyến tập lại cho cảm giác thoải mái và đẹp đến vậy.',
        author: 'Nguyễn Hà My',
        role: 'Camper tại Phú Quốc',
      },
      {
        type: 'heading',
        text: 'Recovery không bị coi như phần phụ',
      },
      {
        type: 'paragraph',
        text: 'Khoảng trống trong lịch không phải để lấp bằng nhiều nội dung hơn. Nó được giữ lại cho giấc ngủ, bữa ăn tử tế, một buổi spa, hay chỉ đơn giản là ngồi yên nhìn biển để cơ thể thật sự nhận được phần hồi phục mình xứng đáng có.',
      },
      {
        type: 'grid',
        images: [
          { src: CAMP_IMAGES.sunriseRun, caption: 'Sunrise run nhẹ giúp giữ nhịp nhưng không phá recovery.' },
          { src: CAMP_IMAGES.villa, caption: 'Stay tốt khiến chất lượng cả chuyến đi thay đổi rõ rệt.' },
        ],
      },
    ],
    gallery: [CAMP_IMAGES.phuQuoc, CAMP_IMAGES.openWater, CAMP_IMAGES.sunriseRun, CAMP_IMAGES.villa],
    foodMoments: [
      { label: 'Seafood dinner', desc: 'Bữa tối ven biển là lúc cả nhóm kể lại một ngày đã qua.', icon: '01' },
      { label: 'Breakfast đúng giờ', desc: 'Bữa sáng gọn, sạch, vừa đủ cho buổi tập kế tiếp.', icon: '02' },
      { label: 'Coffee stop sáng', desc: 'Một nhịp chậm cần thiết để chuyến đi thật sự có chiều sâu.', icon: '03' },
    ],
    testimonials: [
      {
        name: 'Nguyễn Hà My',
        text: 'Ít khi một chuyến tập lại cho cảm giác thoải mái và đẹp đến vậy.',
        avatar: CAMP_IMAGES.coachFour,
        role: 'Age-group athlete',
      },
      {
        name: 'Phan Đức Kiên',
        text: 'Ride đẹp, stay tốt và lịch không bị nhồi. Đây là kiểu camp mình muốn quay lại hàng năm.',
        avatar: CAMP_IMAGES.coachOne,
        role: 'Cyclist',
      },
    ],
    relatedIds: ['story-bau-trang', 'story-da-nang'],
  },
  'story-da-nang': {
    date: '18 tháng 8, 2026',
    readTime: '4 phút',
    heroImage: CAMP_IMAGES.raceDay,
    heroCaption: 'Basecamp race week không cần hào nhoáng. Nó chỉ cần làm athlete bớt phân tán và thi đấu gọn hơn.',
    tags: ['Đà Nẵng', 'Race week', 'Basecamp'],
    stats: [
      { value: '4', unit: 'ngày', label: 'Basecamp' },
      { value: '3', unit: '', label: 'Bước chính' },
      { value: '1', unit: '', label: 'Race mindset rõ ràng' },
      { value: '0', unit: '', label: 'Logistics rối' },
    ],
    intro:
      'Khi race week đến gần, athlete không cần thêm thật nhiều nội dung. Điều cần hơn là một nhịp chuẩn bị đủ gọn để năng lượng tinh thần được dành cho ngày thi đấu.',
    sections: [
      {
        type: 'paragraph',
        text: 'Đà Nẵng Race Week Basecamp tập trung vào user flow trước race: ở đâu, ăn gì, đi như thế nào, briefing lúc nào, và phần nào nên bỏ bớt để đầu óc không bị nặng bởi những quyết định nhỏ.',
      },
      {
        type: 'image',
        src: CAMP_IMAGES.breakfast,
        caption: 'Một bữa sáng đúng timing đôi khi quan trọng không kém một buổi shake-out hoàn hảo.',
        wide: false,
      },
      {
        type: 'pullQuote',
        text: 'Basecamp giúp mình tập trung vào race thay vì mệt vì logistics.',
        author: 'Phạm Đức Anh',
        role: 'Athlete race week tại Đà Nẵng',
      },
      {
        type: 'heading',
        text: 'Race week nên ít tiếng ồn hơn',
      },
      {
        type: 'paragraph',
        text: 'Khi nơi ở gần race, meal plan đã được chốt và thời gian nghỉ có chủ đích, athlete sẽ bước vào ngày đua với cảm giác gọn hơn. Đó là thứ basecamp này cố ý tạo ra, thay vì nhồi thêm hoạt động cho “đủ giá trị”.',
      },
      {
        type: 'grid',
        images: [
          { src: CAMP_IMAGES.recovery, caption: 'Khoảng nghỉ được giữ đúng chỗ để đầu óc không quá tải.' },
          { src: CAMP_IMAGES.groupRide, caption: 'Shake-out ngắn là đủ để cơ thể nhớ cảm giác vận động.' },
        ],
      },
    ],
    gallery: [CAMP_IMAGES.raceDay, CAMP_IMAGES.breakfast, CAMP_IMAGES.recovery, CAMP_IMAGES.groupRide],
    foodMoments: [
      { label: 'Meal plan trước race', desc: 'Bớt thử nghiệm, bớt rủi ro và ít phân tán hơn.', icon: '01' },
      { label: 'Coffee stop ngắn', desc: 'Một khoảng nhẹ để cả nhóm giữ tinh thần thoải mái.', icon: '02' },
      { label: 'Recovery snack sau race', desc: 'Gọn, nhanh và có mặt đúng lúc athlete cần.', icon: '03' },
    ],
    testimonials: [
      {
        name: 'Phạm Đức Anh',
        text: 'Basecamp giúp mình tập trung vào race thay vì mệt vì logistics.',
        avatar: CAMP_IMAGES.coachOne,
        role: 'Age-group racer',
      },
      {
        name: 'Vũ Minh Huy',
        text: 'Mọi thứ ít rối hơn hẳn, nên lúc vào race mình thấy đầu óc rất sạch.',
        avatar: CAMP_IMAGES.coachThree,
        role: 'Triathlete',
      },
    ],
    relatedIds: ['story-bau-trang', 'story-phu-quoc'],
  },
};

export const CAMP_FAQ = [
  {
    q: 'Race-cation của Gopeaks phù hợp với ai?',
    a: 'Phù hợp với athlete đang muốn tập tốt hơn nhưng vẫn muốn chuyến đi có cảm giác đáng nhớ. Có camp ngắn 2 ngày 1 đêm, cũng có camp 4 đến 5 ngày cho người muốn kết hợp tập luyện và nghỉ dưỡng.',
  },
  {
    q: 'Tôi đi một mình có ổn không?',
    a: 'Hoàn toàn ổn. Nhiều athlete đi một mình và nhanh chóng kết nối nhờ lịch sinh hoạt chung, bữa ăn cộng đồng và nhóm nhỏ dễ trò chuyện.',
  },
  {
    q: 'Nếu chưa tự tin ở open water thì sao?',
    a: 'Các camp có bơi biển đều có HLV hướng dẫn, support an toàn và nhịp làm quen từ cơ bản đến thực chiến hơn. Bạn không bị thả vào môi trường quá nhanh.',
  },
  {
    q: 'Có hỗ trợ người thân đi cùng không?',
    a: 'Có. Một số camp có gói cho người thân đi cùng, phù hợp nếu bạn muốn giữ trọn trải nghiệm mà vẫn tiện cho gia đình hoặc partner đồng hành.',
  },
  {
    q: 'Camp đã bao gồm những gì?',
    a: 'Tùy từng camp, nhưng thông thường sẽ có lưu trú, một phần bữa ăn, support tập luyện, route briefing và logistics cơ bản để người tham gia không phải tự xoay quá nhiều.',
  },
  {
    q: 'Nếu tôi không cần lưu trú hoặc không cần di chuyển thì sao?',
    a: 'Với một số camp như Bàu Trắng Race Simulation Weekend, team có phương án linh hoạt. Bạn có thể liên hệ qua Zalo để được báo gói phù hợp nhu cầu thực tế.',
  },
  {
    q: 'Tôi cần mang theo những gì?',
    a: 'Bạn chỉ cần chuẩn bị trang bị tập luyện cá nhân, đồ thi đấu nếu có race simulation và những vật dụng cá nhân thiết yếu. Team sẽ gửi checklist cụ thể trước ngày đi.',
  },
  {
    q: 'Có hỗ trợ xe đạp và transition không?',
    a: 'Có. Những camp thiên về race rehearsal đều có hỗ trợ khu transition, bike rack, route support và hướng dẫn setup cơ bản để mọi thứ diễn ra sạch hơn.',
  },
  {
    q: 'Tôi đăng ký như thế nào?',
    a: 'Bạn có thể bắt đầu ở trang Đăng ký, chọn camp phù hợp rồi để lại thông tin. Team sẽ liên hệ lại để xác nhận chỗ, gói dịch vụ và các lưu ý chuẩn bị.',
  },
  {
    q: 'Nếu lịch của tôi chưa chắc thì sao?',
    a: 'Bạn vẫn có thể nhắn trước để giữ tư vấn. Team sẽ giúp bạn chọn camp theo lịch, trình độ và mục tiêu thay vì ép vào một gói cứng không phù hợp.',
  },
] as const;

export const TRAVEL_SUPPORT_SECTIONS = [
  {
    title: 'Lưu trú hợp lý cho athlete',
    description: 'Ưu tiên vị trí gần điểm tập, không gian yên tĩnh để ngủ sâu và flow di chuyển ngắn hơn trong suốt camp.',
  },
  {
    title: 'Di chuyển gọn và ít phát sinh',
    description: 'Từ xe khứ hồi cho người và xe đạp đến airport transfer, team cố gắng giảm các bước athlete phải tự xoay.',
  },
  {
    title: 'Bữa ăn đủ năng lượng',
    description: 'Không cầu kỳ quá mức, nhưng đúng timing và phù hợp nhịp tập để athlete không phải tự giải quyết quá nhiều.',
  },
  {
    title: 'Support tại chỗ',
    description: 'Route briefing, transition setup, safety support và những chạm nhỏ giúp cả chuyến đi trơn tru hơn.',
  },
  {
    title: 'Khoảng nghỉ có chủ đích',
    description: 'Những nhịp thở trong lịch trình được giữ lại để cơ thể thật sự hồi phục thay vì chỉ đổi cảnh rồi tiếp tục mệt.',
  },
  {
    title: 'Đi cùng người thân vẫn ổn',
    description: 'Một số camp có phương án dành cho người đi cùng để chuyến đi vừa gọn cho athlete vừa dễ chịu cho cả nhóm.',
  },
] as const;

export const TRAVEL_SUPPORT_METRICS = [
  { label: 'Điểm đến chính', value: String(DESTINATIONS.length) },
  { label: 'Camp đang mở', value: String(UPCOMING_CAMPS.length) },
  { label: 'Quy mô nhóm tối đa', value: '24' },
  { label: 'Flow đã tối ưu', value: 'Từ ở đến race' },
] as const;

export function getCampById(id: string) {
  return UPCOMING_CAMPS.find((camp) => camp.id === id) ?? null;
}

export function getDestinationById(id: string) {
  return DESTINATIONS.find((destination) => destination.id === id) ?? null;
}
