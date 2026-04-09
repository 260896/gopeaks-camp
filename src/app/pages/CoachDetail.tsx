import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { ChatBubble } from '../components/ChatBubble';
import { Link, useParams } from 'react-router';
import {
  ArrowRight,
  Award,
  Star,
  MapPin,
  Calendar,
  Mail,
  ChevronLeft,
  Play,
  X,
  Check,
  ShieldCheck,
  Users,
  MessageCircle,
  TrendingUp,
} from 'lucide-react';
import { useState } from 'react';

/* ─── BRAND COLORS ───────────────────────────────────────────── */
const PRIMARY_BLUE = '#3b62ff';

/* ─── COACH DETAILED DATA ────────────────────────────────────── */
const coachData = {
  'nicholas-chase': {
    name: 'Nicholas Chase',
    role: 'Head Coach - Pro Triathlete - CEO Real Triathlon Squad',
    location: 'Hà Nội, Việt Nam',
    image: 'https://images.unsplash.com/photo-1552533406-9b4d6ea08df6?w=800&q=80',
    rating: 4.9,
    students: 120,
    experience: '15 năm',
    verified: true,
    successRate: 94,
    disciplines: ['Bơi', 'Đạp', 'Chạy', 'Triathlon'],
    bestFor: 'Ironman / sức bền dài / mục tiêu endurance',
    shortBio:
      'Chuyên gia huấn luyện Ironman hàng đầu với hơn 15 năm kinh nghiệm, đã giúp hơn 120 VĐV hoàn thành mục tiêu từ Olympic Distance đến Ironman.',
    longBio: `Nick bắt đầu huấn luyện sau khi hoàn thành sự nghiệp thi đấu Triathlon chuyên nghiệp với nhiều thành tích đáng tự hào. Ông đã cống hiến hơn 15 năm cho việc phát triển vận động viên từ mọi cấp độ.

Với phương pháp tiếp cận khoa học dựa trên dữ liệu, kết hợp kinh nghiệm thực chiến, Nick đã giúp hàng trăm VĐV không chỉ đạt được mục tiêu thi đấu mà còn duy trì sự cân bằng giữa tập luyện và cuộc sống.

Nick tin rằng huấn luyện không chỉ về thể lực mà còn về tâm lý, dinh dưỡng, và khả năng phục hồi. Ông luôn đồng hành cùng VĐV trong suốt hành trình, từ buổi tập đầu tiên đến vạch đích.`,
    philosophy: [
      'Huấn luyện dựa trên dữ liệu và khoa học thể thao',
      'Cá nhân hóa 100% - không có kế hoạch chung cho tất cả',
      'Phát triển bền vững - tránh chấn thương và kiệt sức',
      'Cân bằng giữa tập luyện, công việc và gia đình',
      'Tâm lý thể thao là nền tảng thành công',
    ],
    achievements: [
      'Multiple podiums over 50+ Ironman Finishes',
      'Boston Marathon Qualifier',
      'USAT Coach of the Year 2019',
      'Coached 30+ Ironman finishers',
      'Published researcher in endurance sports',
    ],
    certifications: [
      {
        name: 'USAT Level 2 Certified Coach',
        issuer: 'USA Triathlon',
        year: 2008,
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80',
      },
      {
        name: 'TrainingPeaks Level 2 Coach',
        issuer: 'TrainingPeaks',
        year: 2010,
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80',
      },
      {
        name: 'Ironman Certified Coach',
        issuer: 'Ironman',
        year: 2012,
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80',
      },
      {
        name: 'Sports Nutrition Specialist',
        issuer: 'ISSN',
        year: 2015,
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80',
      },
    ],
    gallery: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1764067521927-9fc70adc5a31?w=1200&q=80',
        caption: 'Triathlon Training Camp',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1732335048552-170b001bb955?w=1200&q=80',
        caption: 'Cycling Technique Workshop',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1768576544627-c0a7149d0c5b?w=1200&q=80',
        caption: 'Swimming Analysis Session',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1691675996849-78a298efe96a?w=1200&q=80',
        caption: 'Running Form Clinic',
      },
    ],
    videos: [
      {
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumb: 'https://images.unsplash.com/photo-1764067521927-9fc70adc5a31?w=600&q=80',
        title: 'Triathlon Training Philosophy',
        duration: '12:45',
      },
      {
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumb: 'https://images.unsplash.com/photo-1732335048552-170b001bb955?w=600&q=80',
        title: 'Bike Power Training Guide',
        duration: '8:30',
      },
    ],
    testimonials: [
      {
        name: 'Nguyễn Văn A',
        role: 'Ironman 70.3 Finisher',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
        rating: 5,
        text: 'Nick đã hoàn toàn thay đổi cách tôi tiếp cận Triathlon. Từ một người mới bắt đầu, tôi đã hoàn thành Ironman 70.3 trong năm đầu tiên. Phương pháp huấn luyện của anh ấy khoa học, dễ hiểu và luôn điều chỉnh phù hợp với lịch trình bận rộn của tôi.',
      },
      {
        name: 'Trần Thị B',
        role: 'Age Group Podium',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
        rating: 5,
        text: 'Tôi đã làm việc với nhiều HLV khác nhau, nhưng Nick là người tốt nhất. Anh ấy không chỉ xây dựng kế hoạch tập luyện mà còn quan tâm đến tâm lý, dinh dưỡng, và cuộc sống của tôi.',
      },
      {
        name: 'Lê Văn C',
        role: 'Marathon Sub-3h',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
        rating: 5,
        text: 'Nick đã giúp tôi vượt qua rào cản 3 giờ marathon - một mục tiêu tôi theo đuổi nhiều năm. Sự kiên nhẫn, chuyên môn và động viên của anh ấy là chìa khóa thành công của tôi.',
      },
    ],
    packages: [
      {
        name: 'Bronze',
        price: '3.5M',
        period: '/tháng',
        fit: 'Phù hợp cho người mới vào triathlon',
        features: [
          'Kế hoạch huấn luyện cá nhân hóa',
          'Phân tích dữ liệu hàng tuần',
          '2 video call/tháng',
          'Email support không giới hạn',
          'Access to training library',
        ],
      },
      {
        name: 'Silver',
        price: '6.5M',
        period: '/tháng',
        highlighted: true,
        fit: 'Phù hợp cho người đang có race goal rõ ràng',
        features: [
          'Tất cả trong gói Bronze',
          'Kế hoạch dinh dưỡng cá nhân',
          '4 video call/tháng',
          'Phân tích video form',
          'Race strategy planning',
          'Priority support',
        ],
      },
      {
        name: 'Gold',
        price: '12M',
        period: '/tháng',
        fit: 'Phù hợp cho VĐV cần đồng hành sâu',
        features: [
          'Tất cả trong gói Silver',
          'Unlimited video calls',
          'In-person training (2/tháng)',
          'Team coaching support',
          'Recovery & mental coaching',
          'Event accompaniment',
        ],
      },
    ],
  },

  'pham-duc': {
    name: 'Phạm Minh Đức',
    role: 'Swim Coach - Former National Swimmer',
    location: 'Hà Nội, Việt Nam',
    image: 'https://images.unsplash.com/photo-1721096702258-e693f8977a83?w=800&q=80',
    rating: 5.0,
    students: 150,
    experience: '18 năm',
    verified: true,
    successRate: 97,
    disciplines: ['Bơi', 'Technique', 'Triathlon'],
    bestFor: 'Technique / pace bơi / open water confidence',
    shortBio:
      'Cựu VĐV bơi quốc gia và HCV SEA Games, chuyên cải thiện kỹ thuật và tốc độ cho VĐV Triathlon mọi cấp độ.',
    longBio: `Đức bắt đầu sự nghiệp bơi lội từ năm 8 tuổi và trở thành VĐV quốc gia lúc 18 tuổi. Sau khi giành HCV SEA Games, anh chuyển sang huấn luyện để truyền lửa cho thế hệ mới.

Phương pháp của Đức kết hợp Total Immersion, SwimSmooth và phân tích video chuyên sâu để cải thiện kỹ thuật bơi nhanh chóng và bền vững.

Đức là HLV bơi được yêu thích nhất tại GoPeaks với rating 5.0 hoàn hảo sau 150+ học viên.`,
    philosophy: [
      'Kỹ thuật là nền tảng của tốc độ',
      'Video phân tích cho từng học viên',
      'Xây dựng nền tảng aerobic trước tốc độ',
      'Phát triển nhận thức cơ thể trong nước',
      'Từng bước tiến bộ rõ ràng, đo lường được',
    ],
    achievements: [
      'HCV SEA Games 2015',
      'HCB Đông Nam Á 2013',
      'VĐV quốc gia 8 năm liên tiếp',
      'Đào tạo 3 VĐV Triathlon SEA Games',
      'ASCA Level 4 - Chứng chỉ huấn luyện cao nhất',
    ],
    certifications: [
      {
        name: 'ASCA Level 4 Certified',
        issuer: 'American Swimming Coaches Assoc.',
        year: 2012,
        image: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=400&q=80',
      },
      {
        name: 'Total Immersion Certified',
        issuer: 'Total Immersion',
        year: 2014,
        image: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=400&q=80',
      },
      {
        name: 'SwimSmooth Coach',
        issuer: 'SwimSmooth',
        year: 2016,
        image: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=400&q=80',
      },
      {
        name: 'TrainingPeaks Level 1',
        issuer: 'TrainingPeaks',
        year: 2018,
        image: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=400&q=80',
      },
    ],
    gallery: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1650112692339-4bb894780ae0?w=1200&q=80',
        caption: 'Swimming Clinic',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=1200&q=80',
        caption: 'Technique Analysis',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1764067521927-9fc70adc5a31?w=1200&q=80',
        caption: 'Open Water Training',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1667357788291-ecb462359f57?w=1200&q=80',
        caption: 'Pool Session',
      },
    ],
    videos: [
      {
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumb: 'https://images.unsplash.com/photo-1650112692339-4bb894780ae0?w=600&q=80',
        title: 'Swim Technique Masterclass',
        duration: '15:20',
      },
    ],
    testimonials: [
      {
        name: 'Minh Tuấn',
        role: 'Triathlon Beginner',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
        rating: 5,
        text: 'Sau 3 tháng với HLV Đức, thời gian 1500m của tôi cải thiện từ 32 phút xuống còn 24 phút. Phương pháp phân tích video rất hiệu quả!',
      },
      {
        name: 'Lan Anh',
        role: 'Open Water Swimmer',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
        rating: 5,
        text: 'HLV Đức là người đã giúp tôi không còn sợ nước nữa. Cách anh ấy giảng dạy rất kiên nhẫn và rõ ràng.',
      },
      {
        name: 'Hoàng Long',
        role: 'Ironman 70.3',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
        rating: 5,
        text: 'Nhờ HLV Đức, phần bơi trong Ironman 70.3 là phần tôi tự tin nhất. Kỹ thuật sải tay và breathwork được cải thiện vượt bậc.',
      },
    ],
    packages: [
      {
        name: 'Starter',
        price: '2.5M',
        period: '/tháng',
        fit: 'Phù hợp cho người mới học bơi hoặc cần sửa kỹ thuật nền',
        features: [
          '8 buổi bơi/tháng',
          'Phân tích kỹ thuật cơ bản',
          'Video phân tích 1 lần/tháng',
          'Chat support',
        ],
      },
      {
        name: 'Performance',
        price: '5M',
        period: '/tháng',
        highlighted: true,
        fit: 'Phù hợp cho người muốn tăng pace và thi đấu',
        features: [
          '16 buổi bơi/tháng',
          'Video phân tích hàng tuần',
          'Kế hoạch cá nhân hóa',
          'Race preparation',
          '1 video call/tuần',
        ],
      },
      {
        name: 'Elite',
        price: '9M',
        period: '/tháng',
        fit: 'Phù hợp cho người cần đồng hành sát và nâng thành tích mạnh',
        features: [
          'Không giới hạn buổi bơi',
          'Training camp access',
          'Open water sessions',
          'Peloton swim integration',
          'Biometric tracking',
        ],
      },
    ],
  },

  'tran-le': {
    name: 'Trần Thị Lê',
    role: 'Running Coach & Nutrition Expert',
    location: 'Đà Nẵng, Việt Nam',
    image: 'https://images.unsplash.com/photo-1680024433473-3a526907d7a5?w=800&q=80',
    rating: 4.9,
    students: 85,
    experience: '10 năm',
    verified: true,
    successRate: 91,
    disciplines: ['Chạy', 'Dinh dưỡng', 'Marathon'],
    bestFor: 'Marathon / sub-goal / fuel strategy',
    shortBio:
      'Chuyên gia chạy marathon và dinh dưỡng thể thao, giúp VĐV cải thiện thành tích và duy trì sức khỏe lâu dài.',
    longBio: `Lê bắt đầu chạy như một sở thích và sau đó trở thành đam mê. Cô đã hoàn thành hơn 20 marathon quốc tế, với PB 2:58, trước khi quyết định trở thành HLV.

Sự kết hợp độc đáo giữa kiến thức dinh dưỡng thể thao và kỹ thuật chạy giúp cô có thể đưa ra kế hoạch toàn diện, không chỉ về training mà còn về fuel strategy.

Lê tin rằng mỗi VĐV đều có thể chạy nhanh hơn và xa hơn nếu được hướng dẫn đúng cách về kỹ thuật, dinh dưỡng và phục hồi.`,
    philosophy: [
      'Xây dựng aerobic base trước khi chạy nhanh',
      'Dinh dưỡng là chiến lược, không phải tùy hứng',
      'Kỹ thuật chạy quyết định hiệu suất lâu dài',
      'Phục hồi tốt giúp tập luyện hiệu quả hơn',
      'Mục tiêu thực tế, lộ trình rõ ràng, kết quả bền vững',
    ],
    achievements: [
      'Personal Best Marathon: 2h58m',
      '20+ marathon quốc tế hoàn thành',
      'RRCA Certified Running Coach',
      'Certified Sports Nutritionist (ISSN)',
      'Đào tạo 15+ VĐV sub-3h marathon',
    ],
    certifications: [
      {
        name: 'RRCA Level 2 Running Coach',
        issuer: 'Road Runners Club of America',
        year: 2014,
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
      },
      {
        name: 'Sports Nutrition Specialist',
        issuer: 'ISSN',
        year: 2016,
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
      },
      {
        name: 'Marathon Coach Certified',
        issuer: 'USATF',
        year: 2017,
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
      },
      {
        name: 'TrainingPeaks Level 1',
        issuer: 'TrainingPeaks',
        year: 2019,
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
      },
    ],
    gallery: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1526676317768-d9b14f15615a?w=1200&q=80',
        caption: 'Marathon Training',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1730251446354-bc3570752717?w=1200&q=80',
        caption: 'Trail Running Session',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1755548679962-32afb0bbace4?w=1200&q=80',
        caption: 'Speed Workout',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80',
        caption: 'Race Day',
      },
    ],
    videos: [
      {
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumb: 'https://images.unsplash.com/photo-1526676317768-d9b14f15615a?w=600&q=80',
        title: 'Marathon Nutrition Strategy',
        duration: '11:30',
      },
      {
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumb: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
        title: 'Running Form Fundamentals',
        duration: '9:15',
      },
    ],
    testimonials: [
      {
        name: 'Kim Phụng',
        role: 'First Marathon Finisher',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
        rating: 5,
        text: 'HLV Lê đã giúp tôi hoàn thành marathon đầu tiên trong 4h20. Kế hoạch dinh dưỡng và training của cô ấy rất khoa học và phù hợp.',
      },
      {
        name: 'Quang Vinh',
        role: 'Sub-3h Marathon',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
        rating: 5,
        text: 'Sau 2 năm dưới sự dẫn dắt của HLV Lê, tôi đã phá vỡ barrier 3 giờ marathon. Mục tiêu tiếp theo là 2h50!',
      },
      {
        name: 'Hà Linh',
        role: 'Ultra Trail Runner',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
        rating: 5,
        text: 'Cách HLV Lê kết hợp dinh dưỡng và training plan giúp tôi hoàn thành 50K trail run đầu tiên mà không bị kiệt sức.',
      },
    ],
    packages: [
      {
        name: 'Foundation',
        price: '2.5M',
        period: '/tháng',
        fit: 'Phù hợp cho người mới build nền tảng chạy',
        features: [
          'Kế hoạch chạy cá nhân',
          'Hướng dẫn dinh dưỡng cơ bản',
          '2 video call/tháng',
          'Email support',
        ],
      },
      {
        name: 'Marathon Prep',
        price: '5.5M',
        period: '/tháng',
        highlighted: true,
        fit: 'Phù hợp cho người có mục tiêu marathon cụ thể',
        features: [
          'Kế hoạch marathon 16 tuần',
          'Nutrition strategy hoàn chỉnh',
          'Video gait analysis',
          '4 video call/tháng',
          'Race day support',
        ],
      },
      {
        name: 'Performance',
        price: '8.5M',
        period: '/tháng',
        fit: 'Phù hợp cho người theo đuổi sub-goal rõ ràng',
        features: [
          'Huấn luyện sub-3h',
          'Daily check-in',
          'Full nutrition coaching',
          'Recovery protocol',
          'Mental coaching',
          'Event accompaniment',
        ],
      },
    ],
  },

  'kim-oanh': {
    name: 'Lê Kim Oanh',
    role: 'Nutrition & Recovery Specialist',
    location: 'Hà Nội, Việt Nam',
    image: 'https://images.unsplash.com/photo-1649345946706-afbf86eee046?w=800&q=80',
    rating: 4.9,
    students: 110,
    experience: '9 năm',
    verified: true,
    successRate: 96,
    disciplines: ['Dinh dưỡng', 'Phục hồi', 'Wellness'],
    bestFor: 'Recovery / fuel strategy / sustainable wellness',
    shortBio:
      'Chuyên gia dinh dưỡng thể thao với bằng tiến sĩ, tối ưu hóa năng lượng và khôi phục cho VĐV chuyên nghiệp và nghiệp dư.',
    longBio: `Kim Oanh là tiến sĩ dinh dưỡng thể thao hiếm hoi tại Việt Nam, với kinh nghiệm làm việc cùng đội tuyển quốc gia và các VĐV Ironman chuyên nghiệp.

Cô tin rằng dinh dưỡng đúng là vũ khí bí mật của mọi VĐV - không chỉ giúp tập luyện tốt hơn mà còn phục hồi nhanh hơn và giảm chấn thương.

Kim Oanh chuyên về periodization nutrition - điều chỉnh dinh dưỡng theo từng giai đoạn tập luyện để tối đa hóa hiệu quả và sức khỏe lâu dài.`,
    philosophy: [
      'Dinh dưỡng phải được cá nhân hóa hoàn toàn',
      'Periodization nutrition đồng bộ với training',
      'Phục hồi là phần quan trọng nhất của training',
      'Gut health là nền tảng của performance',
      'Bền vững hơn cực đoan - lifestyle, không phải chế độ ăn',
    ],
    achievements: [
      'PhD Sports Nutrition - Đại học Thể thao TPHCM',
      'Chuyên gia dinh dưỡng đội tuyển quốc gia',
      'Tư vấn dinh dưỡng cho 5+ Ironman finishers',
      'Published researcher - 12 bài báo khoa học',
      'NASM Certified Nutrition Coach',
    ],
    certifications: [
      {
        name: 'PhD Sports Nutrition',
        issuer: 'Đại học TDTT TP.HCM',
        year: 2015,
        image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=80',
      },
      {
        name: 'NASM Certified Nutrition Coach',
        issuer: 'NASM',
        year: 2016,
        image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=80',
      },
      {
        name: 'Recovery Specialist',
        issuer: 'Sports Recovery Institute',
        year: 2018,
        image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=80',
      },
      {
        name: 'ISSN Sports Nutritionist',
        issuer: 'International Society of Sports Nutrition',
        year: 2019,
        image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=80',
      },
    ],
    gallery: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&q=80',
        caption: 'Nutrition Planning Session',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1535879335191-618713ec3e3f?w=1200&q=80',
        caption: 'Race Nutrition Strategy',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80',
        caption: 'Recovery Workshop',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1764067521927-9fc70adc5a31?w=1200&q=80',
        caption: 'Group Seminar',
      },
    ],
    videos: [
      {
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumb: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80',
        title: 'Race Day Nutrition Guide',
        duration: '14:00',
      },
    ],
    testimonials: [
      {
        name: 'Bảo Trung',
        role: 'Ironman Finisher',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
        rating: 5,
        text: 'Kế hoạch dinh dưỡng của Kim Oanh đã giúp tôi không bị "bonk" trong Ironman. Đây là lần đầu tiên tôi hoàn thành full mà vẫn còn sức chạy.',
      },
      {
        name: 'Ánh Linh',
        role: 'Ultra Marathon',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
        rating: 5,
        text: 'TS Kim Oanh không chỉ tư vấn về dinh dưỡng mà còn giúp tôi hiểu cơ thể mình thực sự cần gì. Kiến thức của cô ấy vô cùng sâu sắc.',
      },
      {
        name: 'Minh Hoàng',
        role: 'Cycling Athlete',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
        rating: 5,
        text: 'Sau khi áp dụng kế hoạch phục hồi của Kim Oanh, thời gian hồi phục giữa các buổi tập của tôi giảm đi rõ rệt và tôi ít bị đau cơ hơn nhiều.',
      },
    ],
    packages: [
      {
        name: 'Nutrition Basics',
        price: '2M',
        period: '/tháng',
        fit: 'Phù hợp cho người muốn chỉnh nền tảng dinh dưỡng',
        features: [
          'Đánh giá dinh dưỡng cá nhân',
          'Kế hoạch ăn uống cơ bản',
          '2 video call/tháng',
          'Hướng dẫn supplement',
        ],
      },
      {
        name: 'Performance Fuel',
        price: '4.5M',
        period: '/tháng',
        highlighted: true,
        fit: 'Phù hợp cho người muốn tối ưu hiệu suất tập luyện',
        features: [
          'Kế hoạch dinh dưỡng chi tiết',
          'Race day nutrition strategy',
          'Recovery protocol',
          'Weekly check-in',
          'Blood work analysis',
        ],
      },
      {
        name: 'Elite Wellness',
        price: '8M',
        period: '/tháng',
        fit: 'Phù hợp cho người cần chiến lược đồng hành sâu',
        features: [
          'Full periodization nutrition',
          'Gut health optimization',
          'Sleep & recovery coaching',
          'Monthly body composition',
          'Supplement protocol',
          'Team support',
        ],
      },
    ],
  },

  'minh-nguyen': {
    name: 'Nguyễn Văn Minh',
    role: 'Cycling Coach & Performance Analyst',
    location: 'TP.HCM, Việt Nam',
    image: 'https://images.unsplash.com/photo-1719652345881-04da3ffb9167?w=800&q=80',
    rating: 4.8,
    students: 95,
    experience: '12 năm',
    verified: true,
    successRate: 89,
    disciplines: ['Đạp', 'Performance', 'Power Analysis'],
    bestFor: 'FTP / pacing / power-based training',
    shortBio:
      'Chuyên gia phân tích công suất và tối ưu hiệu suất cho xe đạp, từng là VĐV quốc gia và nhà vô địch quốc gia 2019.',
    longBio: `Minh là cựu VĐV xe đạp quốc gia với 12 năm thi đấu đỉnh cao trước khi chuyển sang huấn luyện. Nhà vô địch quốc gia 2019 này mang theo kinh nghiệm thực chiến quý giá vào từng buổi coaching.

Minh chuyên về power-based training, giúp VĐV hiểu và khai thác tối đa số liệu từ power meter và trainer.

Đặc biệt, Minh là chuyên gia về pacing strategy cho các giải đua từ criterium đến gran fondo và triathlon bike leg.`,
    philosophy: [
      'Power data không nói dối - hãy tin vào số liệu',
      'FTP không phải tất cả - W/kg mới là chìa khóa',
      'Consistency hơn intensity',
      'Train smart, không chỉ train hard',
      'Recovery là phần training quan trọng nhất',
    ],
    achievements: [
      'Nhà vô địch đua xe đạp quốc gia 2019',
      'HCB Giải Đông Nam Á 2017',
      'USA Cycling Level 2 Coach',
      'TrainingPeaks Certified Coach',
      'Specialized Power Analysis Expert',
    ],
    certifications: [
      {
        name: 'USA Cycling Level 2',
        issuer: 'USA Cycling',
        year: 2013,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
      },
      {
        name: 'TrainingPeaks Level 2',
        issuer: 'TrainingPeaks',
        year: 2015,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
      },
      {
        name: 'Power Analysis Specialist',
        issuer: 'Training Peaks University',
        year: 2017,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
      },
      {
        name: 'Sport Science Certificate',
        issuer: 'NTIS Australia',
        year: 2020,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
      },
    ],
    gallery: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1600257898287-501569f93993?w=1200&q=80',
        caption: 'Power Testing Session',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
        caption: 'Cycling Training Camp',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1707233821255-f2085ca513c3?w=1200&q=80',
        caption: 'Indoor Cycling Analysis',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1760462569032-bcc625d06beb?w=1200&q=80',
        caption: 'Group Ride',
      },
    ],
    videos: [
      {
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumb: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
        title: 'Power-Based Training Guide',
        duration: '16:45',
      },
      {
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumb: 'https://images.unsplash.com/photo-1707233821255-f2085ca513c3?w=600&q=80',
        title: 'FTP Testing Protocol',
        duration: '10:00',
      },
    ],
    testimonials: [
      {
        name: 'Thanh Bình',
        role: 'Amateur Cyclist',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
        rating: 5,
        text: 'FTP của tôi tăng từ 180W lên 235W trong 6 tháng nhờ HLV Minh. Sự hiểu biết sâu về power data của anh ấy thực sự ấn tượng.',
      },
      {
        name: 'Đức Hùng',
        role: 'Triathlon Bike Leg',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
        rating: 5,
        text: 'HLV Minh giúp tôi tối ưu pacing cho bike leg Ironman 70.3. Kết quả là tôi negative-split bike lần đầu tiên.',
      },
      {
        name: 'Quỳnh Mai',
        role: 'Sportive Cyclist',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
        rating: 5,
        text: 'Từ người mới đạp xe, tôi đã hoàn thành gran fondo 150km trong 8 tháng với kế hoạch của HLV Minh.',
      },
    ],
    packages: [
      {
        name: 'Starter',
        price: '3M',
        period: '/tháng',
        fit: 'Phù hợp cho người mới bắt đầu với power meter',
        features: [
          'Power meter setup',
          'Kế hoạch training cơ bản',
          'FTP test hàng tháng',
          '2 video call/tháng',
        ],
      },
      {
        name: 'Race Ready',
        price: '5.5M',
        period: '/tháng',
        highlighted: true,
        fit: 'Phù hợp cho người có race goal cụ thể',
        features: [
          'Kế hoạch race-specific',
          'Weekly data analysis',
          'Pacing strategy',
          '4 video call/tháng',
          'Performance tracking',
        ],
      },
      {
        name: 'Pro Performance',
        price: '10M',
        period: '/tháng',
        fit: 'Phù hợp cho người tối ưu performance chuyên sâu',
        features: [
          'Full periodization',
          'Daily training review',
          'Race day coaching',
          'Advanced metrics',
          'Altitude & heat adaptation',
        ],
      },
    ],
  },

  'hoang-anh': {
    name: 'Hoàng Anh Tuấn',
    role: 'Endurance & Mental Coach',
    location: 'TP.HCM, Việt Nam',
    image: 'https://images.unsplash.com/photo-1773289337904-c8b3e110b9f1?w=800&q=80',
    rating: 4.8,
    students: 78,
    experience: '14 năm',
    verified: false,
    successRate: 88,
    disciplines: ['Endurance', 'Mental', 'Ultramarathon'],
    bestFor: 'Mindset / ultra / vượt “the wall”',
    shortBio:
      'Chuyên gia huấn luyện sức bền và tâm lý thể thao, giúp VĐV vượt qua giới hạn bản thân và xây dựng mindset chiến thắng.',
    longBio: `Hoàng Anh tin rằng 80% thành công trong endurance sport đến từ đầu, không phải chân. Sau 14 năm huấn luyện và hoàn thành nhiều ultra-marathon, anh đã phát triển phương pháp tiếp cận độc đáo kết hợp thể chất và tâm lý.

Hoàng Anh đặc biệt nổi tiếng với khả năng giúp VĐV vượt qua "the wall" - cả về thể lực lẫn tinh thần - trong các giải đua dài.

Phương pháp "Mind-Body Endurance" của anh đã được hàng chục VĐV áp dụng thành công trong các giải ultra.`,
    philosophy: [
      'Mindset là thứ vũ khí mạnh nhất',
      'Build the base, then the speed',
      'Suffer smart, not just hard',
      'Race day is just another training day',
      'Community makes champions',
    ],
    achievements: [
      'Hoàn thành 15+ ultra-marathon quốc tế',
      'UTMB 100K Finisher 2022',
      'USAT Level 2 Mental Performance Coach',
      'Recovery Specialist Certified',
      'Founder - Vietnam Ultra Runners Community',
    ],
    certifications: [
      {
        name: 'USAT Level 2 Coach',
        issuer: 'USA Triathlon',
        year: 2010,
        image: 'https://images.unsplash.com/photo-1773289337904-c8b3e110b9f1?w=400&q=80',
      },
      {
        name: 'Mental Performance Coach',
        issuer: 'CMPC',
        year: 2014,
        image: 'https://images.unsplash.com/photo-1773289337904-c8b3e110b9f1?w=400&q=80',
      },
      {
        name: 'Recovery Specialist',
        issuer: 'NSCA',
        year: 2016,
        image: 'https://images.unsplash.com/photo-1773289337904-c8b3e110b9f1?w=400&q=80',
      },
      {
        name: 'Ultra Endurance Coach',
        issuer: 'Trail Runners Coalition',
        year: 2019,
        image: 'https://images.unsplash.com/photo-1773289337904-c8b3e110b9f1?w=400&q=80',
      },
    ],
    gallery: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1628689529124-3e0db67e984c?w=1200&q=80',
        caption: 'Ultra Trail Session',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1730251446354-bc3570752717?w=1200&q=80',
        caption: 'Mountain Running',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1526676317768-d9b14f15615a?w=1200&q=80',
        caption: 'Endurance Training',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1755548679962-32afb0bbace4?w=1200&q=80',
        caption: 'Mental Coaching Session',
      },
    ],
    videos: [
      {
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumb: 'https://images.unsplash.com/photo-1628689529124-3e0db67e984c?w=600&q=80',
        title: 'Ultra Endurance Mental Prep',
        duration: '18:20',
      },
    ],
    testimonials: [
      {
        name: 'Tuấn Kiệt',
        role: '100K Ultra Finisher',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
        rating: 5,
        text: 'HLV Hoàng Anh đã dạy tôi cách "talk to myself" đúng cách khi muốn bỏ cuộc ở km 70. Không có anh, tôi đã không về đích.',
      },
      {
        name: 'Phi Yến',
        role: 'First Ultra Runner',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
        rating: 5,
        text: 'Phương pháp tâm lý của HLV Hoàng Anh rất thực tế và dễ áp dụng. Tôi đã biết cách quản lý đau và mệt trong race.',
      },
      {
        name: 'Trọng Nghĩa',
        role: 'Ironman Finisher',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
        rating: 5,
        text: 'Hoàng Anh không chỉ là HLV thể lực mà còn là người thày về tinh thần. Anh ấy giúp tôi yêu việc tập luyện trở lại sau chấn thương.',
      },
    ],
    packages: [
      {
        name: 'Mind Starter',
        price: '2.5M',
        period: '/tháng',
        fit: 'Phù hợp cho người muốn xây nền tảng tâm lý vững',
        features: [
          'Mental assessment',
          'Basic endurance plan',
          'Weekly mental coaching',
          '2 video call/tháng',
        ],
      },
      {
        name: 'Ultra Ready',
        price: '5M',
        period: '/tháng',
        highlighted: true,
        fit: 'Phù hợp cho người chuẩn bị race ultra / long endurance',
        features: [
          'Full ultra training plan',
          'Mental performance toolkit',
          'Race visualization sessions',
          'Weekly coaching',
          'Community access',
        ],
      },
      {
        name: 'Peak Performance',
        price: '9M',
        period: '/tháng',
        fit: 'Phù hợp cho người cần đồng hành tinh thần sâu',
        features: [
          'Elite ultra coaching',
          'Daily mental check-in',
          'Personalized mantras & protocols',
          'Race crew coordination',
          'Post-race debrief',
        ],
      },
    ],
  },
};

