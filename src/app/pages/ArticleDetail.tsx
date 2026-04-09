import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { ChatBubble } from '../components/ChatBubble';
import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, Clock, BookOpen, Video, Mic, Share2, Bookmark, ThumbsUp, MessageCircle, Play, Pause } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const PRIMARY_BLUE = '#3b62ff';

const authorCoachMap: Record<string, string> = {
  'Lê Kim Oanh': '/coaches/kim-oanh',
  'Nguyễn Văn Minh': '/coaches/minh-nguyen',
  'Trần Thị Lê': '/coaches/tran-le',
  'Phạm Minh Đức': '/coaches/pham-duc',
  'Hoàng Anh Tuấn': '/coaches/hoang-anh',
  'Nicholas Chase': '/coaches/nicholas-chase',
  'Dr. Stephen Seiler': '/coaches',
};

const articles = [
  {
    id: 1,
    title: 'The Science of Zone 2 Training for Endurance Athletes',
    excerpt: 'Hiểu về vùng nhịp tim Zone 2 và tại sao đây là nền tảng quan trọng cho sức bền dài hạn.',
    content: `
## Zone 2 là gì?

Zone 2 training là vùng cường độ mà cơ thể bạn chủ yếu sử dụng chất béo làm nguồn năng lượng. Đây là vùng nhịp tim nằm ở khoảng 60-70% nhịp tim tối đa của bạn. Nhiều vận động viên bỏ qua Zone 2 vì cảm giác "quá dễ", nhưng thực tế đây là nền tảng quan trọng nhất cho sức bền dài hạn.

## Tại sao Zone 2 quan trọng?

**1. Tăng cường mitochondria**
Zone 2 training kích thích sự phát triển của mitochondria — nhà máy năng lượng của tế bào. Càng nhiều mitochondria, cơ thể bạn càng hiệu quả trong việc sản xuất năng lượng từ chất béo.

**2. Cải thiện fat oxidation**
Khi tập ở Zone 2, cơ thể học cách đốt cháy chất béo hiệu quả hơn. Điều này đặc biệt quan trọng trong các cuộc đua dài như Ironman, nơi glycogen stores có giới hạn nhưng fat stores gần như vô hạn.

**3. Xây dựng aerobic base**
Zone 2 là nền tảng của "aerobic engine". Một aerobic base mạnh cho phép bạn duy trì cường độ cao lâu hơn trước khi "fatigue" xảy ra.

## Nghiên cứu mới nhất

Dr. Stephen Seiler, một trong những nhà nghiên cứu hàng đầu về endurance training, đã chỉ ra rằng các VĐV elite dành khoảng 75-80% thời gian tập ở cường độ thấp (Zone 1-2) và chỉ 15-20% ở cường độ cao.

### Polarized Training Model

Mô hình "Polarized Training" cho thấy sự kết hợp tối ưu:
- **80% thời gian tập ở Zone 1-2**: Xây dựng aerobic base, tăng volume
- **20% thời gian tập ở Zone 4-5**: Intervals, threshold work, VO2max sessions
- **Tránh "grey zone" (Zone 3)**: Quá nặng để recovery nhưng quá nhẹ để tạo adaptation

## Cách áp dụng Zone 2 vào training

### Xác định Zone 2 của bạn
1. **Dựa vào nhịp tim**: 60-70% HRmax hoặc 55-75% HRR (Heart Rate Reserve)
2. **Talk test**: Bạn có thể nói chuyện thoải mái nhưng không thể hát
3. **Lactate test**: Blood lactate dưới 2 mmol/L
4. **RPE (Rate of Perceived Exertion)**: 3-4/10

### Thời lượng recommended
- **Beginner**: 30-60 phút, 3-4 lần/tuần
- **Intermediate**: 60-90 phút, 4-5 lần/tuần
- **Advanced**: 90-180 phút, 5-6 lần/tuần

## Kết luận

Zone 2 training không "sexy" và không cho cảm giác "burn" như HIIT, nhưng đây chính là secret weapon của các VĐV endurance hàng đầu thế giới. Hãy kiên nhẫn xây dựng aerobic base — kết quả sẽ đến sau 8-12 tuần consistent training.
    `,
    author: 'Dr. Stephen Seiler',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    authorBio: 'Nhà nghiên cứu hàng đầu về endurance training, Giáo sư tại University of Agder, Na Uy.',
    category: 'training',
    type: 'video',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80',
    readTime: '12 min',
    difficulty: 'Intermediate',
    tags: ['Zone 2', 'Endurance', 'Science'],
    date: '2024-01-15',
    videoUrl: 'https://videos.pexels.com/video-files/3125907/3125907-hd_1920_1080_25fps.mp4',
  },
  {
    id: 2,
    title: 'Optimizing Nutrition for Ironman Distance Events',
    excerpt: 'Chiến lược dinh dưỡng hoàn chỉnh từ training camp đến race day.',
    content: `
## Giới thiệu

Dinh dưỡng là yếu tố thứ tư trong Ironman — sau bơi, đạp và chạy. Một chiến lược dinh dưỡng sai có thể phá hủy toàn bộ tháng training. Bài viết này sẽ hướng dẫn bạn cách tính toán và thực hiện kế hoạch dinh dưỡng cho Ironman.

## Nguyên tắc cơ bản

**Carbohydrate là vua**: Trong Ironman, bạn cần 60-90g carbs/giờ từ giờ thứ 2 trở đi. Dạ dày cần được training để hấp thụ lượng carbs này.

**Hydration strategy**: 500-800ml nước/giờ tùy nhiệt độ. Bổ sung sodium 500-1000mg/giờ.

**Fat adaptation**: Training ở Zone 2 giúp cơ thể sử dụng fat hiệu quả hơn, giảm phụ thuộc vào carbs.

## Race Day Protocol

### Trước race (3-4 giờ)
- 2-3g carbs/kg body weight
- Thức ăn quen thuộc, đã test trong training
- 500ml nước với electrolytes

### Swim leg
- Không cần bổ sung dinh dưỡng
- Uống nước ngay sau khi lên bờ

### Bike leg (quan trọng nhất)
- 60-90g carbs/giờ
- Mix giữa drinks, gels và solid food
- Uống 500-700ml/giờ
- Ăn trong 30 phút đầu

### Run leg
- 30-60g carbs/giờ
- Chủ yếu dùng gels và cola
- Giảm lượng so với bike vì dạ dày bị "bouncing"

## Kết luận

Practice nutrition trong training. Never try anything new on race day. Chiến lược dinh dưỡng cần được test ít nhất 3-4 lần trong long training sessions trước race.
    `,
    author: 'Lê Kim Oanh',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    authorBio: 'Chuyên gia dinh dưỡng thể thao và phục hồi với bằng tiến sĩ.',
    category: 'nutrition',
    type: 'video',
    image: 'https://images.unsplash.com/photo-1535879335191-618713ec3e3f?w=1200&q=80',
    readTime: '15 min',
    difficulty: 'Advanced',
    tags: ['Ironman', 'Nutrition', 'Race Strategy'],
    date: '2024-01-12',
    videoUrl: 'https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080_25fps.mp4',
  },
  {
    id: 3,
    title: 'Power-Based Cycling Training: FTP vs. Watts/kg',
    excerpt: 'Tìm hiểu sự khác biệt giữa FTP tuyệt đối và tương đối.',
    content: `
## FTP là gì?

Functional Threshold Power (FTP) là mức công suất tối đa mà bạn có thể duy trì trong khoảng 1 giờ. Đây là chỉ số quan trọng nhất trong cycling training.

## FTP vs Watts/kg

**FTP tuyệt đối (Watts)**: Tổng công suất bạn tạo ra. Quan trọng cho flat courses và time trials.

**FTP tương đối (Watts/kg)**: Công suất chia cho trọng lượng cơ thể. Quan trọng cho climbing.

### Ví dụ
- Rider A: 300W, 75kg → 4.0 W/kg
- Rider B: 250W, 60kg → 4.17 W/kg

Trên đường bằng, Rider A nhanh hơn. Lên đèo, Rider B có ưu thế.

## Training zones based on FTP

| Zone | % FTP | Mục đích |
|------|-------|----------|
| Z1 | <55% | Active recovery |
| Z2 | 55-75% | Endurance base |
| Z3 | 76-90% | Tempo |
| Z4 | 91-105% | Threshold |
| Z5 | 106-120% | VO2max |
| Z6 | >121% | Anaerobic |

## Kết luận

Sử dụng power meter và FTP testing thường xuyên (mỗi 6-8 tuần) để điều chỉnh training zones chính xác.
    `,
    author: 'Nguyễn Văn Minh',
    authorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    authorBio: 'Chuyên gia phân tích công suất, cựu VĐV quốc gia.',
    category: 'bike',
    type: 'video',
    image: 'https://images.unsplash.com/photo-1600257898287-501569f93993?w=1200&q=80',
    readTime: '10 min',
    difficulty: 'Intermediate',
    tags: ['Cycling', 'Power', 'FTP'],
    date: '2024-01-10',
    videoUrl: 'https://videos.pexels.com/video-files/857195/857195-hd_1920_1080_25fps.mp4',
  },
  {
    id: 4,
    title: 'Running Form Analysis: Cadence, Stride Length, and Ground Contact',
    excerpt: 'Phân tích chi tiết về ba yếu tố quan trọng nhất trong kỹ thuật chạy.',
    content: `
## Ba yếu tố quyết định

### 1. Cadence (Bước/phút)
Cadence lý tưởng cho hầu hết runners là 170-180 steps/min. Cadence thấp thường dẫn đến overstriding và tăng impact forces.

### 2. Stride Length
Stride length nên tự nhiên, không cố gắng kéo dài. Overstriding là nguyên nhân hàng đầu gây chấn thương running.

### 3. Ground Contact Time
Thời gian chân tiếp đất càng ngắn càng tốt. Elite runners có GCT khoảng 160-200ms.

## Cách cải thiện

- **Tập cadence drills**: Chạy theo metronome 180 BPM
- **Hill sprints**: Tự nhiên tăng cadence và giảm overstriding
- **Strength training**: Plyometrics và single-leg exercises

## Kết luận

Form running tốt = hiệu quả hơn + ít chấn thương hơn. Hãy filming bản thân chạy và phân tích.
    `,
    author: 'Trần Thị Lê',
    authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    authorBio: 'Chuyên gia chạy marathon và dinh dưỡng thể thao.',
    category: 'run',
    type: 'video',
    image: 'https://images.unsplash.com/photo-1755945642072-16ee38f94810?w=1200&q=80',
    readTime: '18 min',
    difficulty: 'Beginner',
    tags: ['Running', 'Technique', 'Form'],
    date: '2024-01-08',
    videoUrl: 'https://videos.pexels.com/video-files/4065912/4065912-hd_1920_1080_25fps.mp4',
  },
  {
    id: 5,
    title: 'Swimming Technique: Total Immersion vs. Traditional Methods',
    excerpt: 'So sánh hai phương pháp dạy bơi phổ biến và cách áp dụng vào Triathlon.',
    content: `
## Total Immersion

Phương pháp Total Immersion (TI) tập trung vào:
- **Balance**: Giữ thân nằm ngang trên mặt nước
- **Streamline**: Giảm drag tối đa
- **Patient hand**: Không vội "catch" nước

### Ưu điểm TI
- Dễ học cho người mới
- Tiết kiệm năng lượng
- Giảm drag hiệu quả

### Nhược điểm TI
- Pace chậm hơn traditional
- Khó áp dụng trong open water

## Traditional Methods

Phương pháp truyền thống focus vào:
- **Power & speed**: Tạo lực đẩy mạnh
- **High elbow catch**: Kỹ thuật catch nước hiệu quả
- **Kick training**: Sử dụng chân tạo thêm lực đẩy

## Cho Triathlon, nên chọn gì?

Kết hợp cả hai: TI cho foundation, traditional cho speed work. Bơi trong triathlon cần efficiency vì còn bike + run phía sau.
    `,
    author: 'Phạm Minh Đức',
    authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    authorBio: 'Cựu VĐV bơi quốc gia và HCV SEA Games.',
    category: 'swim',
    type: 'article',
    image: 'https://images.unsplash.com/photo-1768576544627-c0a7149d0c5b?w=1200&q=80',
    readTime: '14 min',
    difficulty: 'Intermediate',
    tags: ['Swimming', 'Technique', 'Triathlon'],
    date: '2024-01-05',
  },
  {
    id: 6,
    title: 'Recovery Protocols: Sleep, Nutrition, and Active Recovery',
    excerpt: 'Khoa học đằng sau quá trình phục hồi cho VĐV endurance.',
    content: `
## Tầm quan trọng của Recovery

Recovery không phải là "nghỉ ngơi" — đó là quá trình adaptation. Cơ thể bạn trở nên mạnh hơn không phải khi tập mà khi recovery.

## Sleep — Vũ khí bí mật

- **7-9 giờ/đêm**: Tối thiểu cho VĐV
- **Growth hormone**: Tiết ra chủ yếu trong deep sleep
- **Napping**: 20-30 phút giữa trưa cải thiện performance

## Nutrition Recovery

- **Protein window**: 20-40g protein trong 30 phút sau tập
- **Carb replenishment**: 1-1.2g carbs/kg trong 2 giờ đầu
- **Tart cherry juice**: Giảm inflammation tự nhiên

## Active Recovery

- **Easy spinning/jogging**: Zone 1, 20-30 phút
- **Yoga/stretching**: Cải thiện flexibility
- **Foam rolling**: Giảm muscle soreness

## Kết luận

"Train hard, recover harder." Đầu tư vào recovery = đầu tư vào performance.
    `,
    author: 'Hoàng Anh Tuấn',
    authorImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80',
    authorBio: 'Chuyên gia sức bền và tâm lý thể thao.',
    category: 'recovery',
    type: 'podcast',
    image: 'https://images.unsplash.com/photo-1649751361457-01d3a696c7e6?w=1200&q=80',
    readTime: '45 min',
    difficulty: 'Beginner',
    tags: ['Recovery', 'Sleep', 'Performance'],
    date: '2024-01-03',
  },
  {
    id: 7,
    title: 'Polarized Training: 80/20 Rule for Triathlon Success',
    excerpt: 'Tại sao 80% thời gian tập easy và 20% thời gian tập hard lại là chìa khóa?',
    content: `
## Mô hình Polarized Training

Polarized Training là mô hình phân bổ cường độ tập luyện:
- **80% low intensity** (Zone 1-2)
- **0% moderate intensity** (Zone 3 — "no man's land")
- **20% high intensity** (Zone 4-5)

## Tại sao hoạt động?

Nghiên cứu từ Dr. Stephen Seiler cho thấy VĐV elite trên toàn thế giới — từ rowing, cycling, running đến skiing — đều tuân theo mô hình này, dù có ý thức hay không.

### Lý do khoa học:
1. Low intensity training tối ưu mitochondrial biogenesis
2. High intensity training kích thích VO2max adaptation
3. Zone 3 ("grey zone") tạo fatigue nhưng không tạo sufficient stimulus cho adaptation

## Cách áp dụng

### Tuần mẫu (10 giờ training)
- 8 giờ Zone 1-2 (easy runs, long rides, easy swims)
- 2 giờ Zone 4-5 (intervals, threshold, VO2max work)

## Sai lầm phổ biến

"Going too hard on easy days and too easy on hard days." Hãy phân cực rõ ràng.
    `,
    author: 'Dr. Stephen Seiler',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    authorBio: 'Nhà nghiên cứu hàng đầu về endurance training.',
    category: 'training',
    type: 'video',
    image: 'https://images.unsplash.com/photo-1570973546809-983c23f6df36?w=1200&q=80',
    readTime: '16 min',
    difficulty: 'Advanced',
    tags: ['Polarized', 'Training', '80/20'],
    date: '2024-01-01',
    videoUrl: 'https://videos.pexels.com/video-files/3125907/3125907-hd_1920_1080_25fps.mp4',
  },
  {
    id: 8,
    title: 'Heat Adaptation Training for Hot Weather Races',
    excerpt: 'Cách chuẩn bị cơ thể cho các cuộc đua trong điều kiện nóng ẩm.',
    content: `
## Heat Adaptation Protocol

Việt Nam và Đông Nam Á có khí hậu nóng ẩm — heat adaptation là kỹ năng sống còn cho VĐV endurance ở đây.

## Lợi ích của Heat Adaptation

- Tăng plasma volume → tăng stroke volume → tăng cardiac output
- Bắt đầu ra mồ hôi sớm hơn → làm mát hiệu quả hơn
- Giảm core temperature baseline
- Cải thiện performance cả trong điều kiện mát

## Protocol 10-14 ngày

### Tuần 1 (Days 1-7)
- Tập trong nhiệt 30-60 phút/ngày
- Cường độ thấp (Zone 1-2)
- Hydrate adequately

### Tuần 2 (Days 8-14)
- Tăng duration lên 60-90 phút
- Có thể tăng cường độ nhẹ
- Monitor heart rate response

## Race Day trong nắng nóng

- Pre-cool: Đắp khăn lạnh, uống slushie trước start
- Pacing: Giảm 5-10% target pace
- Hydration: Tăng 20-30% so với bình thường

## Kết luận

Heat adaptation mất 10-14 ngày nhưng giữ được 2-3 tuần. Plan accordingly.
    `,
    author: 'Nicholas Chase',
    authorImage: 'https://images.unsplash.com/photo-1552533406-9b4d6ea08df6?w=200&q=80',
    authorBio: 'Head Coach & Pro Triathlete.',
    category: 'training',
    type: 'video',
    image: 'https://images.unsplash.com/photo-1764067521927-9fc70adc5a31?w=1200&q=80',
    readTime: '22 min',
    difficulty: 'Advanced',
    tags: ['Heat', 'Adaptation', 'Racing'],
    date: '2023-12-28',
    videoUrl: 'https://videos.pexels.com/video-files/857195/857195-hd_1920_1080_25fps.mp4',
  },
  {
    id: 9,
    title: 'Carbohydrate Loading: Science vs. Myth',
    excerpt: 'Sự thật về carb loading trước race day.',
    content: `
## Carb Loading là gì?

Carb loading là chiến lược tăng lượng glycogen dự trữ trong cơ trước cuộc đua dài. Mục tiêu: maximize năng lượng available.

## Myth vs Science

### Myth: "Ăn thật nhiều pasta đêm trước race"
**Science**: Carb loading cần 2-3 ngày, không phải 1 bữa. Ăn quá nhiều đêm trước race → bloating, khó ngủ.

### Myth: "Carb loading cho mọi cuộc đua"
**Science**: Chỉ cần cho events > 90 phút. 5K/10K không cần carb loading.

### Myth: "Carb loading = ăn đến no"
**Science**: Target 8-12g carbs/kg trong 36-48 giờ trước race. Giảm fiber, fat và protein.

## Protocol thực tế

### 3 ngày trước race:
- Giảm training volume 50-70%
- Tăng carbs lên 8-10g/kg
- Chọn carbs dễ tiêu: cơm trắng, bánh mì, mì, khoai tây

### Race morning (3-4h trước):
- 2-3g carbs/kg
- Familiar foods only

## Kết luận

Carb loading hoạt động — nhưng cần practice. Test trong training, không phải race day.
    `,
    author: 'Lê Kim Oanh',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    authorBio: 'Chuyên gia dinh dưỡng thể thao.',
    category: 'nutrition',
    type: 'article',
    image: 'https://images.unsplash.com/photo-1535879335191-618713ec3e3f?w=1200&q=80',
    readTime: '11 min',
    difficulty: 'Beginner',
    tags: ['Carbs', 'Nutrition', 'Race Prep'],
    date: '2023-12-25',
  },
];

