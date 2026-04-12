'use client';

import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from '../../lib/nextNavigation';
import { Activity, ArrowRight, BookOpen, Building2, Calendar, Check, ChevronDown, ChevronLeft, Clock3, MapPin, ShieldCheck, Users, X as XIcon } from 'lucide-react';

import { CampNavigation } from '../../components/CampNavigation';
import { CampFooter } from '../../components/CampFooter';
import { ChatBubble } from '../../components/ChatBubble';
import {
  BRAND,
  DataPill,
  PageContainer,
  PageHero,
  PrimaryLinkButton,
  PrimaryButton,
  Reveal,
  SectionHeading,
  SecondaryLinkButton,
  VisualReveal,
} from '../../components/camp/CampSiteUI';
import { CAMP_COACHES, CAMP_FAQ, CAMP_IMAGES, getCampById, type UpcomingCamp } from '../../data/campData';
import { usePageSEO } from '../../hooks/usePageSEO';
import { useRankMathSEO } from '../../hooks/useRankMathSEO';
import { RegistrationModal } from '../../components/camp/RegistrationModal';
import { fetchWPCampBySlug, mapWPCampToUpcomingCamp } from '../../lib/wordpress';

type ItineraryBlock = 'PRACTICE' | 'TRANSITION' | 'ANALYSIS' | 'RACE' | 'SOCIAL' | 'LOGISTICS';

type TimelineEntry = {
  time: string;
  title: string;
  block?: ItineraryBlock;
  description: string;
  details?: string[];
};

type TimelineDay = {
  id: string;
  label: string;
  subtitle: string;
  periods: Array<{
    label: string;
    entries: TimelineEntry[];
  }>;
};

type CampClosingMedia = {
  video: string;
  poster: string;
  eyebrow: string;
  title: string;
  description: string;
};

const CAMP_CLOSING_MEDIA: Record<string, CampClosingMedia> = {
  'bau-trang': {
    video: CAMP_IMAGES.heroVideo,
    poster: CAMP_IMAGES.coastalRoad,
    eyebrow: 'Race rehearsal weekend',
    title: 'Giữ chỗ cho cuối tuần race rehearsal trước khi nhóm kín.',
    description: 'Một lịch ngắn, route thật và race simulation đủ sâu để bạn quay về với đầu óc rõ hơn.',
  },
  'phu-quoc-coastal-camp': {
    video: 'https://videos.pexels.com/video-files/5789979/5789979-hd_1920_1080_30fps.mp4',
    poster: CAMP_IMAGES.phuQuoc,
    eyebrow: 'Phú Quốc coastal camp',
    title: 'Đặt chỗ cho block tập ven biển đẹp nhất trong mùa này.',
    description: 'Ride sáng, bơi sớm và nhịp hồi phục đủ sang để chuyến đi vừa có chất lượng tập vừa đáng nhớ.',
  },
  'da-nang-race-week': {
    video: 'https://videos.pexels.com/video-files/3196371/3196371-hd_1920_1080_25fps.mp4',
    poster: CAMP_IMAGES.raceDay,
    eyebrow: 'Basecamp race week',
    title: 'Chốt basecamp sớm để race week của bạn thật gọn và ít stress.',
    description: 'Ở gần race, logistics rõ và đúng lượng support để bạn giữ đầu óc nhẹ trước ngày thi đấu.',
  },
};

const BAU_TRANG_REAL_TIMELINE: TimelineDay[] = [
  {
    id: 'day-1',
    label: 'Day 1',
    subtitle: 'Di chuyển, làm quen môi trường và chuẩn bị race simulation',
    periods: [
      {
        label: 'Morning',
        entries: [
          {
            time: '05:30',
            title: 'Xe đón VĐV & xe đạp tại Phú Mỹ Hưng (Quận 7, TP.HCM)',
            block: 'LOGISTICS',
            description: 'Bắt đầu chuyến đi sớm để cả nhóm đến đúng giờ và giữ năng lượng cho block tập chính.',
          },
          {
            time: '09:00',
            title: 'Đến Stop and Go Làng Chài Resort, Bàu Trắng',
            block: 'LOGISTICS',
            description: 'Nhận phòng hoặc gửi đồ nếu phòng chưa sẵn sàng để vào buổi tập bơi đúng kế hoạch.',
          },
          {
            time: '09:30–11:00',
            title: 'Practice bơi biển số 1',
            block: 'PRACTICE',
            description: 'Làm quen nước mở, chỉnh kỹ thuật và thiết lập cảm giác an toàn trước race simulation.',
            details: [
              'Mục tiêu: làm quen môi trường nước mở, thực hành sighting, drafting',
              'Kỹ năng: xuất phát, lên bờ',
              'HLV hướng dẫn trực tiếp + SUP hỗ trợ an toàn',
            ],
          },
          {
            time: '12:00',
            title: 'Nhận phòng chính thức, tắm rửa, nghỉ ngơi',
            block: 'LOGISTICS',
            description: 'Ổn định thể trạng sau buổi bơi trước khi vào block chiều.',
          },
        ],
      },
      {
        label: 'Midday',
        entries: [
          {
            time: '12:30–15:00',
            title: 'Ăn trưa và nghỉ trưa',
            block: 'LOGISTICS',
            description: 'Nghỉ chủ động để phục hồi và chuẩn bị đầy đủ cho session transition.',
          },
        ],
      },
      {
        label: 'Afternoon',
        entries: [
          {
            time: '15:00',
            title: 'Transition & check route',
            block: 'TRANSITION',
            description: 'Rà lại flow thi đấu thực tế tại điểm race để giảm lỗi trong ngày mô phỏng.',
            details: [
              'Đạp xe đến vị trí T1',
              'Tập transition T1 và T2 tại điểm race',
              'Đạp xe về',
            ],
          },
          {
            time: '17:00',
            title: 'Phân tích & dữ liệu',
            block: 'ANALYSIS',
            description: 'Đồng bộ chiến thuật bằng dữ liệu route trước khi vào race simulation.',
            details: [
              'Phân tích route FeSTival / Ironman Đà Nẵng',
              'Workshop cùng coaches',
            ],
          },
        ],
      },
      {
        label: 'Evening',
        entries: [
          {
            time: '19:00',
            title: 'Ăn tối BBQ',
            block: 'SOCIAL',
            description: 'Nạp năng lượng đúng cách và kết nối nhóm trước ngày thi thử.',
            details: [
              'Nạp năng lượng chuẩn bị race day',
              'Giao lưu athlete & gia đình',
            ],
          },
          {
            time: '21:00',
            title: 'Nghỉ ngơi, chuẩn bị trang phục & dinh dưỡng cho ngày thi',
            block: 'LOGISTICS',
            description: 'Chốt checklist cá nhân để sáng hôm sau vào guồng ngay.',
          },
        ],
      },
    ],
  },
  {
    id: 'day-2',
    label: 'Day 2',
    subtitle: 'Race simulation: setup, swim, bike, run và trở về',
    periods: [
      {
        label: 'Morning',
        entries: [
          {
            time: '05:40',
            title: 'Khởi động, setup T1/T2, giao túi đồ đúng khu vực BTC',
            block: 'TRANSITION',
            description: 'Chốt setup thi đấu trước giờ xuất phát để giảm decision fatigue.',
          },
          {
            time: '06:00',
            title: 'Swim 1km hoặc 2km (1–2 vòng)',
            block: 'RACE',
            description: 'Bắt đầu race simulation với cự ly phù hợp nền tảng hiện tại.',
          },
          {
            time: '07:15',
            title: 'T1 chuyển tiếp tại Stop & Go',
            block: 'TRANSITION',
            description: 'Thực hành nhịp vào bờ - đổi môn trong bối cảnh thi thật.',
          },
          {
            time: '07:30',
            title: 'Bike xuất phát đạp',
            block: 'RACE',
            description: 'Giữ pacing theo cự ly bạn chọn và kiểm soát effort theo từng vòng.',
            details: [
              '56.5km (~41km): T1 → vòng 1 QD1 → QD2 → QD1; vòng 2 QD1 → QD2 → rẽ phải vào T2 (U&Me)',
              '70.3 (~88km): T1 → QD1 → 4 vòng (QD1–QD2); vòng 5 từ QD1 đi 3.5km → rẽ trái vào T2 (U&Me)',
            ],
          },
          {
            time: '09:30',
            title: 'T2 chuyển tiếp tại U&Me',
            block: 'TRANSITION',
            description: 'Ổn định nhịp trước phần chạy để tránh hụt năng lượng đầu run.',
          },
          {
            time: '09:45',
            title: 'Run xuất phát chạy',
            block: 'RACE',
            description: 'Hoàn thành loop chạy mô phỏng race với pacing đã thiết lập.',
            details: [
              '1 loop 4km: T2 → rẽ trái 1km (quay đầu) → T2 → tiếp 1km (quay đầu) → T2',
            ],
          },
        ],
      },
      {
        label: 'Midday',
        entries: [
          {
            time: '13:00',
            title: 'Xe đón VĐV & xe đạp về lại Resort',
            block: 'LOGISTICS',
            description: 'Kết thúc race simulation, thu hồi trang bị và trở về điểm nghỉ.',
          },
        ],
      },
      {
        label: 'Afternoon',
        entries: [
          {
            time: '15:00',
            title: 'Trở về Sài Gòn',
            block: 'LOGISTICS',
            description: 'Khép lại camp với dữ liệu và trải nghiệm đủ rõ để bước vào mùa race tự tin hơn.',
          },
        ],
      },
    ],
  },
] as const;

