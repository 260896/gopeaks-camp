import { CAMP_IMAGES } from './campData';

type DestinationStat = {
  label: string;
  value: string;
};

type DestinationImageCard = {
  image: string;
  label?: string;
  title?: string;
  caption?: string;
  aspect?: 'wide' | 'portrait' | 'square';
};

type DestinationDirectoryCard = {
  id: 'bau-trang' | 'phu-quoc' | 'da-nang';
  name: string;
  tagline: string;
  description: string;
  bestFor: string;
  season: string;
  airport: string;
  image: string;
  terrain: string[];
  disciplines: string[];
  localRhythm: string[];
  seoTitle: string;
  seoDescription: string;
};

type DestinationFeaturedCampCard = {
  date: string;
  title: string;
  subtitle: string;
  highlights: string[];
};

export type DestinationEditorialData = {
  slug: 'bau-trang' | 'phu-quoc' | 'da-nang';
  directory: DestinationDirectoryCard;
  hero: {
    image: string;
    eyebrow: string;
    title: string;
    description: string;
    facts: DestinationStat[];
  };
  overviewSpotlight: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    imageLabel: string;
    imageTitle: string;
    imageDescription: string;
    facts: Array<{
      label: string;
      value: string;
    }>;
    tags: string[];
  };
  sampleSchedule: {
    eyebrow: string;
    title: string;
    description: string;
    items: Array<{
      label: string;
      title: string;
      description: string;
      image: string;
    }>;
  };
  trainingExperience: {
    eyebrow: string;
    title: string;
    description: string;
    items: Array<{
      label: string;
      title: string;
      description: string;
      image: string;
    }>;
  };
  immersiveMedia: {
    eyebrow: string;
    title: string;
    description: string;
    video: {
      src: string;
      poster: string;
      label: string;
      title: string;
    };
    moments: Array<{
      image: string;
      label: string;
      title: string;
    }>;
  };
  showcaseGallery: {
    eyebrow: string;
    title: string;
    description: string;
    panorama: {
      image: string;
      label: string;
      title: string;
    };
    items: Array<{
      image: string;
      label: string;
      title?: string;
      aspect?: 'wide' | 'portrait' | 'square';
    }>;
  };
  routeStay: {
    eyebrow: string;
    title: string;
    description: string;
  };
  travelFlow: {
    eyebrow: string;
    title: string;
    description: string;
    timeline: Array<{
      day: string;
      time: string;
      title: string;
      description: string;
    }>;
    planner: Array<{
      label: string;
      value: string;
      note: string;
    }>;
  };
  campOffering: {
    eyebrow: string;
    title: string;
    description: string;
    featuredCard: DestinationFeaturedCampCard;
  };
  fullBleedImage: string;
  moodStrip: Array<{
    image: string;
    label: string;
  }>;
  storyGrid: {
    hero: DestinationImageCard;
    secondary: DestinationImageCard[];
  };
  chapters: Array<{
    id: string;
    label: string;
    title: string;
    description: string;
    bullets: string[];
    image: string;
    align?: 'left' | 'right';
  }>;
  imageBreak: string;
  dayFlow: Array<{
    label: string;
    title: string;
    description: string;
    image: string;
  }>;
  essentials: Array<{
    eyebrow: string;
    title: string;
    description: string;
    tag: string;
  }>;
  signatureGallery: {
    hero: DestinationImageCard;
    items: DestinationImageCard[];
  };
  featuredCamp: {
    eyebrow: string;
    title: string;
    description: string;
    tags: string[];
  };
  finalCta: {
    eyebrow: string;
    title: string;
    description: string;
  };
};