function CircularPlayButton({ videoRef, paused, onToggle, size = 64 }: { videoRef: React.RefObject<HTMLVideoElement | null>; paused: boolean; onToggle: () => void; size?: number }) {
  const circleRef = useRef<SVGCircleElement>(null);
  const r = (size - 6) / 2;
  const circ = 2 * Math.PI * r;
  const currentOffset = useRef(circ);

  useEffect(() => {
    let raf: number;
    const update = () => {
      const v = videoRef?.current;
      if (v && v.duration && !isNaN(v.duration)) {
        const progress = Math.max(0, Math.min(1, v.currentTime / v.duration));
        const targetOffset = circ * (1 - progress);
        currentOffset.current += (targetOffset - currentOffset.current) * 0.15;
        if (circleRef.current) {
          circleRef.current.style.strokeDashoffset = String(currentOffset.current);
        }
      }
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, [videoRef, circ]);

  return (
    <button onClick={onToggle} className="relative flex items-center justify-center transition-all duration-200 hover:scale-110" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute inset-0" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="3" />
        <circle ref={circleRef} cx={size / 2} cy={size / 2} r={r} fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ} />
      </svg>
      <div className="relative z-10 flex items-center justify-center rounded-full" style={{ width: size - 14, height: size - 14, background: 'rgba(0,0,0,0.6)', boxShadow: '0 6px 20px rgba(0,0,0,0.35)' }}>
        {paused ? <Play className="w-5 h-5 fill-white text-white ml-1" /> : <Pause className="w-5 h-5 fill-white text-white" />}
      </div>
    </button>
  );
}

function SimpleMarkdown({ content }: { content: string }) {
  const lines = content.trim().split('\n');
  const elements: React.ReactNode[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      elements.push(<div key={i} className="h-4" />);
      continue;
    }

    if (trimmed.startsWith('### ')) {
      elements.push(<h3 key={i} className="text-xl text-gray-900 mt-8 mb-3" style={{ fontWeight: 700 }}>{trimmed.slice(4)}</h3>);
    } else if (trimmed.startsWith('## ')) {
      elements.push(<h2 key={i} className="text-2xl text-gray-900 mt-10 mb-4" style={{ fontWeight: 700 }}>{trimmed.slice(3)}</h2>);
    } else if (trimmed.startsWith('- **')) {
      const match = trimmed.match(/^- \*\*(.+?)\*\*:?\s*(.*)$/);
      if (match) {
        elements.push(
          <li key={i} className="ml-4 mb-2 text-gray-700 leading-relaxed list-disc">
            <strong className="text-gray-900">{match[1]}</strong>{match[2] ? `: ${match[2]}` : ''}
          </li>
        );
      } else {
        elements.push(<li key={i} className="ml-4 mb-2 text-gray-700 leading-relaxed list-disc">{trimmed.slice(2)}</li>);
      }
    } else if (trimmed.startsWith('- ')) {
      elements.push(<li key={i} className="ml-4 mb-2 text-gray-700 leading-relaxed list-disc">{trimmed.slice(2)}</li>);
    } else if (trimmed.startsWith('| ')) {
      // Simple table rendering
      const cells = trimmed.split('|').filter(c => c.trim()).map(c => c.trim());
      if (trimmed.includes('---')) continue;
      const isHeader = i > 0 && lines[i + 1]?.trim().includes('---');
      elements.push(
        <div key={i} className={`grid gap-4 py-2 border-b border-gray-100 ${isHeader ? 'font-semibold text-gray-900' : 'text-gray-700'}`} style={{ gridTemplateColumns: `repeat(${cells.length}, 1fr)` }}>
          {cells.map((cell, ci) => <div key={ci} className="text-sm">{cell}</div>)}
        </div>
      );
    } else if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
      elements.push(<p key={i} className="text-gray-900 leading-relaxed mb-3" style={{ fontWeight: 600 }}>{trimmed.slice(2, -2)}</p>);
    } else if (trimmed.startsWith('**')) {
      const parsed = trimmed.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      elements.push(<p key={i} className="text-gray-700 leading-relaxed mb-3" dangerouslySetInnerHTML={{ __html: parsed }} />);
    } else if (trimmed.match(/^\d+\.\s/)) {
      elements.push(<li key={i} className="ml-4 mb-2 text-gray-700 leading-relaxed list-decimal">{trimmed.replace(/^\d+\.\s/, '')}</li>);
    } else {
      const parsed = trimmed.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/"(.+?)"/g, '"<em>$1</em>"');
      elements.push(<p key={i} className="text-gray-700 leading-[1.85] mb-3" dangerouslySetInnerHTML={{ __html: parsed }} />);
    }
  }

  return <div className="prose-content">{elements}</div>;
}