/** 5 ngày 4 đêm — khung giờ bám sát itinerary & logistics trong campData (Phú Quốc). */
const PHU_QUOC_COASTAL_TIMELINE: TimelineDay[] = [
  {
    id: 'pq-day-1',
    label: 'Day 1',
    subtitle: 'Đón sân bay, bike setup, spin nhẹ và welcome dinner',
    periods: [
      {
        label: 'Morning',
        entries: [
          {
            time: '09:00–13:00',
            title: 'Đón sân bay Phú Quốc & chuyển về khách sạn',
            block: 'LOGISTICS',
            description: 'Khung giờ linh hoạt theo chuyến bay; team hỗ trợ xe đạp và đồ đạc về điểm lưu trú.',
          },
        ],
      },
      {
        label: 'Afternoon',
        entries: [
          {
            time: '14:30',
            title: 'Bike setup & kiểm tra an toàn cơ bản',
            block: 'TRANSITION',
            description: 'Lắp ráp, chỉnh fit nhanh và rà checklist trước các buổi tập chính.',
          },
          {
            time: '16:00',
            title: 'Spin nhẹ / khởi động đạp ngắn',
            block: 'PRACTICE',
            description: 'Làm quen cung đường xung quanh khu nghỉ, kiểm tra cảm giác xe sau di chuyển.',
          },
        ],
      },
      {
        label: 'Evening',
        entries: [
          {
            time: '19:00',
            title: 'Welcome dinner cùng cả nhóm',
            block: 'SOCIAL',
            description: 'Giới thiệu lịch camp, gặp coaches và đồng bộ kỳ vọng cho các ngày tiếp theo (mốc 19:00 như thông tin đón camp).',
          },
        ],
      },
    ],
  },
  {
    id: 'pq-day-2',
    label: 'Day 2',
    subtitle: 'Long coastal ride, mobility và coffee briefing',
    periods: [
      {
        label: 'Morning',
        entries: [
          {
            time: '05:30',
            title: 'Khởi động & briefing nhanh trước ride',
            block: 'LOGISTICS',
            description: 'Nước, gel và kế hoạch nhóm trên route ven biển.',
          },
          {
            time: '06:00',
            title: 'Long coastal ride',
            block: 'PRACTICE',
            description: 'Block đạp chính trong tuần: pace ổn định, xe support theo sát theo chương trình.',
            details: ['Dữ liệu power/HR để review sau buổi', 'Trạm tiếp nước theo route'],
          },
        ],
      },
      {
        label: 'Midday',
        entries: [
          {
            time: '11:30',
            title: 'Ăn trưa & nghỉ ngắn',
            block: 'LOGISTICS',
            description: 'Phục hồi trước session chiều.',
          },
        ],
      },
      {
        label: 'Afternoon',
        entries: [
          {
            time: '15:00',
            title: 'Mobility session',
            block: 'PRACTICE',
            description: 'Thả khớp, hông và vai sau ride dài để sẵn sàng cho ngày bơi/brick.',
          },
          {
            time: '17:00',
            title: 'Coffee briefing',
            block: 'ANALYSIS',
            description: 'Rút kinh nghiệm nhanh từ ride: pacing, nutrition và điểm cần chỉnh.',
          },
        ],
      },
    ],
  },
  {
    id: 'pq-day-3',
    label: 'Day 3',
    subtitle: 'Open water, brick run ngắn và dữ liệu pacing',
    periods: [
      {
        label: 'Morning',
        entries: [
          {
            time: '05:45',
            title: 'Open water drills',
            block: 'PRACTICE',
            description: 'Sighting, vào/ra bờ và nhịp bơi phù hợp biển Phú Quốc; kayak/phao hỗ trợ an toàn.',
            details: ['Kỹ năng open water theo workshop camp', 'Team hỗ trợ trên mặt nước'],
          },
          {
            time: '07:15',
            title: 'Brick run ngắn',
            block: 'PRACTICE',
            description: 'Chuyển tiếp từ bơi sang chạy, giữ effort vừa đủ để học cảm giác chân.',
          },
        ],
      },
      {
        label: 'Midday',
        entries: [
          {
            time: '08:30',
            title: 'Ăn sáng & nghỉ',
            block: 'LOGISTICS',
            description: 'Nạp đủ carb/protein sau block sáng.',
          },
        ],
      },
      {
        label: 'Afternoon',
        entries: [
          {
            time: '16:00',
            title: 'Dữ liệu & pacing',
            block: 'ANALYSIS',
            description: 'Đọc lại file buổi sáng, đặt câu hỏi với coaches về race plan cá nhân.',
          },
        ],
      },
    ],
  },
  {
    id: 'pq-day-4',
    label: 'Day 4',
    subtitle: 'Recovery có chủ đích: easy swim, spa và community dinner',
    periods: [
      {
        label: 'Morning',
        entries: [
          {
            time: '06:30',
            title: 'Easy swim (pool hoặc open water nhẹ)',
            block: 'PRACTICE',
            description: 'Giữ nhịp nhưng giảm tải — ưu tiên cảm giác nước và thư giãn.',
          },
        ],
      },
      {
        label: 'Midday',
        entries: [
          {
            time: '12:00',
            title: 'Spa / free time',
            block: 'LOGISTICS',
            description: 'Khoảng trống để hồi phục hoặc khám phá đảo theo nhu cầu cá nhân.',
          },
        ],
      },
      {
        label: 'Evening',
        entries: [
          {
            time: '18:30',
            title: 'Sunset community dinner',
            block: 'SOCIAL',
            description: 'Bữa tối gắn kết nhóm trước ngày chia tay — vẫn giữ tone race-cation.',
          },
        ],
      },
    ],
  },
  {
    id: 'pq-day-5',
    label: 'Day 5',
    subtitle: 'Shake-out, brunch và tiễn sân bay',
    periods: [
      {
        label: 'Morning',
        entries: [
          {
            time: '06:00',
            title: 'Shake-out nhẹ (chạy hoặc đạp ngắn)',
            block: 'PRACTICE',
            description: 'Kích hoạt nhẹ trước khi về — không thêm tải.',
          },
          {
            time: '08:30',
            title: 'Brunch chung',
            block: 'SOCIAL',
            description: 'Khép lại camp, chia sẻ feedback ngắn với coaches.',
          },
        ],
      },
      {
        label: 'Midday',
        entries: [
          {
            time: '10:00–14:00',
            title: 'Tiễn sân bay theo khung giờ chuyến',
            block: 'LOGISTICS',
            description: 'Sắp xếp đưa đón linh hoạt; bạn xác nhận giờ bay với team trước một ngày.',
          },
        ],
      },
    ],
  },
];

