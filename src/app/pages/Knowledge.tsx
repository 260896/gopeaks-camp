import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { ChatBubble } from '../components/ChatBubble';
import { ClassesPodcastSection } from '../components/ClassesPodcastSection';
import { Link } from 'react-router';
import { ArrowRight, Play, BookOpen, Mic, Video, Clock, Pause, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

/* BRAND COLORS */
const PRIMARY_BLUE = '#3b62ff';

/* CATEGORIES */
const workoutCategories = [
  { id: 'strength', label: 'Strength', icon: '💪' },
  { id: 'yoga', label: 'Yoga', icon: '🧘' },
  { id: 'bike', label: 'Bike', icon: '🚴' },
  { id: 'cardio', label: 'Cardio', icon: '🏃' },
  { id: 'stretching', label: 'Stretching', icon: '🤸' },
  { id: 'cycling', label: 'Cycling', icon: '🚲' },
  { id: 'boxing', label: 'Boxing', icon: '🥊' },
  { id: 'running', label: 'Running', icon: '👟' },
  { id: 'walking', label: 'Walking', icon: '🚶' },
  { id: 'outdoor', label: 'Outdoor', icon: '🏔️' },
];

const contentCategories = [
  { id: 'latest', label: 'Latest' },
  { id: 'training', label: 'Training' },
  { id: 'swim', label: 'Bơi' },
  { id: 'bike', label: 'Đạp' },
  { id: 'run', label: 'Chạy' },
  { id: 'nutrition', label: 'Dinh dưỡng' },
  { id: 'recovery', label: 'Phục hồi' },
];

/* ARTICLES DATA */
const articles = [
  {
    id: 1,
    title: 'The Science of Zone 2 Training for Endurance Athletes',
    excerpt: 'Hiểu về vùng nhịp tim Zone 2 và tại sao đây là nền tảng quan trọng cho sức bền dài hạn. Nghiên cứu mới nhất về tác động đến chuyển hóa năng lượng.',
    author: 'Dr. Stephen Seiler',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    category: 'training',
    type: 'video',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80',
    readTime: '12 min',
    difficulty: 'Intermediate',
    tags: ['Zone 2', 'Endurance', 'Science'],
    featured: true,
    date: '2024-01-15',
  },
  {
    id: 2,
    title: 'Optimizing Nutrition for Ironman Distance Events',
    excerpt: 'Chiến lược dinh dưỡng hoàn chỉnh từ training camp đến race day. Cách tính toán carb intake và electrolyte balance cho sự kiện dài hơn 8 giờ.',
    author: 'Lê Kim Oanh',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    category: 'nutrition',
    type: 'video',
    image: 'https://images.unsplash.com/photo-1535879335191-618713ec3e3f?w=1200&q=80',
    readTime: '15 min',
    difficulty: 'Advanced',
    tags: ['Ironman', 'Nutrition', 'Race Strategy'],
    featured: false,
    date: '2024-01-12',
  },
  {
    id: 3,
    title: 'Power-Based Cycling Training: FTP vs. Watts/kg',
    excerpt: 'Tìm hiểu sự khác biệt giữa FTP tuyệt đối và tương đối. Cách áp dụng dữ liệu công suất để tối ưu hóa hiệu suất leo núi và time trial.',
    author: 'Nguyễn Văn Minh',
    authorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    category: 'bike',
    type: 'video',
    image: 'https://images.unsplash.com/photo-1600257898287-501569f93993?w=1200&q=80',
    readTime: '10 min',
    difficulty: 'Intermediate',
    tags: ['Cycling', 'Power', 'FTP'],
    featured: false,
    date: '2024-01-10',
  },
  {
    id: 4,
    title: 'Running Form Analysis: Cadence, Stride Length, and Ground Contact',
    excerpt: 'Phân tích chi tiết về ba yếu tố quan trọng nhất trong kỹ thuật chạy. Làm thế nào để cải thiện hiệu suất và giảm chấn thương.',
    author: 'Trần Thị Lê',
    authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    category: 'run',
    type: 'video',
    image: 'https://images.unsplash.com/photo-1755945642072-16ee38f94810?w=1200&q=80',
    readTime: '18 min',
    difficulty: 'Beginner',
    tags: ['Running', 'Technique', 'Form'],
    featured: false,
    date: '2024-01-08',
  },
  {
    id: 5,
    title: 'Swimming Technique: Total Immersion vs. Traditional Methods',
    excerpt: 'So sánh hai phương pháp dạy bơi phổ biến và cách áp dụng vào Triathlon. Kỹ thuật nào phù hợp với bạn?',
    author: 'Phạm Minh Đức',
    authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    category: 'swim',
    type: 'article',
    image: 'https://images.unsplash.com/photo-1768576544627-c0a7149d0c5b?w=1200&q=80',
    readTime: '14 min',
    difficulty: 'Intermediate',
    tags: ['Swimming', 'Technique', 'Triathlon'],
    featured: false,
    date: '2024-01-05',
  },
  {
    id: 6,
    title: 'Recovery Protocols: Sleep, Nutrition, and Active Recovery',
    excerpt: 'Khoa học đằng sau quá trình phục hồi. Tầm quan trọng của giấc ngủ, dinh dưỡng và các phương pháp active recovery cho VĐV endurance.',
    author: 'Hoàng Anh Tuấn',
    authorImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80',
    category: 'recovery',
    type: 'podcast',
    image: 'https://images.unsplash.com/photo-1649751361457-01d3a696c7e6?w=1200&q=80',
    readTime: '45 min',
    difficulty: 'Beginner',
    tags: ['Recovery', 'Sleep', 'Performance'],
    featured: false,
    date: '2024-01-03',
  },
  {
    id: 7,
    title: 'Polarized Training: 80/20 Rule for Triathlon Success',
    excerpt: 'Tại sao 80% thời gian tập easy và 20% thời gian tập hard lại là chìa khóa thành công? Nghiên cứu từ các VĐV hàng đầu thế giới.',
    author: 'Dr. Stephen Seiler',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    category: 'training',
    type: 'video',
    image: 'https://images.unsplash.com/photo-1570973546809-983c23f6df36?w=1200&q=80',
    readTime: '16 min',
    difficulty: 'Advanced',
    tags: ['Polarized', 'Training', '80/20'],
    featured: false,
    date: '2024-01-01',
  },
  {
    id: 8,
    title: 'Heat Adaptation Training for Hot Weather Races',
    excerpt: 'Cách chuẩn bị cơ thể cho các cuộc đua trong điều kiện nóng ẩm. Protocol heat adaptation training từ các chuyên gia.',
    author: 'Nicholas Chase',
    authorImage: 'https://images.unsplash.com/photo-1552533406-9b4d6ea08df6?w=200&q=80',
    category: 'training',
    type: 'video',
    image: 'https://images.unsplash.com/photo-1764067521927-9fc70adc5a31?w=1200&q=80',
    readTime: '22 min',
    difficulty: 'Advanced',
    tags: ['Heat', 'Adaptation', 'Racing'],
    featured: false,
    date: '2023-12-28',
  },
  {
    id: 9,
    title: 'Carbohydrate Loading: Science vs. Myth',
    excerpt: 'Sự thật về carb loading trước race day. Làm thế nào để maximize glycogen stores mà không gây khó chịu tiêu hóa.',
    author: 'Lê Kim Oanh',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    category: 'nutrition',
    type: 'article',
    image: 'https://images.unsplash.com/photo-1535879335191-618713ec3e3f?w=1200&q=80',
    readTime: '11 min',
    difficulty: 'Beginner',
    tags: ['Carbs', 'Nutrition', 'Race Prep'],
    featured: false,
    date: '2023-12-25',
  },
];

const podcasts = [
  {
    title: 'Fast Talk Episode 412: Recovery Strategies',
    duration: '48:30',
    image: 'https://images.unsplash.com/photo-1649751361457-01d3a696c7e6?w=400&q=80',
    author: 'GoPeaks Podcast',
  },
  {
    title: 'The Science of Zone 2 with Dr. Seiler',
    duration: '52:15',
    image: 'https://images.unsplash.com/photo-1570973546809-983c23f6df36?w=400&q=80',
    author: 'GoPeaks Podcast',
  },
  {
    title: 'Nutrition for Ironman Distance',
    duration: '41:22',
    image: 'https://images.unsplash.com/photo-1535879335191-618713ec3e3f?w=400&q=80',
    author: 'GoPeaks Podcast',
  },
];

const sidebarVideos = [
  {
    title: '10 min Arms & Light Weights',
    duration: '10:00',
    author: 'Erik Jäger',
    category: 'Strength',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=200&q=80',
  },
  {
    title: '45 min Full Body Strength: HIIT',
    duration: '45:00',
    author: 'Rebecca Kennedy',
    category: 'Strength',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=200&q=80',
  },
  {
    title: '15 min Barre: Express',
    duration: '15:00',
    author: 'Hannah Corbin',
    category: 'Strength',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=200&q=80',
  },
  {
    title: '10 min Countdown to TB Core',
    duration: '10:00',
    author: 'Logan Aldridge',
    category: 'Strength',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&q=80',
  },
];

/* BREAKTHROUGH FEATURES DATA */
const breakthroughFeatures = [
  {
    title: 'Swivel screen for easy transitions',
    description: 'The 23.8" Full HD screen provides up to 360° of movement, so you can switch from cycling to strength, yoga, and more.',
    image: 'https://images.unsplash.com/photo-1760031670160-4da44e9596d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvb3IlMjBjeWNsaW5nJTIwYmlrZSUyMGVxdWlwbWVudCUyMHN0dWRpb3xlbnwxfHx8fDE3NzM3MjE4OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    hasVideo: false,
  },
  {
    title: 'Movement-tracking Camera',
    description: 'Powered by GoPeaks IQ for real-time form correction, rep tracking, and weight suggestions.',
    image: 'https://images.unsplash.com/photo-1762768771889-39edca398901?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHdhdGNoJTIwZml0bmVzcyUyMHRyYWNrZXIlMjB3ZWFyYWJsZXxlbnwxfHx8fDE3NzM3MjE4OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    hasVideo: true,
  },
  {
    title: 'Three-speed fan for optimal airflow',
    description: 'Stay cool with the integrated three-speed fan that adjusts as your workout heats up.',
    image: 'https://images.unsplash.com/photo-1771586791190-97ed536c54af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVhZG1pbGwlMjBtb2Rlcm4lMjBneW0lMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzczNzIxODkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    hasVideo: false,
  },
  {
    title: 'Auto-follow resistance control',
    description: 'The bike automatically adjusts resistance based on your instructor\'s cues for a seamless ride.',
    image: 'https://images.unsplash.com/photo-1600257898287-501569f93993?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMG1ldGVyJTIwY3ljbGluZyUyMGBlZGFscyUyMGNsb3NldXB8ZW58MXx8fHwxNzczNzIxODkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    hasVideo: false,
  },
  {
    title: 'Premium heart rate monitoring',
    description: 'Integrated chest strap connectivity for precise zone training and real-time metrics.',
    image: 'https://images.unsplash.com/photo-1609113160023-4e31f3765fd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFydCUyMHJhdGUlMjBtb25pdG9yJTIwY2hlc3QlMjBzdHJhcCUyMHNwb3J0fGVufDF8fHx8MTc3MzcyMTg5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    hasVideo: false,
  },
  {
    title: 'Immersive rowing experience',
    description: 'Full-body workout with dynamic resistance that syncs to your instructor\'s guidance.',
    image: 'https://images.unsplash.com/photo-1770513649465-2c60c8039806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb3dpbmclMjBtYWNoaW5lJTIwZml0bmVzcyUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzM3MjE4OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    hasVideo: false,
  },
];

/* CIRCULAR PROGRESS BUTTON
   Uses requestAnimationFrame + direct DOM strokeDashoffset update for smoothness
*/
function CircularPlayButton({ videoRef, paused, onToggle, size = 56 }) {
  const circleRef = useRef(null);
  const r = (size - 6) / 2;
  const circ = 2 * Math.PI * r;
  const currentOffset = useRef(circ);

  useEffect(() => {
    let raf;

    const update = () => {
      const v = videoRef?.current;
      if (v && v.duration && !isNaN(v.duration)) {
        const progress = Math.max(0, Math.min(1, v.currentTime / v.duration));
        const targetOffset = circ * (1 - progress);

        // lerp smoothing for buttery feel
        currentOffset.current += (targetOffset - currentOffset.current) * 0.15;

        if (circleRef.current) {
          circleRef.current.style.strokeDashoffset = currentOffset.current;
        }
      }
      raf = requestAnimationFrame(update);
    };

    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, [videoRef, circ]);

  return (
    <button
      onClick={onToggle}
      className="relative flex items-center justify-center transition-all duration-200 hover:scale-110"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        className="absolute inset-0"
        style={{ transform: 'rotate(-90deg)' }}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="3"
        />
        <circle
          ref={circleRef}
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ}
        />
      </svg>

      <div
        className="relative z-10 flex items-center justify-center rounded-full"
        style={{
          width: size - 14,
          height: size - 14,
          background: 'rgba(0,0,0,0.6)',
          boxShadow: '0 6px 20px rgba(0,0,0,0.35)',
        }}
      >
        {paused ? (
          <Play className="w-5 h-5 fill-white text-white ml-1" />
        ) : (
          <Pause className="w-5 h-5 fill-white text-white" />
        )}
      </div>
    </button>
  );
}

/* AUTHOR -> COACH LINK HELPER */
const authorCoachMap = {
  'Lê Kim Oanh': '/coaches/kim-oanh',
  'Nguyễn Văn Minh': '/coaches/minh-nguyen',
  'Trần Thị Lê': '/coaches/tran-le',
  'Phạm Minh Đức': '/coaches/pham-duc',
  'Hoàng Anh Tuấn': '/coaches/hoang-anh',
  'Nicholas Chase': '/coaches/nicholas-chase',
};
function getAuthorLink(author) {
  return authorCoachMap[author] || '/coaches';
}

/* HERO SECTION */
function HeroSection() {
  const [paused, setPaused] = useState(false);
  const videoRef = useRef(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const totalSlides = breakthroughFeatures.length;
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  const togglePause = () => {
    if (!videoRef.current) return;
    if (paused) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
    setPaused(!paused);
  };

  const scrollToCard = (index) => {
    const next = Math.max(0, Math.min(totalSlides - 1, index));
    setCarouselIndex(next);
    cardRefs.current[next]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  };

  const scrollCarousel = (dir) => {
    scrollToCard(dir === 'right' ? carouselIndex + 1 : carouselIndex - 1);
  };

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    const handleScroll = () => {
      const viewportCenter = el.scrollLeft + el.clientWidth / 2;
      let nearest = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(cardCenter - viewportCenter);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearest = index;
        }
      });

      setCarouselIndex(nearest);
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative pt-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-0">
        <div className="relative overflow-hidden rounded-2xl bg-black" style={{ aspectRatio: '16/7' }}>
          <video
            ref={videoRef}
            src="https://videos.pexels.com/video-files/3125907/3125907-hd_1920_1080_25fps.mp4"
            className="w-full h-full object-cover"
            loop
            autoPlay
            muted
            playsInline
          />
          <div className="absolute inset-0 bg-black/40" />

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-white mb-3 max-w-3xl leading-[1.08]">
              Experience the Cross Training Bike+
            </h1>
            <p className="text-sm md:text-base text-white/80 font-medium mb-2">
              Powered by GoPeaks IQ
            </p>
            <p className="text-sm md:text-base text-white/70 max-w-xl mb-6">
              Our most advanced Bike yet, for cardio and strength training tailored to you.
            </p>

            <button
              className="px-8 py-3 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:scale-105 hover:brightness-110 mb-5"
              style={{
                background: PRIMARY_BLUE,
                boxShadow: '0 10px 30px rgba(59,98,255,0.35)',
                transform: 'translateY(0)',
                transition: 'transform 180ms ease, box-shadow 180ms ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 16px 40px rgba(59,98,255,0.45)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(59,98,255,0.35)';
              }}
            >
              Shop Bike+
            </button>

            <p className="text-xs text-white/60 mb-1">
              As low as $2,695 or $224.58/mo at 0% APR¹ for 12 mos
            </p>
            <p className="text-xs text-white/50">
              GoPeaks All-Access Membership separate²
            </p>
          </div>

          <div className="absolute bottom-5 right-5">
            <CircularPlayButton
              videoRef={videoRef}
              paused={paused}
              onToggle={togglePause}
              size={48}
            />
          </div>
        </div>

        <div className="mt-6 border border-gray-200 rounded-xl py-4 px-6 flex items-center justify-center gap-2 text-sm text-gray-600">
          <span>Already have a Peloton Bike?</span>
          <a href="#" className="font-semibold text-gray-900 underline underline-offset-2 hover:text-[#3b62ff] transition-colors">
            See what's new with the Cross Training Series
          </a>
        </div>

        <div className="mt-14 mb-10">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
              Designed for breakthroughs
            </h2>
            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollCarousel('left')}
                disabled={carouselIndex === 0}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollCarousel('right')}
                disabled={carouselIndex >= totalSlides - 1}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="text-sm text-gray-400 ml-1">
                {carouselIndex + 1} of {totalSlides}
              </span>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory touch-pan-y pb-3"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', scrollPaddingLeft: '22%', scrollPaddingRight: '22%' }}
          >
            {breakthroughFeatures.map((feature, idx) => (
              <div
                key={idx}
                ref={(node) => {
                  cardRefs.current[idx] = node;
                }}
                className="snap-center shrink-0 group cursor-pointer transition-transform duration-300"
                style={{
                  width: 'clamp(280px, 56vw, 420px)',
                  transform: carouselIndex === idx ? 'scale(1)' : 'scale(0.95)',
                  opacity: carouselIndex === idx ? 1 : 0.74,
                }}
              >
                <div className="relative overflow-hidden rounded-xl bg-gray-100 mb-4" style={{ aspectRatio: '4/3' }}>
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {feature.hasVideo && (
                    <div className="absolute bottom-3 right-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{
                          background: 'rgba(0,0,0,0.5)',
                          backdropFilter: 'blur(10px)',
                        }}
                      >
                        <Pause className="w-4 h-4 fill-white text-white" />
                      </div>
                    </div>
                  )}
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-1.5 group-hover:text-[#3b62ff] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-center gap-2">
            {breakthroughFeatures.map((feature, idx) => (
              <button
                key={feature.title}
                type="button"
                aria-label={`Đi tới slide ${idx + 1}`}
                onClick={() => scrollToCard(idx)}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: carouselIndex === idx ? 28 : 8,
                  background: carouselIndex === idx ? '#3b62ff' : '#cbd5e1',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* CATEGORY TABS */
function CategoryTabs({ activeCategory, setActiveCategory }) {
  return (
    <section className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto py-6" style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
          {contentCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-6 py-2.5 text-sm font-semibold tracking-wide whitespace-nowrap transition-all duration-300 rounded-full ${isActive ? 'text-[#3b62ff] bg-[#3b62ff]/10' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* FEATURED ARTICLE */
function FeaturedArticle({ article }) {
  const [paused, setPaused] = useState(false);
  const videoRef = useRef(null);
  const TypeIcon = article.type === 'video' ? Video : article.type === 'podcast' ? Mic : BookOpen;

  const togglePause = (e) => {
    e?.stopPropagation();
    if (!videoRef.current) return;
    if (paused) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
    setPaused(!paused);
  };

  return (
    <Link to={`/knowledge/${article.id}`} className="relative group cursor-pointer overflow-hidden rounded-2xl bg-black block" style={{ aspectRatio: '21/9' }}>
      {article.type === 'video' ? (
        <video
          ref={videoRef}
          src="https://videos.pexels.com/video-files/3125907/3125907-hd_1920_1080_25fps.mp4"
          className="w-full h-full object-cover"
          loop
          muted
          playsInline
          autoPlay
        />
      ) : (
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/0" />

      <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full" style={{ background: PRIMARY_BLUE, color: 'white' }}>
            <TypeIcon className="w-3 h-3" />
            {article.type === 'video' ? 'Video' : article.type === 'podcast' ? 'Podcast' : 'Bài viết'}
          </span>
          <span className="text-xs text-white/60 uppercase tracking-wide">{article.category}</span>
          <span className="text-xs text-white/60">•</span>
          <span className="text-xs text-white/60">{article.readTime}</span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 max-w-3xl leading-tight">
          {article.title}
        </h2>
        <p className="text-base text-white/80 mb-6 max-w-2xl leading-relaxed">
          {article.excerpt}
        </p>

        <div className="flex items-center gap-4">
          <img src={article.authorImage} alt={article.author} className="w-10 h-10 rounded-full" />
          <div>
            <div className="text-sm font-semibold text-white">{article.author}</div>
            <div className="text-xs text-white/60">{article.date}</div>
          </div>
          <div className="ml-4 flex items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-white transition-colors">
            <span>Xem thêm</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>

        {article.type === 'video' && (
          <div className="absolute bottom-8 right-8" onClick={e => { e.stopPropagation(); e.preventDefault(); togglePause(); }}>
            <CircularPlayButton
              videoRef={videoRef}
              paused={paused}
              onToggle={togglePause}
              size={64}
            />
          </div>
        )}
      </div>
    </Link>
  );
}

/* ARTICLE CARD */
function ArticleCard({ article }) {
  const [paused, setPaused] = useState(false);
  const videoRef = useRef(null);
  const TypeIcon = article.type === 'video' ? Video : article.type === 'podcast' ? Mic : BookOpen;

  const togglePause = (e) => {
    e?.stopPropagation();
    if (!videoRef.current) return;
    if (paused) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
    setPaused(!paused);
  };

  return (
    <Link to={`/knowledge/${article.id}`} className="group cursor-pointer block">
      <div className="relative overflow-hidden rounded-xl bg-gray-100 mb-4" style={{ aspectRatio: '16/10' }}>
        {article.type === 'video' ? (
          <video
            ref={videoRef}
            src="https://videos.pexels.com/video-files/3125907/3125907-hd_1920_1080_25fps.mp4"
            className="w-full h-full object-cover"
            loop
            muted
            playsInline
            autoPlay
          />
        ) : (
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
        
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: 'rgba(0,0,0,0.7)', color: 'white', backdropFilter: 'blur(8px)' }}>
            <TypeIcon className="w-3 h-3" />
            {article.type === 'video' ? 'Video' : article.type === 'podcast' ? 'Podcast' : 'Article'}
          </span>
        </div>

        {article.type === 'video' && (
          <div className="absolute bottom-3 right-3">
            <CircularPlayButton
              videoRef={videoRef}
              paused={paused}
              onToggle={togglePause}
              size={48}
            />
          </div>
        )}

        <div className="absolute top-3 right-3">
          <span className="text-xs font-medium px-2.5 py-1 rounded-full" style={{ background: 'rgba(255,255,255,0.9)', color: PRIMARY_BLUE }}>
            {article.difficulty}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-2 text-xs text-gray-400">
        <span className="uppercase">{article.category}</span>
        <span>•</span>
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {article.readTime}
        </span>
      </div>

      <h3 className="text-lg font-bold mb-2 text-gray-900 line-clamp-2 group-hover:text-[#3b62ff] transition-colors duration-200">
        {article.title}
      </h3>

      <p className="text-sm text-gray-600 line-clamp-2 mb-3 leading-relaxed">
        {article.excerpt}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {article.tags.map((tag, idx) => (
          <span key={idx} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <img src={article.authorImage} alt={article.author} className="w-8 h-8 rounded-full" />
        <div>
          <div className="text-xs font-medium text-gray-900">{article.author}</div>
          <div className="text-xs text-gray-400">{article.date}</div>
        </div>
      </div>
    </Link>
  );
}

/* ARTICLES GRID */
function ArticlesGrid({ activeCategory }) {
  const filteredArticles = articles.filter((article) => {
    if (activeCategory === 'latest') return true;
    return article.category === activeCategory;
  });

  const featured = filteredArticles.find((a) => a.featured) || filteredArticles[0];
  const rest = filteredArticles.filter((a) => a.id !== featured.id);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14">
          <FeaturedArticle article={featured} />
        </div>

        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900">Bài viết mới nhất</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rest.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* PODCASTS SECTION */
function PodcastsSection() {
  return (
    <section className="py-24 bg-[#111214]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
            There's no wrong way to train
          </h2>
          <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto">
            From expert-led coaching to deep-dive podcasts, there's a learning style for everyone.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          <div className="group relative overflow-hidden rounded-2xl cursor-pointer" style={{ aspectRatio: '4/3' }}>
            <img
              src="https://images.unsplash.com/photo-1712932115370-4f9d354ced6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2RjYXN0JTIwc3R1ZGlvJTIwbWljcm9waG9uZSUyMGRhcmt8ZW58MXx8fHwxNzczNzIxNzUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Podcast Studio"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

            <div className="absolute top-6 left-6 flex flex-wrap gap-3 max-w-[260px]">
              {['🎙️', '🏋️', '🚴', '🏊', '🏃'].map((emoji, i) => (
                <div
                  key={i}
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-xl"
                  style={{
                    background: 'rgba(255,255,255,0.12)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.15)',
                  }}
                >
                  {emoji}
                </div>
              ))}
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                Listen to expert insights on training and performance
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed max-w-md">
                Tune in to GoPeaks Podcast featuring Dr. Stephen Seiler, pro coaches, and top athletes sharing science-backed strategies.
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl cursor-pointer" style={{ aspectRatio: '4/3' }}>
            <img
              src="https://images.unsplash.com/photo-1627301021815-3a04366c7d07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWNsaW5nJTIwdmlydHVhbCUyMHRyYWluaW5nJTIwc2NyZWVufGVufDF8fHx8MTc3MzcyMTc1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Virtual Training"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                Make time fly and get transported to virtual worlds
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed max-w-md">
                Mix up your workouts and lose yourself in data-driven training. Beat your past records and see how you stack up against your peers.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          <div className="flex-1 min-w-0">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] uppercase mb-2" style={{ color: PRIMARY_BLUE }}>
                  Podcast Episodes
                </p>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                  GoPeaks Podcast
                </h2>
              </div>
              <Link to="/knowledge" className="hidden sm:flex items-center gap-2 text-sm font-semibold text-gray-400 transition-colors duration-200 hover:text-white">
                <span>Xem tất cả</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {podcasts.map((podcast, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-xl bg-gray-800 mb-4" style={{ aspectRatio: '1/1' }}>
                    <img
                      src={podcast.image}
                      alt={podcast.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-300 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110" style={{ background: PRIMARY_BLUE }}>
                        <Play className="w-6 h-6 text-white fill-white ml-1" />
                      </div>
                    </div>
                    
                    <div className="absolute bottom-4 left-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: 'rgba(0,0,0,0.7)', color: 'white', backdropFilter: 'blur(8px)' }}>
                        <Mic className="w-3 h-3" />
                        {podcast.duration}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-white mb-1 group-hover:text-[#3b62ff] transition-colors duration-200">
                    {podcast.title}
                  </h3>
                  <p className="text-sm text-gray-500">{podcast.author}</p>
                </div>
              ))}
            </div>
            
            <Link to="/knowledge" className="sm:hidden mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200 text-[#3b62ff]">
              <span>Xem tất cả podcast</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:w-[320px] xl:w-[380px] shrink-0">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">
                Videos
              </h3>
              <Link to="/knowledge" className="text-sm text-gray-500 hover:text-white transition-colors">
                Xem thêm
              </Link>
            </div>
            
            <div className="flex flex-col gap-4 max-h-[600px] overflow-y-auto pr-2" style={{ scrollbarWidth: 'thin' }}>
              {sidebarVideos.map((video, idx) => (
                <div key={idx} className="group flex gap-4 items-center cursor-pointer p-2 -mx-2 rounded-xl hover:bg-white/5 transition-colors">
                  <div className="relative w-32 h-20 shrink-0 rounded-lg overflow-hidden bg-gray-800">
                    <img src={video.image} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                    </div>
                    <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-black/70 text-white">
                      {video.duration}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-white line-clamp-2 leading-tight group-hover:text-[#3b62ff] transition-colors mb-1">
                      {video.title}
                    </h4>
                    <p className="text-[11px] text-gray-500 truncate">
                      {video.author} • {video.category}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-gray-300 transition-colors shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* NEWSLETTER CTA
   change: keep overlay ~30% black, add top + bottom gradient bands
   top gradient fades into previous section color (#111214)
   bottom gradient fades into footer (same dark tone)
*/
function NewsletterCTA() {
  return (
    <section className="relative py-24 bg-black text-white overflow-hidden">
      {/* Background video and subtle overlay */}
      <div className="absolute inset-0 z-0">
        <video
          src="https://videos.pexels.com/video-files/3125907/3125907-hd_1920_1080_25fps.mp4"
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* light 30% black overlay to keep video visible but dimmed */}
        <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.30)' }} />

        {/* TOP gradient band - fade from previous section color (#111214) down to transparent */}
        <div
          className="absolute top-0 left-0 right-0 pointer-events-none"
          style={{
            height: 160,
            zIndex: 5,
            background: 'linear-gradient(180deg, rgba(17,18,20,1) 0%, rgba(17,18,20,0.8) 30%, rgba(0,0,0,0) 100%)',
          }}
        />

        {/* BOTTOM gradient band - fade from transparent down to section/footer dark */}
        <div
          className="absolute bottom-0 left-0 right-0 pointer-events-none"
          style={{
            height: 160,
            zIndex: 5,
            background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(17,18,20,0.85) 70%, rgba(17,18,20,1) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-xs font-semibold tracking-[0.22em] uppercase mb-4 opacity-50">
          GoPeaks Newsletter
        </p>
        <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
          Nhận kiến thức mới<br />mỗi tuần
        </h2>
        <p className="text-base mb-8 opacity-70 max-w-2xl mx-auto">
          Đăng ký nhận bài viết, podcast và video mới nhất về training, nutrition và performance từ các chuyên gia hàng đầu.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Email của bạn"
            className="flex-1 px-5 py-3.5 rounded-full text-sm text-white outline-none transition-all duration-200 placeholder-white/50"
            style={{
              background: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.25)',
            }}
          />
          <button className="px-7 py-3.5 rounded-full text-sm font-semibold text-white whitespace-nowrap transition-all duration-200 hover:scale-[1.03]" style={{ background: PRIMARY_BLUE }}>
            Đăng ký
          </button>
        </div>

        <p className="text-xs mt-5 opacity-40">
          Miễn phí • Không spam • Hủy bất cứ lúc nào
        </p>
      </div>
    </section>
  );
}

/* MAIN PAGE */
export default function Knowledge() {
  const [activeCategory, setActiveCategory] = useState('latest');

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      <Navigation />
      <main>
        <HeroSection />
        <CategoryTabs activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        <ArticlesGrid activeCategory={activeCategory} />
        <ClassesPodcastSection />
        <NewsletterCTA />
      </main>
      <Footer />
      <ChatBubble />

      <style>{`
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; }
        ::-webkit-scrollbar-thumb { background: #888; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #555; }
        ::-webkit-scrollbar { display: auto; }
      `}</style>
    </div>
  );
}