export default function ArticleDetail() {
  const { id } = useParams();
  const article = articles.find(a => a.id === Number(id));
  const [paused, setPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!article) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <main className="flex items-center justify-center py-40">
          <div className="text-center">
            <h1 className="text-3xl text-gray-900 mb-4" style={{ fontWeight: 700 }}>Bài viết không tồn tại</h1>
            <p className="text-gray-500 mb-8">Bài viết bạn tìm kiếm không có trong hệ thống.</p>
            <Link to="/knowledge" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm text-white" style={{ fontWeight: 600, background: PRIMARY_BLUE }}>
              <ArrowLeft className="w-4 h-4" />
              Quay lại Kiến thức
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const togglePause = () => {
    if (!videoRef.current) return;
    if (paused) videoRef.current.play();
    else videoRef.current.pause();
    setPaused(!paused);
  };

  const coachLink = authorCoachMap[article.author] || '/coaches';
  const TypeIcon = article.type === 'video' ? Video : article.type === 'podcast' ? Mic : BookOpen;

  // Related articles
  const related = articles.filter(a => a.id !== article.id && (a.category === article.category || a.tags.some(t => article.tags.includes(t)))).slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        {/* Hero */}
        <section className="relative pt-16">
          <div className="relative overflow-hidden bg-black" style={{ aspectRatio: '21/9', minHeight: 400 }}>
            {article.type === 'video' && article.videoUrl ? (
              <video ref={videoRef} src={article.videoUrl} className="w-full h-full object-cover" loop muted playsInline autoPlay />
            ) : (
              <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />

            {/* Back button */}
            <Link to="/knowledge" className="absolute top-6 left-6 z-20 flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white/80 hover:text-white transition-colors" style={{ fontWeight: 500, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(12px)' }}>
              <ArrowLeft className="w-4 h-4" />
              Kiến thức
            </Link>

            {/* Play button */}
            {article.type === 'video' && article.videoUrl && (
              <div className="absolute bottom-6 right-6 z-20">
                <CircularPlayButton videoRef={videoRef} paused={paused} onToggle={togglePause} size={64} />
              </div>
            )}

            {/* Article meta overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-10">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full text-white" style={{ fontWeight: 600, background: PRIMARY_BLUE }}>
                    <TypeIcon className="w-3 h-3" />
                    {article.type === 'video' ? 'Video' : article.type === 'podcast' ? 'Podcast' : 'Bài viết'}
                  </span>
                  <span className="text-xs text-white/60 uppercase tracking-wide">{article.category}</span>
                  <span className="text-xs text-white/60">•</span>
                  <span className="flex items-center gap-1 text-xs text-white/60">
                    <Clock className="w-3 h-3" /> {article.readTime}
                  </span>
                  <span className="text-xs text-white/60">•</span>
                  <span className="text-xs text-white/60">{article.difficulty}</span>
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl text-white mb-4 leading-[1.1] tracking-tight max-w-3xl" style={{ fontWeight: 700 }}>
                  {article.title}
                </h1>
                <p className="text-base md:text-lg text-white/70 max-w-2xl leading-relaxed">{article.excerpt}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6">
            {/* Author bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-8 mb-8 border-b border-gray-100">
              <Link to={coachLink} className="flex items-center gap-3 group">
                <img src={article.authorImage} alt={article.author} className="w-12 h-12 rounded-full" />
                <div>
                  <div className="text-sm text-gray-900 group-hover:text-[#3b62ff] transition-colors" style={{ fontWeight: 600 }}>{article.author}</div>
                  <div className="text-xs text-gray-400">{article.date} • {article.authorBio}</div>
                </div>
              </Link>
              <div className="flex items-center gap-2">
                <button onClick={() => setLiked(!liked)} className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm transition-all ${liked ? 'bg-[#3b62ff]/10 text-[#3b62ff]' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`} style={{ fontWeight: 500 }}>
                  <ThumbsUp className={`w-4 h-4 ${liked ? 'fill-[#3b62ff]' : ''}`} />
                  {liked ? 'Đã thích' : 'Thích'}
                </button>
                <button onClick={() => setSaved(!saved)} className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm transition-all ${saved ? 'bg-[#3b62ff]/10 text-[#3b62ff]' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`} style={{ fontWeight: 500 }}>
                  <Bookmark className={`w-4 h-4 ${saved ? 'fill-[#3b62ff]' : ''}`} />
                  {saved ? 'Đã lưu' : 'Lưu'}
                </button>
                <button className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm bg-gray-100 text-gray-500 hover:bg-gray-200 transition-all" style={{ fontWeight: 500 }}>
                  <Share2 className="w-4 h-4" />
                  Chia sẻ
                </button>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-10">
              {article.tags.map(tag => (
                <span key={tag} className="px-3 py-1 rounded-full bg-gray-100 text-sm text-gray-600">{tag}</span>
              ))}
            </div>

            {/* Article content */}
            <article className="max-w-none text-base md:text-lg">
              <SimpleMarkdown content={article.content} />
            </article>

            {/* CTA */}
            <div className="mt-16 rounded-3xl p-8 md:p-10 text-center" style={{ background: 'linear-gradient(135deg, #f0f4ff 0%, #e8edff 100%)', border: '1px solid rgba(59,98,255,0.1)' }}>
              <h3 className="text-2xl text-gray-900 mb-3" style={{ fontWeight: 700 }}>Muốn được hướng dẫn cá nhân hóa?</h3>
              <p className="text-gray-600 mb-6 max-w-xl mx-auto">Đội ngũ huấn luyện viên GoPeaks sẵn sàng xây dựng kế hoạch phù hợp với mục tiêu của bạn.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm text-white transition-all hover:-translate-y-0.5" style={{ fontWeight: 600, background: PRIMARY_BLUE, boxShadow: '0 12px 28px rgba(59,98,255,0.24)' }}>
                  Nhận tư vấn miễn phí
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/coaches" className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm text-gray-700 border border-gray-200 hover:bg-gray-50 transition-all" style={{ fontWeight: 600 }}>
                  Xem huấn luyện viên
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="py-16 bg-gray-50 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-2xl md:text-3xl text-gray-900 mb-8" style={{ fontWeight: 700 }}>Bài viết liên quan</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {related.map(a => {
                  const RIcon = a.type === 'video' ? Video : a.type === 'podcast' ? Mic : BookOpen;
                  return (
                    <Link key={a.id} to={`/knowledge/${a.id}`} className="group block">
                      <div className="relative overflow-hidden rounded-xl bg-gray-100 mb-4" style={{ aspectRatio: '16/10' }}>
                        <img src={a.image} alt={a.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute top-3 left-3">
                          <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full text-white" style={{ fontWeight: 600, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}>
                            <RIcon className="w-3 h-3" />
                            {a.type === 'video' ? 'Video' : a.type === 'podcast' ? 'Podcast' : 'Article'}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mb-2 text-xs text-gray-400">
                        <span className="uppercase">{a.category}</span>
                        <span>•</span>
                        <span>{a.readTime}</span>
                      </div>
                      <h3 className="text-lg text-gray-900 line-clamp-2 group-hover:text-[#3b62ff] transition-colors" style={{ fontWeight: 700 }}>{a.title}</h3>
                      <p className="text-sm text-gray-500 mt-2 line-clamp-2">{a.excerpt}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <ChatBubble />
    </div>
  );
}