/** 4 ngày 3 đêm — basecamp race week Đà Nẵng (expo, route preview, race prep). */
const DA_NANG_RACE_WEEK_TIMELINE: TimelineDay[] = [
  {
    id: 'dn-day-1',
    label: 'Day 1',
    subtitle: 'Check-in, expo & nhận packet — briefing race week 18:00',
    periods: [
      {
        label: 'Afternoon',
        entries: [
          {
            time: '14:00',
            title: 'Nhận phòng khách sạn gần khu race',
            block: 'LOGISTICS',
            description: 'Ổn định đồ đạc, giảm di chuyển trong các ngày sau.',
          },
          {
            time: '15:30–17:30',
            title: 'Expo & nhận packet / bib',
            block: 'LOGISTICS',
            description: 'Làm thủ tục theo hướng dẫn BTC giải; team camp hỗ trợ nếu cần.',
          },
        ],
      },
      {
        label: 'Evening',
        entries: [
          {
            time: '18:00',
            title: 'Briefing tổng quan race week',
            block: 'ANALYSIS',
            description: 'Khung thời gian, điểm gặp, meal planning và những việc nên tránh trước race day (briefing 18:00 tại khách sạn).',
          },
        ],
      },
    ],
  },
  {
    id: 'dn-day-2',
    label: 'Day 2',
    subtitle: 'Shake-out ride, run course preview và briefing tối',
    periods: [
      {
        label: 'Morning',
        entries: [
          {
            time: '06:30',
            title: 'Shake-out ride trên cung đường race',
            block: 'PRACTICE',
            description: 'Làm quen địa hình thật, giữ effort thấp — không race trong buổi này.',
            details: ['Xe hỗ trợ theo chương trình camp', 'Checkpoint & tiếp nước'],
          },
        ],
      },
      {
        label: 'Afternoon',
        entries: [
          {
            time: '16:00',
            title: 'Run course preview nhẹ',
            block: 'PRACTICE',
            description: 'Đi bộ/chạy rất nhẹ để nhớ turn và mặt đường; bảo tồn chân.',
          },
        ],
      },
      {
        label: 'Evening',
        entries: [
          {
            time: '19:30',
            title: 'Briefing tối — chiến thuật & checklist',
            block: 'ANALYSIS',
            description: 'Đồng bộ pacing, dinh dưỡng và tâm lý trước ngày nghỉ có chủ đích.',
          },
        ],
      },
    ],
  },
  {
    id: 'dn-day-3',
    label: 'Day 3',
    subtitle: 'Recovery, setup đồ race và early dinner',
    periods: [
      {
        label: 'Morning',
        entries: [
          {
            time: '08:00',
            title: 'Recovery & ngủ bù',
            block: 'LOGISTICS',
            description: 'Ưu tiên nghỉ; tùy chọn đi bộ nhẹ hoặc bơi rất nhẹ nếu cần.',
          },
        ],
      },
      {
        label: 'Afternoon',
        entries: [
          {
            time: '14:00',
            title: 'Setup đồ race & transition bags',
            block: 'TRANSITION',
            description: 'Chuẩn bị túi T1/T2, đồ dự phòng và checklist cùng coach.',
            details: ['Review checklist race day đã chuẩn bị sẵn trong camp'],
          },
        ],
      },
      {
        label: 'Evening',
        entries: [
          {
            time: '17:30',
            title: 'Early dinner — carb load có kiểm soát',
            block: 'SOCIAL',
            description: 'Ăn sớm để tiêu hóa ổn trước giờ ngủ; tránh thử đồ lạ.',
          },
        ],
      },
    ],
  },
  {
    id: 'dn-day-4',
    label: 'Day 4',
    subtitle: 'Race morning support, after-race recovery và checkout',
    periods: [
      {
        label: 'Morning',
        entries: [
          {
            time: 'Theo BTC',
            title: 'Di chuyển ra điểm thi & race morning support',
            block: 'LOGISTICS',
            description: 'Giờ cụ thể theo lịch giải FeSTival / Ironman Đà Nẵng; team camp hỗ trợ điểm hẹn.',
            details: ['Đưa đón đến khu vực thi theo lịch đã thông báo'],
          },
        ],
      },
      {
        label: 'Midday',
        entries: [
          {
            time: 'Sau race',
            title: 'After-race recovery & ăn nhẹ',
            block: 'LOGISTICS',
            description: 'Nạp lại, stretch nhẹ và debrief ngắn với nhóm khi phù hợp.',
          },
        ],
      },
      {
        label: 'Afternoon',
        entries: [
          {
            time: '12:00',
            title: 'Checkout khách sạn',
            block: 'LOGISTICS',
            description: 'Kết thúc basecamp; hỗ trợ gửi đồ/ bike theo kế hoạch cá nhân.',
          },
        ],
      },
    ],
  },
];