function MetricMiniCard({
  icon,
  value,
  label,
  accent,
}: {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  accent?: boolean;
}) {
  return (
    <div
      className="rounded-2xl border border-gray-100 bg-white px-4 py-4 text-center"
      style={{
        boxShadow: accent ? '0 12px 28px rgba(59,98,255,0.10)' : '0 8px 18px rgba(15,23,42,0.04)',
      }}
    >
      <div className="mb-2 flex items-center justify-center gap-1.5">
        {icon}
        <span
          className="text-2xl font-bold tracking-tight"
          style={{ color: accent ? PRIMARY_BLUE : '#111827' }}
        >
          {value}
        </span>
      </div>
      <div className="text-xs font-medium text-gray-500">{label}</div>
    </div>
  );
}

/* ─── HERO SECTION ───────────────────────────────────────────── */
function HeroSection({ coach }: { coach: any }) {
  return (
    <section className="bg-white pb-16 pt-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8">
          <Link
            to="/coaches"
            className="inline-flex items-center gap-2 text-sm text-gray-500 transition-colors duration-200 hover:text-gray-900"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Quay lại danh sách HLV</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.05fr_1fr]">
          {/* Left */}
          <div className="relative">
            <div
              className="relative overflow-hidden rounded-[28px] bg-gray-100"
              style={{
                aspectRatio: '4/5',
                boxShadow: '0 28px 64px rgba(15,23,42,0.10), 0 10px 24px rgba(15,23,42,0.05)',
              }}
            >
              <img src={coach.image} alt={coach.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/18 via-black/0 to-black/0" />
            </div>
          </div>

          {/* Right */}
          <div className="max-w-2xl">
            <div className="mb-4 flex flex-wrap gap-2">
              {coach.disciplines.map((disc: string, idx: number) => (
                <span
                  key={idx}
                  className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium"
                  style={{ color: PRIMARY_BLUE }}
                >
                  {disc}
                </span>
              ))}

              {coach.verified && (
                <span
                  className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold"
                  style={{
                    background: '#eef2ff',
                    color: PRIMARY_BLUE,
                    border: '1px solid rgba(59,98,255,0.20)',
                  }}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified
                </span>
              )}
            </div>

            <div className="mb-4">
              <span
                className="inline-flex items-center rounded-full border border-[#dbe4ff] bg-[#f4f7ff] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em]"
                style={{ color: PRIMARY_BLUE }}
              >
                Best for · {coach.bestFor}
              </span>
            </div>

            <h1 className="mb-3 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
              {coach.name}
            </h1>
            <p className="mb-4 text-lg text-gray-600">{coach.role}</p>

            <div className="mb-5 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1.5 text-sm text-gray-500">
                <MapPin className="h-4 w-4" />
                <span>{coach.location}</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-gray-500">
                <Users className="h-4 w-4" />
                <span>{coach.students} VĐV</span>
              </div>
            </div>

            <div className="mb-6">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-xs font-medium text-gray-500">Tỷ lệ hoàn thành mục tiêu</span>
                <span className="text-sm font-bold" style={{ color: PRIMARY_BLUE }}>
                  {coach.successRate}%
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${coach.successRate}%`, background: PRIMARY_BLUE }}
                />
              </div>
            </div>

            <p className="mb-3 text-base font-medium leading-relaxed text-gray-900">
              Phù hợp cho người muốn tập trung vào <span style={{ color: PRIMARY_BLUE }}>{coach.bestFor}</span>.
            </p>

            <p className="mb-8 text-base leading-relaxed text-gray-700">{coach.shortBio}</p>

            <div className="mb-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.04]"
                style={{ background: PRIMARY_BLUE }}
              >
                <Calendar className="h-4 w-4" />
                Đặt lịch tư vấn miễn phí
              </Link>

              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 rounded-full border border-gray-300 px-8 py-3.5 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-gray-50"
              >
                <MessageCircle className="h-4 w-4" />
                Nhắn tin với coach
              </Link>

              <a
                href="#packages"
                className="flex items-center justify-center gap-2 rounded-full px-4 py-3.5 text-sm font-semibold text-gray-500 transition-colors duration-200 hover:text-gray-900"
              >
                Xem gói huấn luyện
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="rounded-[24px] border border-gray-100 bg-gray-50 p-6">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
                Thành tích nổi bật
              </h3>

              <ul className="space-y-3">
                {coach.achievements.slice(0, 3).map((achievement: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                    <Award className="mt-0.5 h-4 w-4 flex-shrink-0" style={{ color: PRIMARY_BLUE }} />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>

              {/* moved stats here */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <MetricMiniCard
                  icon={<Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />}
                  value={coach.rating}
                  label="Rating"
                />
                <MetricMiniCard
                  icon={<Users className="h-4 w-4 text-gray-400" />}
                  value={coach.students}
                  label="VĐV"
                />
                <MetricMiniCard
                  icon={<TrendingUp className="h-4 w-4 text-[#3b62ff]" />}
                  value={coach.experience}
                  label="Kinh nghiệm"
                  accent
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── PHILOSOPHY SECTION ─────────────────────────────────────── */
function PhilosophySection({ coach }: { coach: any }) {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
          <div>
            <p
              className="mb-3 text-xs font-semibold uppercase tracking-[0.22em]"
              style={{ color: PRIMARY_BLUE }}
            >
              Phương pháp làm việc
            </p>
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              Coach này làm việc như thế nào?
            </h2>

            <div className="space-y-6 text-gray-700">
              {coach.longBio.split('\n\n').map((paragraph: string, idx: number) => (
                <p key={idx} className="text-lg leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-2xl font-bold text-gray-900">Nguyên tắc cốt lõi</h3>

            <ul className="space-y-4">
              {coach.philosophy.map((item: string, idx: number) => (
                <li key={idx} className="flex items-start gap-3">
                  <div
                    className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full"
                    style={{ background: PRIMARY_BLUE }}
                  >
                    <Check className="h-3.5 w-3.5 text-white" />
                  </div>
                  <span className="text-base text-gray-700">{item}</span>
                </li>
              ))}
            </ul>

            <div
              className="mt-10 rounded-[24px] p-6"
              style={{
                background: 'linear-gradient(135deg, rgba(59,98,255,0.96) 0%, rgba(42,79,224,0.96) 100%)',
                color: 'white',
                boxShadow: '0 18px 40px rgba(59,98,255,0.16)',
              }}
            >
              <h4 className="mb-4 text-lg font-bold">Vì sao học viên chọn coach này</h4>
              <ul className="space-y-3">
                {coach.achievements.map((achievement: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2 text-sm opacity-95">
                    <Star className="mt-0.5 h-4 w-4 flex-shrink-0 fill-white text-white" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CERTIFICATIONS SECTION ─────────────────────────────────── */
function CertificationsSection({ certifications }: { certifications: any[] }) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p
            className="mb-3 text-xs font-semibold uppercase tracking-[0.22em]"
            style={{ color: PRIMARY_BLUE }}
          >
            Chứng chỉ & Đào tạo
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Được chứng nhận bởi các tổ chức hàng đầu
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600">
            Những chứng chỉ được chọn theo đúng chuyên môn huấn luyện hiện tại và phương pháp coach đang áp dụng.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="group rounded-2xl border border-gray-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-100">
                <img
                  src={cert.image}
                  alt={cert.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                {cert.issuer} • {cert.year}
              </div>
              <h3 className="text-base font-bold text-gray-900">{cert.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── MEDIA SHOWCASE ─────────────────────────────────────────── */
function MediaShowcase({ gallery, videos }: { gallery: any[]; videos: any[] }) {
  const [lightbox, setLightbox] = useState<any>(null);

  return (
    <>
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <p
              className="mb-3 text-xs font-semibold uppercase tracking-[0.22em]"
              style={{ color: PRIMARY_BLUE }}
            >
              Coaching in action
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              Xem coach đang hướng dẫn thực tế
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600">
              Những nội dung này giúp bạn hình dung rõ hơn cách coach truyền đạt, quan sát kỹ thuật và làm việc với học viên.
            </p>
          </div>

          {videos && videos.length > 0 && (
            <div className="mb-12">
              <h3 className="mb-6 text-xl font-bold text-gray-900">Videos</h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {videos.map((video, idx) => (
                  <button
                    key={idx}
                    className="group w-full cursor-pointer overflow-hidden rounded-2xl bg-black text-left"
                    onClick={() => setLightbox({ type: 'video', url: video.url })}
                  >
                    <div className="relative" style={{ aspectRatio: '16/9' }}>
                      <img
                        src={video.thumb}
                        alt={video.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/40 transition-all duration-300 group-hover:bg-black/60" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div
                          className="flex h-16 w-16 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110"
                          style={{ background: PRIMARY_BLUE }}
                        >
                          <Play className="ml-1 h-6 w-6 fill-white text-white" />
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h4 className="mb-1 font-semibold text-white">{video.title}</h4>
                        <span className="text-xs text-white/70">{video.duration}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="mb-6 text-xl font-bold text-gray-900">Hình ảnh</h3>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {gallery.map((item, idx) => (
                <button
                  key={idx}
                  className="group relative w-full cursor-pointer overflow-hidden rounded-2xl bg-gray-100"
                  onClick={() => setLightbox({ type: 'image', url: item.url, caption: item.caption })}
                >
                  <div style={{ aspectRatio: '1/1' }}>
                    <img
                      src={item.url}
                      alt={item.caption}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/30" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.95)' }}
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            {lightbox.type === 'image' ? (
              <div>
                <img src={lightbox.url} alt={lightbox.caption} className="h-auto w-full rounded-lg" />
                {lightbox.caption && <p className="mt-4 text-center text-white">{lightbox.caption}</p>}
              </div>
            ) : (
              <div className="relative" style={{ aspectRatio: '16/9' }}>
                <iframe src={lightbox.url} className="h-full w-full rounded-lg" allowFullScreen />
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

/* ─── TESTIMONIALS SECTION ───────────────────────────────────── */
function TestimonialsSection({ testimonials }: { testimonials: any[] }) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p
            className="mb-3 text-xs font-semibold uppercase tracking-[0.22em]"
            style={{ color: PRIMARY_BLUE }}
          >
            Kết quả từ học viên
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Họ nói gì về coach này
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-gray-100 bg-white p-8 transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="mb-3 flex items-center gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <div className="mb-4">
                <span
                  className="rounded-full border border-[#dbe4ff] bg-[#f4f7ff] px-2.5 py-1 text-[11px] font-semibold"
                  style={{ color: PRIMARY_BLUE }}
                >
                  {testimonial.role}
                </span>
              </div>

              <p className="mb-6 text-sm leading-relaxed text-gray-700">"{testimonial.text}"</p>

              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-xs text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PACKAGES SECTION ───────────────────────────────────────── */
function PackagesSection({ packages }: { packages: any[] }) {
  return (
    <section id="packages" className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p
            className="mb-3 text-xs font-semibold uppercase tracking-[0.22em]"
            style={{ color: PRIMARY_BLUE }}
          >
            Hình thức đồng hành
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Chọn cách tập phù hợp với bạn
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-600">
            Mỗi gói được thiết kế cho một mức độ cam kết khác nhau, từ xây nền tảng đến tối ưu thành tích chuyên sâu.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {packages.map((pkg, idx) => (
            <div
              key={idx}
              className="rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1"
              style={{
                background: pkg.highlighted ? 'linear-gradient(135deg, #3b62ff 0%, #2a4fe0 100%)' : 'white',
                border: pkg.highlighted ? 'none' : '1px solid #e5e7eb',
                boxShadow: pkg.highlighted ? '0 12px 40px rgba(59,98,255,0.25)' : 'none',
                color: pkg.highlighted ? 'white' : '#111',
                transform: pkg.highlighted ? 'scale(1.05)' : 'scale(1)',
              }}
            >
              {pkg.highlighted && (
                <div className="mb-4">
                  <span
                    className="inline-block rounded-full px-3 py-1 text-xs font-semibold"
                    style={{ background: 'rgba(255,255,255,0.20)', color: 'white' }}
                  >
                    Phổ biến nhất
                  </span>
                </div>
              )}

              <h3 className="mb-2 text-2xl font-bold">{pkg.name}</h3>
              <p className="mb-5 text-sm opacity-80">{pkg.fit}</p>

              <div className="mb-8 flex items-baseline">
                <span className="text-5xl font-bold">{pkg.price}</span>
                <span className="ml-2 text-sm opacity-70">{pkg.period}</span>
              </div>

              <ul className="mb-8 space-y-3">
                {pkg.features.map((feature: string, fidx: number) => (
                  <li key={fidx} className="flex items-start gap-2 text-sm">
                    <Check
                      className="mt-0.5 h-4 w-4 flex-shrink-0"
                      style={{ color: pkg.highlighted ? 'white' : PRIMARY_BLUE }}
                    />
                    <span className="opacity-90">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className="block w-full rounded-full px-6 py-3 text-center text-sm font-semibold transition-all duration-200 hover:scale-[1.02]"
                style={{
                  background: pkg.highlighted ? 'white' : PRIMARY_BLUE,
                  color: pkg.highlighted ? PRIMARY_BLUE : 'white',
                }}
              >
                Chọn gói {pkg.name}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA SECTION ────────────────────────────────────────────── */
function CTASection({ coach }: { coach: any }) {
  return (
    <section className="bg-black py-20 text-white">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="mb-6 text-3xl font-bold leading-tight md:text-5xl">
          Sẵn sàng bắt đầu
          <br />
          với {coach.name.split(' ')[0]}?
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-base opacity-70">
          Đặt lịch tư vấn miễn phí 30 phút để thảo luận về mục tiêu và cách coach này có thể giúp bạn đạt được chúng.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/contact"
            className="flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.04]"
            style={{ background: PRIMARY_BLUE }}
          >
            <Calendar className="h-4 w-4" />
            Đặt lịch tư vấn miễn phí
          </Link>
          <Link
            to="/coaches"
            className="rounded-full border border-white/20 px-8 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:bg-white/10"
          >
            Xem HLV khác
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── MAIN PAGE ──────────────────────────────────────────────── */
export default function CoachDetail() {
  const { id } = useParams();
  const coach = (coachData as Record<string, any>)[id || ''] || coachData['nicholas-chase'];

  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      <Navigation />
      <main>
        <HeroSection coach={coach} />
        <PhilosophySection coach={coach} />
        <CertificationsSection certifications={coach.certifications} />
        <MediaShowcase gallery={coach.gallery} videos={coach.videos} />
        <TestimonialsSection testimonials={coach.testimonials} />
        <PackagesSection packages={coach.packages} />
        <CTASection coach={coach} />
      </main>
      <Footer />
      <ChatBubble />
    </div>
  );
}