export const DESTINATION_DETAIL_CONTENT: Record<DestinationEditorialData['slug'], DestinationEditorialData> = {
  'bau-trang': {
    slug: 'bau-trang',
    directory: {
      id: 'bau-trang',
      name: 'Bàu Trắng',
      tagline: 'Race rehearsal ven biển',
      description: 'Một điểm đến ngắn ngày nhưng rất rõ mood race: gió cát, open water, bike thẳng và cảm giác thi thử rất thật.',
      bestFor: 'Triathlon, race rehearsal, cuối tuần đổi gió',
      season: 'Tháng 2 đến tháng 4',
      airport: 'TP.HCM + xe riêng khoảng 4,5 giờ',
      image: CAMP_IMAGES.coastalRoad,
      terrain: ['Biển gió lớn', 'Đường thẳng nhanh', 'Transition rộng'],
      disciplines: ['Bơi biển', 'Đạp xe', 'Chạy bộ'],
      localRhythm: ['Cà phê biển sáng sớm', 'BBQ cuối ngày', 'Lịch gọn, ít di chuyển'],
      seoTitle: 'Bàu Trắng | Điểm đến race-cation cùng Gopeaks',
      seoDescription: 'Khám phá Bàu Trắng như một destination editorial page: biển đẹp, race rehearsal, đạp xe, ăn uống và camp triathlon ngắn ngày.',
    },
    hero: {
      image: CAMP_IMAGES.coastalRoad,
      eyebrow: 'Điểm đến race-cation',
      title: 'Bàu Trắng cho cuối tuần race rehearsal.',
      description: 'Đi ngắn, tập thật, ảnh đẹp.',
      facts: [
        { label: 'Nhịp điểm đến', value: 'Rehearsal ven biển' },
        { label: 'Mùa đẹp', value: 'Tháng 2-4' },
        { label: 'Thời lượng', value: '2 ngày 1 đêm' },
        { label: 'Phù hợp', value: 'Swim + bike + run' },
      ],
    },
    overviewSpotlight: {
      eyebrow: 'Điểm nhấn',
      title: 'Cảm giác ở Bàu Trắng.',
      description: 'Gió biển, mặt đường thoáng và không khí thi thử khiến chuyến đi ngắn vẫn đủ đã.',
      image: CAMP_IMAGES.raceDay,
      imageLabel: 'Thi thử ven biển',
      imageTitle: 'Race mood rất rõ',
      imageDescription: 'Bàu Trắng đáng đi vì mọi thứ gọn, thật và rất dễ chuyển từ cảm hứng sang hành động.',
      facts: [
        { label: 'Vibe', value: 'Biển sớm, gió cát và tinh thần rehearsal rõ ràng.' },
        { label: 'Mùa phù hợp', value: 'Tháng 2-4' },
        { label: 'Di chuyển', value: 'Từ TP.HCM đi xe riêng khoảng 4,5 giờ' },
      ],
      tags: ['Biển gió lớn', 'Road thoáng', 'Transition rõ ràng'],
    },
    sampleSchedule: {
      eyebrow: 'Một ngày ở đây',
      title: 'Nhìn nhanh một ngày ở Bàu Trắng.',
      description: 'Ít chữ, đủ hình dung, rất dễ quyết định.',
      items: [
        {
          label: 'Sáng sớm',
          title: 'Open water nhẹ đầu',
          description: 'Xuống nước lúc bãi còn yên để cơ thể vào nhịp và làm quen đường bơi.',
          image: CAMP_IMAGES.openWater,
        },
        {
          label: 'Buổi trưa',
          title: 'Bike rehearsal',
          description: 'Road dài, thoáng và dễ giữ effort nên rất hợp để thử race pace.',
          image: CAMP_IMAGES.coastalRoad,
        },
        {
          label: 'Buổi tối',
          title: 'Debrief cùng team',
          description: 'Ngồi lại bóc tách pacing, transition và những điểm cần chỉnh thật nhanh.',
          image: CAMP_IMAGES.dinner,
        },
      ],
    },
    trainingExperience: {
      eyebrow: 'Tập luyện ở đây',
      title: 'Bơi, đạp, chạy đều có cá tính riêng.',
      description: 'Mỗi môn chỉ giữ lại một ý chính để người xem nắm thật nhanh.',
      items: [
        {
          label: 'Swim',
          title: 'Bơi biển có support',
          description: 'Có SUP theo sát nên hợp cả người mới vào open water.',
          image: CAMP_IMAGES.openWater,
        },
        {
          label: 'Bike',
          title: 'Bike block race pace',
          description: 'Đường thẳng và gió biển giúp kiểm tra cadence, nhịp và power rất rõ.',
          image: CAMP_IMAGES.groupRide,
        },
        {
          label: 'Run',
          title: 'Run loop gọn',
          description: 'Coach dễ quan sát và chỉnh ngay khi athlete còn trong cảm giác buổi tập.',
          image: CAMP_IMAGES.raceDay,
        },
      ],
    },
    immersiveMedia: {
      eyebrow: 'Không khí điểm đến',
      title: 'Cảnh đẹp, đạp xe, ăn uống đều cần được thấy thật rõ.',
      description: 'Phần showcase lớn để Bàu Trắng đúng nghĩa là một trang destination.',
      video: {
        src: 'https://videos.pexels.com/video-files/3195650/3195650-hd_1920_1080_25fps.mp4',
        poster: CAMP_IMAGES.coastalRoad,
        label: 'Bàu Trắng',
        title: 'Nhìn một lần là muốn đi',
      },
      moments: [
        { image: CAMP_IMAGES.coastalRoad, label: 'Đạp xe', title: 'Road mở và gió biển' },
        { image: CAMP_IMAGES.dinner, label: 'Ăn uống', title: 'BBQ cuối nắng' },
        { image: CAMP_IMAGES.resort, label: 'Lưu trú', title: 'Ở gần route, rất gọn' },
      ],
    },
    showcaseGallery: {
      eyebrow: 'Showcase',
      title: 'Những khung hình nên được đặt ở trung tâm.',
      description: 'Ảnh đi trước, text lùi lại.',
      panorama: {
        image: CAMP_IMAGES.groupRide,
        label: 'Bàu Trắng',
        title: 'Gió, cát, mặt biển',
      },
      items: [
        { image: CAMP_IMAGES.openWater, label: 'Biển sớm', aspect: 'portrait' },
        { image: CAMP_IMAGES.coastalRoad, label: 'Road mở', aspect: 'wide' },
        { image: CAMP_IMAGES.raceDay, label: 'Race mood', aspect: 'square' },
        { image: CAMP_IMAGES.resort, label: 'Stay gần route', aspect: 'portrait' },
      ],
    },
    routeStay: {
      eyebrow: 'Flow chuyến đi',
      title: 'Đi thế nào, ở ra sao, nắm rất nhanh.',
      description: 'Route, stay và local rhythm được đổi thành flow trực quan hơn thay vì đoạn text dài.',
    },
    travelFlow: {
      eyebrow: 'Logistics và route',
      title: 'Một weekend flow đủ gọn để quyết định nhanh.',
      description: 'Timeline rõ ràng giúp người xem nắm chuyến đi chỉ trong vài nhịp cuộn.',
      timeline: [
        {
          day: 'Ngày 1',
          time: '06:00',
          title: 'Rời TP.HCM',
          description: 'Đi sớm để tới nơi vẫn còn năng lượng cho một buổi làm quen đẹp và nhẹ.',
        },
        {
          day: 'Ngày 1',
          time: '15:00',
          title: 'Check route và transition',
          description: 'Ra route thật, nhớ điểm cần lưu ý rồi khóa plan trước buổi rehearsal.',
        },
        {
          day: 'Ngày 2',
          time: '06:00',
          title: 'Swim, bike, run rehearsal',
          description: 'Buổi chính để thử pacing, dinh dưỡng và cảm giác race day trong một flow gọn.',
        },
      ],
      planner: [
        { label: 'Mùa đẹp', value: 'Tháng 2-4', note: 'Biển sáng, gió đẹp và hợp cho race rehearsal.' },
        { label: 'Thời lượng', value: '2 ngày 1 đêm', note: 'Đủ sâu cho cuối tuần mà không cần nghỉ quá dài.' },
        { label: 'Di chuyển', value: '4,5 giờ từ TP.HCM', note: 'Đi xe riêng là phương án gọn nhất cho người và xe đạp.' },
      ],
    },
    campOffering: {
      eyebrow: 'Camp đang mở',
      title: 'Camp nổi bật tại Bàu Trắng.',
      description: 'Giữ card thoáng, ảnh đẹp và date đủ rõ để người xem ra quyết định.',
      featuredCard: {
        date: '7-8 tháng 3, 2026',
        title: 'Cuối tuần thi thử Bàu Trắng',
        subtitle: 'Thi thử, workshop và một cuối tuần rất rõ race mood trước mùa giải.',
        highlights: ['Open water', 'Transition rehearsal', 'Race simulation', 'BBQ cộng đồng'],
      },
    },
    fullBleedImage: CAMP_IMAGES.groupRide,
    moodStrip: [],
    storyGrid: { hero: { image: CAMP_IMAGES.groupRide }, secondary: [] },
    chapters: [],
    imageBreak: CAMP_IMAGES.raceDay,
    dayFlow: [],
    essentials: [],
    signatureGallery: { hero: { image: CAMP_IMAGES.groupRide }, items: [] },
    featuredCamp: {
      eyebrow: 'Camp nổi bật tại Bàu Trắng',
      title: 'Một cuối tuần rehearsal ngắn nhưng rất rõ race mood.',
      description: 'Hợp nếu bạn muốn test form và chạm lại race day feeling.',
      tags: ['2 ngày 1 đêm', 'Open water', 'Race rehearsal'],
    },
    finalCta: {
      eyebrow: 'Khi đã thấy đúng mood',
      title: 'Nếu muốn một chuyến đi ngắn nhưng vẫn rất đáng, Bàu Trắng rất hợp.',
      description: 'Xem camp phù hợp rồi lên đường.',
    },
  },
  'phu-quoc': {
    slug: 'phu-quoc',
    directory: {
      id: 'phu-quoc',
      name: 'Phú Quốc',
      tagline: 'Island training stay',
      description: 'Một điểm đến cho block tập đẹp: ride ven đảo, bơi biển ấm, stay sáng và khoảng nghỉ đủ sang.',
      bestFor: 'Đạp xe đường dài, bơi biển, recovery trip',
      season: 'Tháng 11 đến tháng 4',
      airport: 'Bay thẳng đến Phú Quốc (PQC)',
      image: CAMP_IMAGES.phuQuoc,
      terrain: ['Ven biển dài', 'Rolling hills nhẹ', 'Resort biển'],
      disciplines: ['Đạp xe', 'Bơi biển', 'Chạy bộ'],
      localRhythm: ['Sunrise ride', 'Bữa tối nhìn biển', 'Khoảng nghỉ rất thật'],
      seoTitle: 'Phú Quốc | Điểm đến training stay cùng Gopeaks',
      seoDescription: 'Khám phá Phú Quốc như một destination showcase: biển đẹp, block đạp xe, ăn uống, recovery và camp island training stay.',
    },
    hero: {
      image: CAMP_IMAGES.phuQuoc,
      eyebrow: 'Island training stay',
      title: 'Phú Quốc cho block tập đẹp và đáng ở lâu.',
      description: 'Ride ven đảo, biển ấm, tối xuống chậm.',
      facts: [
        { label: 'Nhịp điểm đến', value: 'Island training stay' },
        { label: 'Mùa đẹp', value: 'Tháng 11-4' },
        { label: 'Thời lượng', value: '4-6 ngày' },
        { label: 'Phù hợp', value: 'Ride + swim + recover' },
      ],
    },
    overviewSpotlight: {
      eyebrow: 'Điểm nhấn',
      title: 'Cảm giác ở Phú Quốc.',
      description: 'Nghiêm túc đủ để tập sâu, đẹp đủ để cả chuyến đi vẫn là một kỳ nghỉ đáng nhớ.',
      image: CAMP_IMAGES.phuQuoc,
      imageLabel: 'Island training stay',
      imageTitle: 'Đảo sáng, nhịp dịu',
      imageDescription: 'Phú Quốc hấp dẫn vì bạn không phải chọn giữa tập luyện và tận hưởng, cả hai cùng xuất hiện rất tự nhiên.',
      facts: [
        { label: 'Vibe', value: 'Đạp biển, chạy bình minh và recovery đúng nghĩa ở đảo.' },
        { label: 'Mùa phù hợp', value: 'Tháng 11-4' },
        { label: 'Di chuyển', value: 'Bay thẳng đến PQC' },
      ],
      tags: ['Đường ven đảo', 'Biển ấm', 'Stay sáng và thoáng'],
    },
    sampleSchedule: {
      eyebrow: 'Một ngày ở đây',
      title: 'Nhìn nhanh một ngày ở Phú Quốc.',
      description: 'Một nhịp camp mềm nhưng không hề loãng mục tiêu.',
      items: [
        {
          label: 'Sáng sớm',
          title: 'Sunrise run',
          description: 'Mở ngày bằng ánh sáng sớm và một session vừa đủ để cơ thể vào guồng.',
          image: CAMP_IMAGES.sunriseRun,
        },
        {
          label: 'Buổi trưa',
          title: 'Ride ven đảo',
          description: 'Route mở giúp buổi ride dài bớt khô và giữ mood nhóm rất tốt.',
          image: CAMP_IMAGES.groupRide,
        },
        {
          label: 'Buổi tối',
          title: 'Dinner nhìn biển',
          description: 'Bữa tối và khoảng nghỉ sau đó là một phần giá trị thật của chuyến đi.',
          image: CAMP_IMAGES.dinner,
        },
      ],
    },
    trainingExperience: {
      eyebrow: 'Tập luyện ở đây',
      title: 'Bơi, đạp, chạy được đặt trong một nhịp rất đẹp.',
      description: 'Ảnh nhiều hơn, câu chữ ngắn hơn và trải nghiệm được đọc bằng mắt trước.',
      items: [
        {
          label: 'Swim',
          title: 'Biển ấm, vào dễ',
          description: 'Phù hợp tăng volume mà vẫn giữ tinh thần nhóm thoải mái.',
          image: CAMP_IMAGES.openWater,
        },
        {
          label: 'Bike',
          title: 'Ride dài, đầu vẫn sáng',
          description: 'Cung ven đảo đẹp đến mức buổi dài không còn nặng như thường thấy.',
          image: CAMP_IMAGES.groupRide,
        },
        {
          label: 'Run',
          title: 'Run nhẹ giữ nhịp',
          description: 'Chủ yếu để khóa cảm giác chân mà không phá recovery của cả block.',
          image: CAMP_IMAGES.sunriseRun,
        },
      ],
    },
    immersiveMedia: {
      eyebrow: 'Không khí điểm đến',
      title: 'Phú Quốc cần nhiều hình ảnh hơn là lời giải thích.',
      description: 'Cho người xem thấy biển, nắng, ride, bữa tối và cảm giác nghỉ thật sự.',
      video: {
        src: 'https://videos.pexels.com/video-files/5789979/5789979-hd_1920_1080_30fps.mp4',
        poster: CAMP_IMAGES.phuQuoc,
        label: 'Phú Quốc',
        title: 'Biển sáng và nắng dịu',
      },
      moments: [
        { image: CAMP_IMAGES.groupRide, label: 'Đạp xe', title: 'Ride ven đảo' },
        { image: CAMP_IMAGES.breakfast, label: 'Ăn uống', title: 'Bàn sáng rất đẹp' },
        { image: CAMP_IMAGES.villa, label: 'Lưu trú', title: 'Stay kiểu nghỉ dưỡng' },
      ],
    },
    showcaseGallery: {
      eyebrow: 'Showcase',
      title: 'Phần khiến Phú Quốc giống một kỳ nghỉ đẹp.',
      description: 'Full-width hơn, ít chữ hơn, nhiều khoảng thở hơn.',
      panorama: {
        image: CAMP_IMAGES.villa,
        label: 'Phú Quốc',
        title: 'Stay đẹp, biển sáng',
      },
      items: [
        { image: CAMP_IMAGES.phuQuoc, label: 'Đảo mở', aspect: 'wide' },
        { image: CAMP_IMAGES.openWater, label: 'Biển ấm', aspect: 'portrait' },
        { image: CAMP_IMAGES.breakfast, label: 'Bàn sáng', aspect: 'square' },
        { image: CAMP_IMAGES.dinner, label: 'Tối xuống', aspect: 'portrait' },
      ],
    },
    routeStay: {
      eyebrow: 'Flow chuyến đi',
      title: 'Lịch đi đảo cần rõ và nhẹ đầu.',
      description: 'Điểm mạnh của Phú Quốc là logistics không phá mood của cả chuyến.',
    },
    travelFlow: {
      eyebrow: 'Logistics và route',
      title: 'Một block 4-5 ngày nhìn phát là hiểu.',
      description: 'Timeline ngắn giúp hành trình trở nên dễ nắm thay vì phải đọc mô tả dài.',
      timeline: [
        {
          day: 'Ngày 1',
          time: 'Chiều',
          title: 'Bay ra đảo, bike setup',
          description: 'Check-in, nhận xe và spin nhẹ để cơ thể chuyển nhịp mềm hơn.',
        },
        {
          day: 'Ngày 2',
          time: 'Sáng',
          title: 'Long coastal ride',
          description: 'Buổi đạp chính với route mở, support theo nhóm và view rất đã mắt.',
        },
        {
          day: 'Ngày 3-4',
          time: 'Chiều',
          title: 'Recovery và stay đẹp',
          description: 'Khoảng nghỉ được giữ đúng chỗ để chất lượng camp đi lên rõ rệt.',
        },
      ],
      planner: [
        { label: 'Mùa đẹp', value: 'Tháng 11-4', note: 'Ít mưa hơn và cung ven đảo dễ chịu hơn.' },
        { label: 'Thời lượng', value: '4-6 ngày', note: 'Hợp nếu muốn vừa tập vừa thật sự nghỉ.' },
        { label: 'Di chuyển', value: 'Bay thẳng PQC', note: 'Nhanh và sạch năng lượng hơn việc trung chuyển.' },
      ],
    },
    campOffering: {
      eyebrow: 'Camp đang mở',
      title: 'Camp nổi bật tại Phú Quốc.',
      description: 'Card camp được thở hơn và ưu tiên visual showcase.',
      featuredCard: {
        date: '21-25 tháng 5, 2026',
        title: 'Training camp ven biển Phú Quốc',
        subtitle: 'Đạp biển, bơi sớm và nhịp nghỉ dưỡng đủ sang cho một block tập tròn trải nghiệm.',
        highlights: ['Sunrise ride', 'Open water', 'Recovery spa', 'Seafood dinner'],
      },
    },
    fullBleedImage: CAMP_IMAGES.sunriseRun,
    moodStrip: [],
    storyGrid: { hero: { image: CAMP_IMAGES.phuQuoc }, secondary: [] },
    chapters: [],
    imageBreak: CAMP_IMAGES.dinner,
    dayFlow: [],
    essentials: [],
    signatureGallery: { hero: { image: CAMP_IMAGES.phuQuoc }, items: [] },
    featuredCamp: {
      eyebrow: 'Camp nổi bật tại Phú Quốc',
      title: 'Một block ven đảo cho nhịp tập, ăn, ở và hồi phục rất tròn.',
      description: 'Hợp cho athlete muốn tập đủ mà vẫn có cảm giác đang đi chơi.',
      tags: ['4-6 ngày', 'Ride dài', 'Island recover'],
    },
    finalCta: {
      eyebrow: 'Nếu cần vừa tập vừa tận hưởng',
      title: 'Nếu muốn đi tập mà vẫn thấy như đang ở một kỳ nghỉ đẹp, Phú Quốc rất hợp.',
      description: 'Xem camp phù hợp tại đảo.',
    },
  },
  'da-nang': {
    slug: 'da-nang',
    directory: {
      id: 'da-nang',
      name: 'Đà Nẵng',
      tagline: 'Basecamp race week',
      description: 'Một basecamp race week sáng đầu: gần race, route preview gọn, coffee stop đẹp và logistics nhẹ hơn hẳn.',
      bestFor: 'Race week, pacing, logistics, confidence build',
      season: 'Tháng 4 đến tháng 8',
      airport: 'Bay thẳng đến Đà Nẵng (DAD)',
      image: CAMP_IMAGES.raceDay,
      terrain: ['Đường biển rộng', 'Run course dễ theo dõi', 'Nhiều lựa chọn stay'],
      disciplines: ['Triathlon', 'Đạp xe', 'Chạy bộ'],
      localRhythm: ['Coffee stop sáng', 'Preview route sớm', 'Đầu nhẹ hơn trước race'],
      seoTitle: 'Đà Nẵng | Điểm đến race week cùng Gopeaks',
      seoDescription: 'Khám phá Đà Nẵng như một destination page giàu hình ảnh: race week basecamp, route preview, lưu trú gần race và trải nghiệm thành phố biển.',
    },
    hero: {
      image: CAMP_IMAGES.raceDay,
      eyebrow: 'Basecamp race week',
      title: 'Đà Nẵng cho race week gọn và sáng đầu.',
      description: 'Preview route, coffee stop, ở gần race.',
      facts: [
        { label: 'Nhịp điểm đến', value: 'Focused race week' },
        { label: 'Mùa đẹp', value: 'Tháng 4-8' },
        { label: 'Thời lượng', value: '3-4 ngày' },
        { label: 'Phù hợp', value: 'Prep + stay + race' },
      ],
    },
    overviewSpotlight: {
      eyebrow: 'Điểm nhấn',
      title: 'Cảm giác ở Đà Nẵng.',
      description: 'Một basecamp khiến race week gọn hơn, rõ hơn và bớt sốc logistics.',
      image: CAMP_IMAGES.raceDay,
      imageLabel: 'Basecamp race week',
      imageTitle: 'Race week rất gọn',
      imageDescription: 'Cái đẹp ở Đà Nẵng không chỉ là ảnh, mà còn là cảm giác mọi thứ vào guồng sớm và đầu óc nhẹ hơn.',
      facts: [
        { label: 'Vibe', value: 'Không khí giải đấu, route thật và tinh thần rất rõ.' },
        { label: 'Mùa phù hợp', value: 'Tháng 4-8' },
        { label: 'Di chuyển', value: 'Bay thẳng đến DAD' },
      ],
      tags: ['Đường biển rộng', 'Run course dễ đọc', 'Stay gần race'],
    },
    sampleSchedule: {
      eyebrow: 'Một ngày ở đây',
      title: 'Nhìn nhanh một ngày ở Đà Nẵng.',
      description: 'Race week được trình bày bằng những khoảnh khắc dễ nắm hơn.',
      items: [
        {
          label: 'Sáng sớm',
          title: 'Shake-out ngắn',
          description: 'Kích hoạt cơ thể vừa đủ để vào race week mà không mất freshness.',
          image: CAMP_IMAGES.groupRide,
        },
        {
          label: 'Buổi trưa',
          title: 'Expo và route preview',
          description: 'Những quyết định quan trọng được chốt sớm để đầu óc nhẹ hơn.',
          image: CAMP_IMAGES.raceDay,
        },
        {
          label: 'Buổi tối',
          title: 'Briefing cuối ngày',
          description: 'Khóa timing, meal plan và checklist để tối ưu race day.',
          image: CAMP_IMAGES.breakfast,
        },
      ],
    },
    trainingExperience: {
      eyebrow: 'Tập luyện ở đây',
      title: 'Mọi session ở đây đều phục vụ race week.',
      description: 'Bớt technical noise, rõ mục đích hơn và vẫn giữ visual hấp dẫn.',
      items: [
        {
          label: 'Swim',
          title: 'Bơi để vào guồng',
          description: 'Chủ yếu để khóa cảm giác nước mở và giữ sự tự tin trước race.',
          image: CAMP_IMAGES.raceDay,
        },
        {
          label: 'Bike',
          title: 'Bike preview có chủ đích',
          description: 'Nhìn mặt đường, gió và pacing thay vì chất thêm tải vào người.',
          image: CAMP_IMAGES.groupRide,
        },
        {
          label: 'Run',
          title: 'Run preview gọn',
          description: 'Coach và athlete có thể chốt nhịp chạy rất nhanh và rất rõ.',
          image: CAMP_IMAGES.recovery,
        },
      ],
    },
    immersiveMedia: {
      eyebrow: 'Không khí điểm đến',
      title: 'Đà Nẵng nên được thấy như một basecamp race week rất đẹp.',
      description: 'Không chỉ là logistics, mà còn là biển, coffee stop và nhịp chuẩn bị rất gọn.',
      video: {
        src: 'https://videos.pexels.com/video-files/3196371/3196371-hd_1920_1080_25fps.mp4',
        poster: CAMP_IMAGES.raceDay,
        label: 'Đà Nẵng',
        title: 'Basecamp có chất riêng',
      },
      moments: [
        { image: CAMP_IMAGES.groupRide, label: 'Đạp xe', title: 'Preview route sớm' },
        { image: CAMP_IMAGES.breakfast, label: 'Ăn uống', title: 'Coffee stop đúng nhịp' },
        { image: CAMP_IMAGES.recovery, label: 'Lưu trú', title: 'Ở gần race, đầu nhẹ hơn' },
      ],
    },
    showcaseGallery: {
      eyebrow: 'Showcase',
      title: 'Một Đà Nẵng rất hợp để bước vào race week.',
      description: 'Vẫn đẹp, nhưng đẹp theo kiểu rất đúng việc.',
      panorama: {
        image: CAMP_IMAGES.breakfast,
        label: 'Đà Nẵng',
        title: 'Coffee, course, sea breeze',
      },
      items: [
        { image: CAMP_IMAGES.raceDay, label: 'Race mood', aspect: 'wide' },
        { image: CAMP_IMAGES.groupRide, label: 'Preview ride', aspect: 'portrait' },
        { image: CAMP_IMAGES.recovery, label: 'Stay gần race', aspect: 'square' },
        { image: CAMP_IMAGES.dinner, label: 'Night before', aspect: 'portrait' },
      ],
    },
    routeStay: {
      eyebrow: 'Flow chuyến đi',
      title: 'Race week cần nhìn phát là nắm được.',
      description: 'Route, stay và meal timing được chuyển thành timeline để dễ đọc hơn.',
    },
    travelFlow: {
      eyebrow: 'Logistics và route',
      title: 'Flow race week rõ hơn thì đầu óc nhẹ hơn.',
      description: 'Một timeline ngắn để thấy phần chuẩn bị trước race được tổ chức ra sao.',
      timeline: [
        {
          day: 'Ngày 1',
          time: '15:30',
          title: 'Expo và nhận bib',
          description: 'Làm sớm để buổi tối chỉ còn briefing và nghỉ.',
        },
        {
          day: 'Ngày 2',
          time: '06:30',
          title: 'Shake-out và course preview',
          description: 'Nhìn route thật và khóa pacing thay vì chỉ đoán trong đầu.',
        },
        {
          day: 'Ngày 3',
          time: 'Tối',
          title: 'Meal timing và checklist',
          description: 'Giảm noise trước race day bằng một flow rất gọn.',
        },
      ],
      planner: [
        { label: 'Mùa đẹp', value: 'Tháng 4-8', note: 'Bám đúng mùa race và thời tiết ven biển thuận hơn.' },
        { label: 'Thời lượng', value: '3-4 ngày', note: 'Đủ cho một basecamp race week đúng nghĩa.' },
        { label: 'Di chuyển', value: 'Bay thẳng DAD', note: 'Ra vào nhanh và ít phát sinh logistics.' },
      ],
    },
    campOffering: {
      eyebrow: 'Camp đang mở',
      title: 'Camp nổi bật tại Đà Nẵng.',
      description: 'Visual và date là tâm điểm, copy chỉ giữ phần thật cần thiết.',
      featuredCard: {
        date: '14-17 tháng 8, 2026',
        title: 'Basecamp race week Đà Nẵng',
        subtitle: 'Ở gần race, lịch gọn và logistics rất sạch cho athlete bước vào ngày thi với đầu óc nhẹ hơn.',
        highlights: ['Race week', 'Route preview', 'Meal planning', 'Focused stay'],
      },
    },
    fullBleedImage: CAMP_IMAGES.breakfast,
    moodStrip: [],
    storyGrid: { hero: { image: CAMP_IMAGES.raceDay }, secondary: [] },
    chapters: [],
    imageBreak: CAMP_IMAGES.dinner,
    dayFlow: [],
    essentials: [],
    signatureGallery: { hero: { image: CAMP_IMAGES.raceDay }, items: [] },
    featuredCamp: {
      eyebrow: 'Camp nổi bật tại Đà Nẵng',
      title: 'Một basecamp race week để bước vào ngày thi với nhịp rất gọn.',
      description: 'Hợp nếu bạn muốn giảm stress và khóa plan sớm.',
      tags: ['3-4 ngày', 'Race week', 'Focused stay'],
    },
    finalCta: {
      eyebrow: 'Nếu cần một basecamp race week',
      title: 'Nếu muốn race week bớt nặng đầu nhưng vẫn đẹp và sáng, Đà Nẵng rất rõ ràng.',
      description: 'Xem camp race week phù hợp.',
    },
  },
};

export const DESTINATION_DIRECTORY = Object.values(DESTINATION_DETAIL_CONTENT).map((item) => item.directory);