function getDetailedCampTimeline(campId: string): TimelineDay[] | null {
  switch (campId) {
    case 'bau-trang-race-simulation':
      return BAU_TRANG_REAL_TIMELINE;
    case 'phu-quoc-coastal-camp':
      return PHU_QUOC_COASTAL_TIMELINE;
    case 'da-nang-race-week':
      return DA_NANG_RACE_WEEK_TIMELINE;
    default:
      return null;
  }
}

function blockTone(block?: ItineraryBlock) {
  switch (block) {
    case 'PRACTICE':
      return 'border-[#6ee7ff]/40 bg-[#e6f9ff] text-[#0e7490]';
    case 'TRANSITION':
      return 'border-[#c7d2fe] bg-[#eef2ff] text-[#2C4ACE]';
    case 'ANALYSIS':
      return 'border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8]';
    case 'RACE':
      return 'border-[#fecaca] bg-[#fff1f2] text-[#be123c]';
    case 'SOCIAL':
      return 'border-[#fed7aa] bg-[#fff7ed] text-[#c2410c]';
    default:
      return 'border-slate-200 bg-slate-100 text-slate-600';
  }
}

export default function CampDetail() {
  const { id } = useParams();
  const [camp, setCamp] = useState<UpcomingCamp | null>(id ? getCampById(id) : null);
  const [loading, setLoading] = useState(!camp);
  const [activeDay, setActiveDay] = useState('');
  const [selectedPricing, setSelectedPricing] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

  useEffect(() => {
    if (!camp && id) {
      async function loadCamp() {
        try {
          // Optimize: only fetch the specific record instead of the full list
          const matched = await fetchWPCampBySlug(id);
          if (matched) {
            const mapped = mapWPCampToUpcomingCamp(matched) as UpcomingCamp;
            setCamp(mapped);
          }
        } catch (err) {
          console.error('Error loading camp from WordPress:', err);
        } finally {
          setLoading(false);
        }
      }
      loadCamp();
    }
  }, [id, camp]);

  useEffect(() => {
    if (camp?.programDays?.[0]?.id && !activeDay) {
      setActiveDay(camp.programDays[0].id);
    }
  }, [camp, activeDay]);

  usePageSEO(
    camp?.seoTitle ?? 'Camp không tồn tại | Gopeaks',
    camp?.seoDescription ?? 'Khám phá các training camp và race-cation của Gopeaks.',
  );

  useRankMathSEO(camp?.link || null);

  const campCoaches = useMemo(() => {
    if (!camp) {
      return [];
    }

    return CAMP_COACHES.filter((coach) => camp.coaches.includes(coach.name));
  }, [camp]);

  const closingMedia = camp ? CAMP_CLOSING_MEDIA[camp.id] ?? {
    video: CAMP_IMAGES.heroVideo,
    poster: camp.image,
    eyebrow: `${camp.destinationName} training camp`,
    title: `Giữ chỗ cho ${camp.destinationName} trước khi lịch đẹp kín chỗ.`,
    description: camp.routeBrief,
  } : null;

  const currentDay = camp?.programDays?.find((day) => day.id === activeDay) ?? camp?.programDays?.[0];
  const sectionLinks = [
    { label: 'Tổng quan', href: '#tong-quan' },
    { label: 'Lịch trình', href: '#lich-trinh' },
    { label: 'Chi phí', href: '#chi-phi' },
    { label: 'Bao gồm', href: '#bao-gom' },
    ...(campCoaches.length ? [{ label: 'Coach', href: '#coach-dong-hanh' }] : []),
    { label: 'FAQ', href: '#faq' },
  ];

  const handleRegisterClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsRegisterModalOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen overflow-x-hidden bg-[#f4f7ff] text-slate-950">
        <CampNavigation />
        <PageHero
          eyebrow="Đang tải dữ liệu..."
          title={
            <>
              <div className="h-12 w-[60%] rounded-lg bg-white/20 animate-pulse mt-2" />
              <div className="h-6 w-[80%] rounded bg-white/20 animate-pulse mt-6" />
            </>
          }
          description=""
          image=""
          chips={['Loading', '...', '']}
          metrics={[
            { label: 'Giá từ', value: '...' },
            { label: 'Số chỗ còn', value: '...' },
            { label: 'Lưu trú', value: '...' },
            { label: 'Môn chính', value: '...' },
          ]}
          compact
        />
        <div className="flex justify-center pt-20 pb-40">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#2C4ACE] border-t-transparent opacity-50" />
        </div>
      </div>
    );
  }

  if (!camp) {
    return (
      <div className="min-h-screen bg-[#f4f7ff] text-slate-950">
        <CampNavigation />
        <div className="px-6 pt-32 text-center">
          <h1 className="text-3xl font-semibold">Không tìm thấy camp</h1>
          <p className="mt-4 text-slate-500">Liên kết có thể đã thay đổi hoặc camp này hiện không còn mở đăng ký.</p>
          <div className="mt-8 flex justify-center">
            <PrimaryLinkButton to="/camps">Quay lại danh sách camp</PrimaryLinkButton>
          </div>
        </div>
        <div className="mt-20">
          <CampFooter />
        </div>
      </div>
    );
  }

  const detailedCampTimeline = getDetailedCampTimeline(camp.id) || (camp.programDays?.[0]?.periods?.length ? camp.programDays : null);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f7ff] text-slate-950">
      <CampNavigation />

      <PageHero
        eyebrow={camp.destinationName}
        title={
          <>
            {camp.title}
          </>
        }
        description={`${camp.subtitle}. ${camp.routeBrief}`}
        image={camp.image}
        chips={[camp.date, camp.duration, camp.level]}
        metrics={[
          { label: 'Giá từ', value: camp.priceFrom },
          { label: 'Số chỗ còn', value: `${camp.seatsLeft}/${camp.seatsTotal}` },
          { label: 'Lưu trú', value: camp.stay },
          { label: 'Môn chính', value: camp.disciplines.slice(0, 2).join(' • ') },
        ]}
        primaryAction={{ label: 'Đăng ký camp', onClick: handleRegisterClick }}
        secondaryAction={{ label: 'Xem camps khác', to: '/camps' }}
        compact
      />

      <div className="bg-[#f4f7ff] pt-4 pb-2">
        <PageContainer>
          <Link to="/camps" className="inline-flex items-center gap-1.5 text-[13px] text-slate-500 transition-colors hover:text-[#2C4ACE]">
            <ChevronLeft className="h-4 w-4" />
            Tất cả camps
          </Link>
        </PageContainer>
      </div>

      <section className="sticky top-[72px] z-30 border-y border-slate-200 bg-white/88 py-3 backdrop-blur-xl">
        <PageContainer>
          <div className="flex gap-3 overflow-x-auto pb-1">
            {sectionLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-full border border-slate-200 bg-[#f8fbff] px-4 py-2 text-sm font-semibold text-slate-600 transition-all duration-300 hover:border-[#cdd8ff] hover:bg-white hover:text-[#2C4ACE]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </PageContainer>
      </section>

      <section id="tong-quan" className="scroll-mt-32 bg-[#f4f7ff] py-14 text-slate-950">
        <PageContainer>
          <SectionHeading
            eyebrow="Tổng quan camp"
            title="Thông tin cần biết trước khi chốt."
            description="Tóm tắt ngắn để bạn quyết định nhanh hơn."
          />

          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <VisualReveal>
              <div className="rounded-[24px] border border-[#d8e3f8] bg-[linear-gradient(180deg,#fbfdff_0%,#f4f8ff_100%)] p-6 text-center shadow-[0_10px_28px_rgba(44,74,206,0.05)]">
                <div className="flex flex-wrap gap-2">
                  <DataPill>{camp.destinationName}</DataPill>
                  {camp.highlights.map((item) => (
                    <span key={item} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600">
                      {item}
                    </span>
                  ))}
                </div>
                <h2 className="mt-6 text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                  {camp.title}
                </h2>
                <p className="mt-5 max-w-2xl text-[15px] leading-7 text-slate-600">{camp.overview}</p>
                <p className="mt-4 max-w-2xl text-[15px] leading-7 text-slate-500">{camp.routeBrief}</p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <PrimaryButton onClick={handleRegisterClick}>Giữ chỗ ngay</PrimaryButton>
                  <SecondaryLinkButton to="/travel">
                    Xem lưu trú & di chuyển
                  </SecondaryLinkButton>
                </div>
              </div>
            </VisualReveal>

            <VisualReveal delay={70} className="lg:sticky lg:top-28">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">Camp này hợp nếu bạn cần</p>
                <div className="mt-4 divide-y divide-slate-200">
                  {[
                    { icon: MapPin, label: 'Điểm đến', value: camp.destinationName },
                    { icon: Calendar, label: 'Thời gian', value: camp.date },
                    { icon: Clock3, label: 'Thời lượng', value: camp.duration },
                    { icon: Users, label: 'Quy mô', value: `${camp.seatsTotal} người / camp` },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-4 py-4">
                      <item.icon className="h-4 w-4 shrink-0 text-[#04EDF7]" />
                      <div className="flex-1">
                        <div className="text-[11px] uppercase tracking-[0.2em] text-slate-400">{item.label}</div>
                        <div className="mt-0.5 text-sm text-slate-700">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-slate-200 pt-6">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Dành cho ai</div>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {camp.level}. Phù hợp với athlete muốn tối ưu trải nghiệm tập luyện và giảm rối ở phần logistics.
                  </p>
                </div>
              </div>
            </VisualReveal>
          </div>
        </PageContainer>
      </section>

      <section id="lich-trinh" className="scroll-mt-32 bg-[#f2f5fa] py-16 text-slate-950">
        <PageContainer>
          <SectionHeading
            eyebrow="Lịch trình chi tiết"
            title="Timeline tập luyện theo thời gian thực."
            description="Lịch trình được cấu trúc theo khung giờ để bạn hình dung rõ trải nghiệm từng block."
          />

          {detailedCampTimeline ? (
            <div className="space-y-12">
              {detailedCampTimeline.map((day, dayIndex) => (
                <VisualReveal key={day.id} delay={dayIndex * 70}>
                  <div className="rounded-[24px] border border-white/40 bg-white/70 p-6 shadow-[0_8px_24px_rgba(15,23,42,0.05)] backdrop-blur-xl md:p-8">
                    <div className="mb-6 border-b border-slate-200 pb-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2C4ACE]">{day.label}</p>
                      <h3 className="mt-2 text-[30px] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                        {day.subtitle}
                      </h3>
                    </div>

                    <div className="space-y-8">
                      {day.periods.map((period) => (
                        <div key={period.label}>
                          <div className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">{period.label}</div>
                          <div className="space-y-4">
                            {period.entries.map((entry) => (
                              <div key={`${entry.time}-${entry.title}`} className="grid gap-3 rounded-[16px] border border-slate-200 bg-white p-4 md:grid-cols-[150px_1fr] md:gap-4">
                                <div className="md:border-r md:border-slate-100 md:pr-4">
                                  <span className="inline-flex rounded-full border border-[#c7d2fe] bg-[#eef2ff] px-3 py-1.5 text-sm font-semibold text-[#2C4ACE]">
                                    {entry.time}
                                  </span>
                                </div>
                                <div>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <h4 className="text-[15px] leading-7 text-slate-950" style={{ fontWeight: 700 }}>
                                      {entry.title}
                                    </h4>
                                    {entry.block ? (
                                      <span className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${blockTone(entry.block)}`}>
                                        {entry.block}
                                      </span>
                                    ) : null}
                                  </div>
                                  <p className="mt-1 text-sm leading-7 text-slate-600">{entry.description}</p>
                                  {entry.details?.length ? (
                                    <ul className="mt-2 space-y-1.5">
                                      {entry.details.map((detail) => (
                                        <li key={detail} className="flex items-start gap-2 text-sm leading-7 text-slate-600">
                                          <Check className="mt-1 h-4 w-4 shrink-0 text-[#2C4ACE]" />
                                          {detail}
                                        </li>
                                      ))}
                                    </ul>
                                  ) : null}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </VisualReveal>
              ))}
            </div>
          ) : camp.programDays?.length ? (
            <div>
              <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 pb-6">
                {camp.programDays.map((day) => (
                  <button
                    key={day.id}
                    type="button"
                    onClick={() => setActiveDay(day.id)}
                    className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${currentDay?.id === day.id ? 'text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    style={currentDay?.id === day.id ? { background: 'linear-gradient(135deg, #2C4ACE, #162E97)' } : {}}
                  >
                    {day.label}
                  </button>
                ))}
              </div>

              {currentDay ? (
                <div className="mt-8 grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">Tổng quan ngày</p>
                    <h3 className="mt-3 text-3xl tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                      {currentDay.label}
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">{currentDay.date}</p>
                    <p className="mt-5 text-sm leading-7 text-slate-600">{currentDay.summary}</p>

                    <div className="mt-6 border-t border-slate-200 pt-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">Lưu ý</p>
                      <p className="mt-3 text-sm leading-7 text-slate-600">
                        Flow được tối ưu để athlete di chuyển ít hơn, đọc route dễ hơn và giữ năng lượng cho đúng thời điểm quan trọng.
                      </p>
                    </div>
                  </div>

                  <div className="divide-y divide-slate-200">
                    {currentDay.items.map((item, index) => (
                      <VisualReveal key={`${item.time}-${item.title}`} delay={index * 40}>
                        <div className="flex flex-col gap-3 py-5 md:flex-row md:items-start">
                          <div className="min-w-[120px]">
                            <span className="inline-flex rounded-full bg-[#eef2ff] px-4 py-2 text-sm font-semibold text-[#2C4ACE]">
                              {item.time}
                            </span>
                          </div>
                          <div className="flex-1">
                            <h4 className="text-base leading-7 text-slate-950" style={{ fontWeight: 700 }}>
                              {item.title}
                            </h4>
                            {item.details?.length ? (
                              <ul className="mt-3 space-y-2">
                                {item.details.map((detail) => (
                                  <li key={detail} className="flex items-start gap-2 text-sm leading-7 text-slate-600">
                                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#2C4ACE]" />
                                    {detail}
                                  </li>
                                ))}
                              </ul>
                            ) : null}
                          </div>
                        </div>
                      </VisualReveal>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
              {camp.itinerary.map((day) => (
                <div key={day.day} className="border-t border-slate-200 pt-6">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">Ngày {day.day}</div>
                  <h3 className="mt-3 text-2xl tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                    {day.title}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {day.activities.map((activity) => (
                      <li key={activity} className="flex items-start gap-2 text-sm leading-7 text-slate-600">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#2C4ACE]" />
                        {activity}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </PageContainer>
      </section>

      <section id="chi-phi" className="scroll-mt-32 bg-[#eef4ff] py-16 text-slate-950">
        <PageContainer>
          <SectionHeading
            eyebrow="Chi phí & gói đăng ký"
            title="Chi phí."
            description="Gói chính được đặt rõ để bạn chọn nhanh hơn."
          />

          <div className="grid gap-5 lg:grid-cols-3">
            {camp.pricingOptions.length > 0 ? camp.pricingOptions.map((option, index) => {
              const active = selectedPricing === index;

              return (
                <VisualReveal key={option.name} delay={index * 70}>
                  <button
                    onClick={(e) => {
                      setSelectedPricing(index);
                      handleRegisterClick(e);
                    }}
                    className={`group flex h-full w-full flex-col rounded-[30px] border p-6 text-left backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${active
                        ? 'border-[#5d78ff]/40 bg-white/80 text-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_24px_64px_rgba(44,74,206,0.16)] ring-1 ring-[#5d78ff]/20'
                        : 'border-white/40 bg-white/60 text-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_16px_rgba(15,23,42,0.03)] hover:border-white/60 hover:bg-white/80 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_16px_48px_rgba(15,23,42,0.08)]'
                      }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="[&>p:last-of-type]:hidden">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                          {option.name}
                        </p>
                        <h3 className="mt-3 text-[32px] leading-[0.98] tracking-tight" style={{ fontWeight: 700 }}>
                          {option.title}
                        </h3>
                      </div>
                      {option.featured ? (
                        <span
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ${active
                              ? 'border-[#2C4ACE]/24 bg-[#eef2ff] text-[#162E97]'
                              : 'border-slate-200 bg-white/88 text-slate-500'
                            }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#2C4ACE]" />
                          Phổ biến
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-8 text-[34px] leading-none tracking-tight" style={{ color: BRAND, fontWeight: 700 }}>
                      {option.price}
                    </div>
                    <p className="mt-3 text-sm leading-7 text-slate-500">{option.note}</p>
                    <p className="mt-4 text-sm leading-7 text-slate-600">{option.summary}</p>

                    <div className="mt-auto flex items-center justify-center gap-2 rounded-full border border-[#2C4ACE]/20 bg-[#2C4ACE]/[0.06] px-5 py-3 text-sm font-semibold backdrop-blur-sm transition-all duration-300 group-hover:border-[#2C4ACE]/40 group-hover:bg-[#2C4ACE]/10 mt-8" style={{ color: BRAND }}>
                      Đăng ký camp
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </div>
                  </button>
                </VisualReveal>
              );
            }) : <div className="col-span-full py-10 text-center text-slate-400">Đang cập nhật chi phí...</div>}
          </div>

          {camp.companionOption ? (
            <Reveal className="mt-10">
              <div className="border-t border-slate-200 pt-10">
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">Người thân đi cùng</p>
                    <h3 className="mt-3 text-[clamp(1.8rem,4vw,3rem)] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                      {camp.companionOption.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{camp.companionOption.summary}</p>
                  </div>
                  <div className="min-w-[180px]">
                    <div className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Giá tham khảo</div>
                    <div className="mt-2 text-2xl font-semibold text-slate-950">{camp.companionOption.price}</div>
                    <div className="mt-1 text-sm text-slate-500">{camp.companionOption.note}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ) : null}
        </PageContainer>
      </section>

      <section id="bao-gom" className="scroll-mt-32 bg-white py-16 text-slate-950">
        <PageContainer>
          <SectionHeading
            eyebrow="Dịch vụ bao gồm"
            title="Những gì đã có trong camp."
            description="Rõ ràng để bạn không phải đoán."
          />

          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2C4ACE] text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-3xl leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                Những phần đã nằm sẵn trong trải nghiệm
              </h3>
              <ul className="mt-6 divide-y divide-slate-200">
                {camp.included.length > 0 ? camp.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-3 text-sm leading-7 text-slate-600">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#2C4ACE]" />
                    {item}
                  </li>
                )) : <li className="py-3 text-sm text-slate-400 italic">Đang cập nhật...</li>}
              </ul>
            </div>

            <div className="grid gap-10">
              <div className="rounded-[24px] border border-[#cfe9da] bg-[linear-gradient(180deg,#f8fffb_0%,#f1fbf6_100%)] p-6 shadow-[0_10px_28px_rgba(42,112,78,0.05)]">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#bedfcf] bg-white/76 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2f7a57]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#53b181]" />
                  Cần tự chuẩn bị thêm
                </div>
                <h3 className="mt-4 text-2xl leading-[1.04] tracking-tight text-[#235b42]" style={{ fontWeight: 700 }}>
                  Những phần chưa bao gồm
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#4e7b63]">
                  Xem như checklist gọn để báº¡n chuẩn bị chuyến đi chủ động hơn.
                </p>
                <ul className="mt-5 divide-y divide-[#d7eadf]">
                  {camp.notIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-3 py-3 text-sm leading-7 text-[#456a56]">
                      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e7f7ef]">
                        <XIcon className="h-3.5 w-3.5 text-[#4ea173]" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-2xl leading-[1.04] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                  Tại sao flow này hiệu quả hơn?
                </h3>
                <ul className="mt-5 divide-y divide-slate-200">
                  {camp.logistics.map((item) => (
                    <li key={item} className="flex items-start gap-3 py-3 text-sm leading-7 text-slate-600">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#2C4ACE]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* ── Camp experience highlights ── */}
      <section className="bg-white py-16 text-slate-950">
        <PageContainer>
          <SectionHeading
            eyebrow="Trải nghiệm trong camp"
            title="Những gì bạn sẽ có."
            description="Từ buổi tập đến không gian nghỉ ngơi — tất cả được thiết kế để bạn có block tập tốt nhất."
          />
          {(camp.trainingFeatures?.length || camp.workshopTopics?.length || camp.safetyFeatures?.length || camp.stayFeatures?.length) ? (
            <div className="grid gap-6 md:grid-cols-2">
              {camp.trainingFeatures?.length ? (
                <VisualReveal>
                  <div className="group rounded-[28px] border border-white/40 bg-white/60 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_16px_rgba(15,23,42,0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/80 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_16px_48px_rgba(15,23,42,0.08)]">
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eef2ff] text-[#2C4ACE] transition-colors duration-300 group-hover:bg-[#2C4ACE] group-hover:text-white">
                      <Activity className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl tracking-tight text-slate-950" style={{ fontWeight: 700 }}>Tập thật - Thi thử</h3>
                    <ul className="mt-5 space-y-3">
                      {camp.trainingFeatures.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm leading-7 text-slate-600">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[#2C4ACE]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </VisualReveal>
              ) : null}

              {camp.workshopTopics?.length ? (
                <VisualReveal delay={70}>
                  <div className="group rounded-[28px] border border-white/40 bg-white/60 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_16px_rgba(15,23,42,0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/80 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_16px_48px_rgba(15,23,42,0.08)]">
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eef2ff] text-[#2C4ACE] transition-colors duration-300 group-hover:bg-[#2C4ACE] group-hover:text-white">
                      <BookOpen className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl tracking-tight text-slate-950" style={{ fontWeight: 700 }}>Workshops - Các chủ đề</h3>
                    <ul className="mt-5 space-y-3">
                      {camp.workshopTopics.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm leading-7 text-slate-600">
                          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2C4ACE] text-[10px] font-bold text-white">{i + 1}</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </VisualReveal>
              ) : null}

              {camp.stayFeatures?.length ? (
                <VisualReveal delay={140}>
                  <div className="group rounded-[28px] border border-white/40 bg-white/60 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_16px_rgba(15,23,42,0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/80 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_16px_48px_rgba(15,23,42,0.08)]">
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eef2ff] text-[#2C4ACE] transition-colors duration-300 group-hover:bg-[#2C4ACE] group-hover:text-white">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                      {camp.destination === 'bau-trang' ? 'Nơi ở - Khu expo FesTRival' : 'Nơi ở'}
                    </h3>
                    <ul className="mt-5 space-y-3">
                      {camp.stayFeatures.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm leading-7 text-slate-600">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[#2C4ACE]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </VisualReveal>
              ) : null}

              {camp.safetyFeatures?.length ? (
                <VisualReveal delay={210}>
                  <div className="group rounded-[28px] border border-white/40 bg-white/60 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_16px_rgba(15,23,42,0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/80 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_16px_48px_rgba(15,23,42,0.08)]">
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eef2ff] text-[#2C4ACE] transition-colors duration-300 group-hover:bg-[#2C4ACE] group-hover:text-white">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl tracking-tight text-slate-950" style={{ fontWeight: 700 }}>Công tác cứu hộ tiếp nước</h3>
                    <ul className="mt-5 space-y-3">
                      {camp.safetyFeatures.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm leading-7 text-slate-600">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[#2C4ACE]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </VisualReveal>
              ) : null}
            </div>
          ) : (
            <div className="py-10 text-center text-slate-400 italic">Đang cập nhật thông tin trải nghiệm...</div>
          )}
        </PageContainer>
      </section>

      {/* ── Getting there ── */}
      <section className="bg-[#f2f5fa] py-16 text-slate-950">
        <PageContainer>
          <SectionHeading
            eyebrow="Đăng ký và đến nơi"
            title="Làm sao để đến đó?"
            description={camp.gettingThere?.address || 'Thông tin về di chuyển và điểm tập trung đang được cập nhật.'}
          />
          {camp.gettingThere ? (
            <>
              <div className="grid gap-6 lg:grid-cols-2">
                {camp.gettingThere.options.map((opt, i) => (
                  <VisualReveal key={opt.label} delay={i * 70}>
                    <div className="group rounded-[24px] border border-white/40 bg-white/60 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_16px_rgba(15,23,42,0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/80 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_16px_48px_rgba(15,23,42,0.08)] md:p-7">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">{opt.label}</p>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{opt.description}</p>
                    </div>
                  </VisualReveal>
                ))}
              </div>
              {camp.gettingThere.firstEvent ? (
                <Reveal className="mt-6">
                  <div className="rounded-[24px] border border-[#5d78ff]/20 bg-[#eef2ff] p-6 md:p-7">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2C4ACE]">Sự kiện đầu tiên</p>
                    <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700">{camp.gettingThere.firstEvent}</p>
                  </div>
                </Reveal>
              ) : null}
            </>
          ) : (
            <div className="py-10 text-center text-slate-400 italic">Chi tiết di chuyển đang được cập nhật...</div>
          )}
        </PageContainer>
      </section>

      {campCoaches.length > 0 ? (
        <section id="coach-dong-hanh" className="scroll-mt-32 bg-[#f4f7ff] py-16 text-slate-950">
          <PageContainer>
            <SectionHeading
              eyebrow="Coaches"
              title="Coach đồng hành trong camp này."
              description="Xem nhanh người phụ trách chính."
            />

            <div className="grid gap-5 md:grid-cols-2">
              {campCoaches.map((coach, index) => (
                <VisualReveal key={coach.id} delay={index * 70}>
                  <Link
                    to={`/coaches/${coach.id}`}
                    className="group grid overflow-hidden rounded-[28px] border border-white/40 bg-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_4px_24px_rgba(15,23,42,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/70 hover:bg-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.82),0_20px_56px_rgba(15,23,42,0.1)] md:grid-cols-[220px_1fr]">
                    <div className="relative min-h-[250px] overflow-hidden bg-slate-950">
                      <img
                        src={coach.image}
                        alt={coach.name}
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-col justify-between p-6 md:p-7">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                          Coach phụ trách
                        </p>
                        <h3 className="mt-3 text-[32px] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                          {coach.name}
                        </h3>
                        <p className="mt-3 max-w-[34ch] text-sm leading-7 text-slate-600">{coach.role}</p>
                        <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-200 pt-5">
                          <span className="rounded-full border border-slate-200 bg-[#f6f8fc] px-3 py-1.5 text-[12px] font-medium text-slate-500">
                            {coach.discipline}
                          </span>
                          <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#2C4ACE] transition-all duration-300 group-hover:gap-3">
                            Xem hồ sơ coach
                            <ArrowRight className="h-4 w-4" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </VisualReveal>
              ))}
            </div>
          </PageContainer>
        </section>
      ) : (
        <section id="coach-dong-hanh" className="scroll-mt-32 bg-[#f4f7ff] py-16 text-slate-950">
          <PageContainer>
            <SectionHeading eyebrow="Coaches" title="Coach đồng hành." />
            <div className="py-10 text-center text-slate-400 italic">Đang cập nhật danh sách coaches...</div>
          </PageContainer>
        </section>
      )}

      <section id="faq" className="scroll-mt-32 bg-[#f2f5fa] py-16 text-slate-950">
        <PageContainer>
          <SectionHeading
            eyebrow="FAQ"
            title="Câu hỏi thường gặp trước khi đăng ký."
            description="Tập trung vào level, logistics và cách giữ chỗ."
          />

          <div className="mx-auto max-w-4xl space-y-2">
            {CAMP_FAQ.slice(0, 6).map((faq, index) => {
              const open = openFaq === index;

              return (
                <Reveal key={faq.q} delay={index * 30}>
                  <div className={`rounded-[16px] border backdrop-blur-xl transition-all duration-300 ${open ? 'border-[#2C4ACE]/20 bg-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_24px_rgba(44,74,206,0.08)]' : 'border-white/40 bg-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_12px_rgba(15,23,42,0.03)] hover:border-white/60 hover:bg-white/70'}`}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-[15px] leading-7 text-slate-950" style={{ fontWeight: 600 }}>
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-300 ${open ? 'rotate-180 text-[#2C4ACE]' : 'text-slate-400'}`}
                      />
                    </button>
                    <div
                      className="grid transition-all duration-300"
                      style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-4">
                          <p className="text-sm leading-7 text-slate-600">{faq.a}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {closingMedia ? (
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div className="absolute inset-0">
            <img
              src={closingMedia.poster}
              alt={camp.title}
              className="h-full w-full object-cover"
            />
            <video
              autoPlay
              loop
              muted
              playsInline
              poster={closingMedia.poster}
              className="absolute inset-0 h-full w-full object-cover"
            >
              <source src={closingMedia.video} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,10,18,0.86)_0%,rgba(7,10,18,0.56)_44%,rgba(7,10,18,0.24)_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,10,18,0.16)_0%,rgba(7,10,18,0.34)_54%,rgba(7,10,18,0.84)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_24%,rgba(4,237,247,0.12),transparent_22%),radial-gradient(circle_at_22%_78%,rgba(44,74,206,0.18),transparent_28%)]" />
          </div>

          <PageContainer className="relative z-10 py-20 md:py-24 lg:py-28">
            <Reveal className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#04EDF7]" />
                {closingMedia.eyebrow}
              </div>

              <h2 className="max-w-[12ch] text-[42px] leading-[0.94] tracking-[-0.05em] text-white md:text-[64px] lg:text-[84px]" style={{ fontWeight: 700 }}>
                {closingMedia.title}
              </h2>

              <p className="mt-5 max-w-[56ch] text-base leading-8 text-white/74 md:text-lg">
                {closingMedia.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-white/76">
                <span className="rounded-full border border-white/14 bg-white/10 px-4 py-2 backdrop-blur-md">
                  {camp.date}
                </span>
                <span className="rounded-full border border-white/14 bg-white/10 px-4 py-2 backdrop-blur-md">
                  Từ {camp.pricingOptions[selectedPricing]?.price ?? camp.priceFrom}
                </span>
                <span className="rounded-full border border-white/14 bg-white/10 px-4 py-2 backdrop-blur-md">
                  Còn {camp.seatsLeft} chỗ
                </span>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <button
                  onClick={handleRegisterClick}
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: 'linear-gradient(135deg, #2C4ACE, #162E97)',
                    boxShadow: '0 18px 40px rgba(44,74,206,0.28)',
                  }}
                >
                  Đăng ký ngay
                  <ArrowRight className="h-4 w-4" />
                </button>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white/90 backdrop-blur-md transition-all duration-300 hover:border-white/30 hover:bg-white/14 hover:text-white"
                >
                  Nhận tư vấn nhanh
                </Link>
              </div>
            </Reveal>
          </PageContainer>
        </section>
      ) : null}

      <CampFooter />
      <ChatBubble />
      <RegistrationModal 
        isOpen={isRegisterModalOpen} 
        onClose={() => setIsRegisterModalOpen(false)} 
      />
    </div>
  );
}
