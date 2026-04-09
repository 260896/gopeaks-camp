import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { ChatBubble } from '../components/ChatBubble';
import { Link } from 'react-router';
import { ChevronLeft, ChevronRight, Pause, Play, ArrowRight, Check, Star, Users, Award, Zap } from 'lucide-react';
import { useState, useRef, useEffect, useCallback } from 'react';

/* ─── BRAND ──────────────────────────────────────────────────────
   Peloton-inspired: black / white dominant
   Highlight: #3b62ff
   No cyan (#04EDF7 removed)
─────────────────────────────────────────────────────────────────*/

/* ─── DATA ───────────────────────────────────────────────────── */
const serviceCategories = [
  { id: 'all', label: 'Tất cả' },
  { id: 'coaching', label: 'Coaching' },
  { id: 'analysis', label: 'Analysis' },
  { id: 'nutrition', label: 'Nutrition' },
  { id: 'strategy', label: 'Strategy' },
  { id: 'recovery', label: 'Recovery' },
];

const breakthroughFeatures = [
  {
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    tag: '1-on-1',
    title: 'Huấn luyện cá nhân',
    description: 'Được ghép đôi với huấn luyện viên chuyên nghiệp phù hợp với mục tiêu của bạn.',
  },
  {
    image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&q=80',
    tag: 'Analytics',
    title: 'Phân tích dữ liệu',
    description: 'Công nghệ tiên tiến theo dõi và phân tích mọi chỉ số hiệu suất.',
  },
  {
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80',
    tag: 'Nutrition',
    title: 'Kế hoạch dinh dưỡng',
    description: 'Thực đơn được thiết kế riêng dựa trên nhu cầu năng lượng.',
  },
];

const serviceFeatures = [
  {
    id: 0,
    label: 'Huấn luyện cá nhân',
    shortLabel: 'Coaching',
    headline: 'Huấn luyện viên cho riêng bạn.',
    description: 'Được ghép đôi với huấn luyện viên chuyên nghiệp, điều chỉnh kế hoạch theo sát mục tiêu và khả năng của bạn.',
    statValue: '1:1',
    statLabel: 'tỷ lệ huấn luyện',
    video: 'https://videos.pexels.com/video-files/3125907/3125907-hd_1920_1080_25fps.mp4',
  },
  {
    id: 1,
    label: 'Phân tích dữ liệu',
    shortLabel: 'Analytics',
    headline: 'Dữ liệu giúp bạn hiểu.',
    description: 'Dashboard chi tiết với hơn 30 chỉ số sinh học, giúp bạn nắm bắt mọi tiến triển và điều chỉnh kịp thời.',
    statValue: '30+',
    statLabel: 'chỉ số theo dõi',
    video: 'https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080_25fps.mp4',
  },
  {
    id: 2,
    label: 'Tư vấn dinh dưỡng',
    shortLabel: 'Nutrition',
    headline: 'Ăn đúng, tập đúng.',
    description: 'Kế hoạch dinh dưỡng được thiết kế riêng, đồng bộ hoàn hảo với lịch tập luyện để tối đa hóa kết quả.',
    statValue: '100%',
    statLabel: 'cá nhân hóa',
    video: 'https://videos.pexels.com/video-files/1550081/1550081-hd_1920_1080_25fps.mp4',
  },
  {
    id: 3,
    label: 'Chiến lược thi đấu',
    shortLabel: 'Strategy',
    headline: 'Kế hoạch cho chiến thắng.',
    description: 'Lập chiến lược chi tiết cho từng cuộc đua, từ pacing đến nutrition, recovery và mental preparation.',
    statValue: 'Pro',
    statLabel: 'chiến thuật',
    video: 'https://videos.pexels.com/video-files/857195/857195-hd_1920_1080_25fps.mp4',
  },
  {
    id: 4,
    label: 'Phục hồi & Recovery',
    shortLabel: 'Recovery',
    headline: 'Nghỉ ngơi đúng cách.',
    description: 'Chương trình phục hồi khoa học với massage, stretching và sleep optimization cho hiệu suất tối đa.',
    statValue: '24/7',
    statLabel: 'hỗ trợ',
    video: 'https://videos.pexels.com/video-files/4065912/4065912-hd_1920_1080_25fps.mp4',
  },
  {
    id: 5,
    label: 'Tư vấn tâm lý',
    shortLabel: 'Mental',
    headline: 'Sức mạnh từ bên trong.',
    description: 'Mental coaching giúp bạn vượt qua rào cản tâm lý, xây dựng mindset chiến thắng và kiểm soát áp lực thi đấu.',
    statValue: '∞',
    statLabel: 'tiềm năng',
    video: 'https://videos.pexels.com/video-files/3125907/3125907-hd_1920_1080_25fps.mp4',
  },
];

const services = [
  { 
    title: 'Personal Coaching Premium', 
    coach: 'Nguyễn Văn An', 
    type: '1-on-1 Coaching', 
    sessions: '12 sessions/tháng',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&q=80' 
  },
  { 
    title: 'Data Analysis Pro', 
    coach: 'Trần Thị Bình', 
    type: 'Analytics', 
    sessions: 'Weekly reports',
    image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=200&q=80' 
  },
  { 
    title: 'Nutrition Planning', 
    coach: 'Lê Văn Cường', 
    type: 'Nutrition', 
    sessions: 'Custom meal plans',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=200&q=80' 
  },
  { 
    title: 'Race Strategy Consulting', 
    coach: 'Phạm Thị Dung', 
    type: 'Strategy', 
    sessions: 'Event planning',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&q=80' 
  },
];

const pricingTiers = [
  {
    name: 'Starter',
    price: '2.5M',
    period: '/tháng',
    description: 'Hoàn hảo để bắt đầu hành trình',
    features: [
      'Huấn luyện viên cá nhân',
      '4 sessions/tháng',
      'Phân tích cơ bản',
      'Chat support',
    ],
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '5.0M',
    period: '/tháng',
    description: 'Cho vận động viên nghiêm túc',
    features: [
      'Mọi thứ trong Starter',
      '12 sessions/tháng',
      'Phân tích nâng cao',
      'Tư vấn dinh dưỡng',
      'Video call 24/7',
    ],
    highlighted: true,
  },
  {
    name: 'Elite',
    price: '10M',
    period: '/tháng',
    description: 'Dành cho vận động viên chuyên nghiệp',
    features: [
      'Mọi thứ trong Pro',
      'Không giới hạn sessions',
      'Team chuyên gia riêng',
      'Chiến lược thi đấu',
      'Phục hồi & recovery',
      'Mental coaching',
    ],
    highlighted: false,
  },
];

/* ─── CIRCULAR PROGRESS BUTTON ───────────────────────────────── */
function CircularPlayButton({ videoRef, paused, onToggle, size = 44 }) {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const tick = () => {
      const v = videoRef.current;
      if (v && v.duration && !isNaN(v.duration)) {
        setProgress(v.currentTime / v.duration);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [videoRef]);

  const r = (size - 4) / 2;
  const circ = 2 * Math.PI * r;
  const dash = circ * progress;

  return (
    <button
      onClick={onToggle}
      className="relative flex items-center justify-center transition-transform duration-200 hover:scale-110"
      style={{ width: size, height: size }}
    >
      <svg
        width={size} height={size}
        className="absolute inset-0"
        style={{ transform: 'rotate(-90deg)' }}
      >
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="2"
        />
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none"
          stroke="#3b62ff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ - dash}`}
          style={{ transition: 'stroke-dasharray 0.1s linear' }}
        />
      </svg>

      <div
        className="relative z-10 flex items-center justify-center rounded-full"
        style={{
          width: size - 10,
          height: size - 10,
          background: 'rgba(255,255,255,0.12)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.20)',
        }}
      >
        {paused
          ? <Play style={{ width: 12, height: 12, fill: 'white', color: 'white', marginLeft: 2 }} />
          : <Pause style={{ width: 12, height: 12, fill: 'white', color: 'white' }} />}
      </div>
    </button>
  );
}

/* ─── HERO ───────────────────────────────────────────────────── */
function HeroSection() {
  const [paused, setPaused] = useState(false);
  const videoRef = useRef(null);

  const togglePause = () => {
    if (!videoRef.current) return;
    if (paused) { videoRef.current.play(); setPaused(false); }
    else { videoRef.current.pause(); setPaused(true); }
  };

  return (
    <section className="pt-28 pb-16 bg-[#F1F1F1]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative rounded-[2rem] overflow-hidden bg-black shadow-2xl">
          <video ref={videoRef} autoPlay loop muted playsInline className="w-full object-cover" style={{ aspectRatio: '16/9' }}>
            <source src="https://res.cloudinary.com/dxai5ztql/video/upload/v1773331380/001_HP-HERO-Desktop_us-ca_1400x837_06_1mb-H264_v9_wljecv.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.15) 50%, transparent 100%)' }} />

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-white/50 mb-4">Được hỗ trợ bởi GoPeaks IQ</p>
            <h1 className="text-3xl md:text-5xl lg:text-[3.8rem] text-white mb-5 leading-[1.05] font-bold tracking-tight max-w-3xl">
              Dịch vụ toàn diện<br />
              <span className="text-white/40">cho vận động viên</span>
            </h1>
            <p className="text-sm md:text-base mb-8 max-w-md leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Từ huấn luyện cá nhân đến phân tích dữ liệu, chúng tôi có mọi thứ bạn cần để đạt mục tiêu.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <Link
                to="/contact"
                className="group px-8 py-3.5 text-white text-sm font-semibold rounded-full flex items-center gap-2 transition-all duration-300 hover:scale-[1.04]"
                style={{ background: '#3b62ff' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#2a4fe0'; e.currentTarget.style.boxShadow = '0 0 32px rgba(59,98,255,0.55)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#3b62ff'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                Tư vấn ngay
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link to="/programs" className="px-8 py-3.5 text-white text-sm font-medium rounded-full border transition-all duration-300 hover:scale-[1.02]"
                style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.20)', backdropFilter: 'blur(12px)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.16)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}>
                Xem bảng giá
              </Link>
            </div>
            <p className="text-xs mt-5" style={{ color: 'rgba(255,255,255,0.28)' }}>
              Chỉ từ 2.5 triệu/tháng · 0% lãi suất · Hủy bất cứ lúc nào
            </p>
          </div>

          <div className="absolute bottom-5 right-5">
            <CircularPlayButton videoRef={videoRef} paused={paused} onToggle={togglePause} size={44} />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
          {['Huấn luyện 1-1', 'Phân tích chuyên sâu', 'Hỗ trợ 24/7', 'Đảm bảo kết quả'].map((item) => (
            <span key={item} className="flex items-center gap-1.5 text-xs text-gray-500">
              <Check className="w-3.5 h-3.5" style={{ color: '#3b62ff' }} />{item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── NOTICE BAR ─────────────────────────────────────────────── */
function NoticeBar() {
  return (
    <div className="py-4 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-sm text-gray-600">
          Đã có dịch vụ GoPeaks?{' '}
          <Link to="/services"
            className="font-semibold relative inline-block"
            style={{ color: '#3b62ff' }}
            onMouseEnter={e => { e.currentTarget.style.color = '#6b8aff'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#3b62ff'; }}>
            Xem dịch vụ mới với GoPeaks Pro →
          </Link>
        </p>
      </div>
    </div>
  );
}

/* ─── BREAKTHROUGH ───────────────────────────────────────────── */
function BreakthroughSection() {
  const [current, setCurrent] = useState(0);
  const total = breakthroughFeatures.length;

  return (
    <section className="py-20 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase mb-2" style={{ color: '#3b62ff' }}>Nổi bật</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
              Dịch vụ thiết kế<br />để thành công
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm tabular-nums text-gray-400">{current + 1} / {total}</span>
            <button onClick={() => setCurrent((c) => Math.max(0, c - 1))} disabled={current === 0}
              className="w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-25 disabled:cursor-not-allowed transition-all duration-200 hover:scale-110"
              style={{ border: '1px solid #e5e7eb', color: '#6b7280' }}
              onMouseEnter={e => { if (!e.currentTarget.disabled) { e.currentTarget.style.borderColor = '#3b62ff'; e.currentTarget.style.color = '#3b62ff'; } }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.color = '#6b7280'; }}>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={() => setCurrent((c) => Math.min(total - 1, c + 1))} disabled={current === total - 1}
              className="w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-25 disabled:cursor-not-allowed transition-all duration-200 hover:scale-110"
              style={{ border: '1px solid #e5e7eb', color: '#6b7280' }}
              onMouseEnter={e => { if (!e.currentTarget.disabled) { e.currentTarget.style.borderColor = '#3b62ff'; e.currentTarget.style.color = '#3b62ff'; } }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.color = '#6b7280'; }}>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {breakthroughFeatures.map((feature, index) => (
            <div key={index} className="group cursor-pointer" onClick={() => setCurrent(index)}>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-gray-100">
                <img src={feature.image} alt={feature.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.06]" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/12 transition-all duration-500" />
                <span className="absolute top-3 left-3 text-xs font-semibold text-white px-2.5 py-1 rounded-full"
                  style={{ background: 'rgba(0,0,0,0.42)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}>
                  {feature.tag}
                </span>
                <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg"
                  style={{ background: '#3b62ff' }}>
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1.5 transition-colors duration-200 group-hover:text-[#3b62ff]">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── MEET GOPEAKS SERVICES ──────────────────────────────────── */
function MeetGoPeaksSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [paused, setPaused] = useState(false);
  const videoRefs = useRef({});
  const tabRefs = useRef([]);
  const underlineRef = useRef(null);
  const current = serviceFeatures[activeTab];

  useEffect(() => {
    const el = tabRefs.current[activeTab];
    const underline = underlineRef.current;
    if (!el || !underline) return;
    underline.style.left = el.offsetLeft + 'px';
    underline.style.width = el.offsetWidth + 'px';
  }, [activeTab]);

  useEffect(() => {
    serviceFeatures.forEach((_, i) => {
      const v = videoRefs.current[i];
      if (!v) return;
      if (i === activeTab && !paused) v.play().catch(() => {});
      else v.pause();
    });
  }, [activeTab, paused]);

  const handleTabChange = useCallback((idx) => {
    if (idx === activeTab) return;
    setActiveTab(idx);
    setAnimKey((k) => k + 1);
    setPaused(false);
  }, [activeTab]);

  const togglePause = () => {
    const v = videoRefs.current[activeTab];
    if (!v) return;
    if (paused) { v.play().catch(() => {}); setPaused(false); }
    else { v.pause(); setPaused(true); }
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14 max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase mb-3" style={{ color: '#3b62ff' }}>
            GoPeaks Services
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.05] mb-4 text-gray-900">
            Gặp gỡ dịch vụ<br />
            <span className="text-gray-300">GoPeaks.</span>
          </h2>
          <p className="text-base leading-relaxed text-gray-500">
            Dịch vụ và hỗ trợ được tạo riêng cho bạn — mỗi ngày, mỗi buổi tập.
          </p>
        </div>

        <div className="relative mb-10 border-b border-gray-200">
          <div className="flex gap-0 overflow-x-auto" style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
            {serviceFeatures.map((f, i) => (
              <button
                key={f.id}
                ref={(el) => (tabRefs.current[i] = el)}
                onClick={() => handleTabChange(i)}
                className="relative px-4 md:px-5 py-3.5 text-sm font-medium whitespace-nowrap outline-none select-none transition-colors duration-300"
                style={{ color: activeTab === i ? '#111' : '#9ca3af' }}
                onMouseEnter={e => { if (activeTab !== i) e.currentTarget.style.color = '#374151'; }}
                onMouseLeave={e => { if (activeTab !== i) e.currentTarget.style.color = '#9ca3af'; }}
              >
                <span className="hidden md:inline">{f.label}</span>
                <span className="md:hidden">{f.shortLabel}</span>
              </button>
            ))}
          </div>
          <span
            ref={underlineRef}
            className="absolute bottom-0 h-[2px] rounded-full"
            style={{
              background: '#3b62ff',
              transition: 'left 0.5s cubic-bezier(0.25,1,0.5,1), width 0.5s cubic-bezier(0.25,1,0.5,1)',
            }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div className="order-2 lg:order-1">
            <h3
              key={animKey + '-h'}
              className="text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight mb-5 anim-fadeslide text-gray-900"
              style={{ whiteSpace: 'pre-line' }}
            >
              {current.headline}
            </h3>
            <p
              key={animKey + '-p'}
              className="text-base leading-relaxed mb-10 max-w-sm anim-fadeslide text-gray-500"
              style={{ animationDelay: '55ms' }}
            >
              {current.description}
            </p>

            <div
              key={animKey + '-s'}
              className="flex items-center gap-5 mb-10 anim-fadeslide"
              style={{ animationDelay: '95ms' }}
            >
              <span
                className="font-black tabular-nums leading-none"
                style={{
                  fontSize: 'clamp(3rem, 6vw, 4.2rem)',
                  color: '#3b62ff',
                  textShadow: '0 0 40px rgba(59,98,255,0.4)',
                }}
              >
                {current.statValue}
              </span>
              <div className="w-px h-10 flex-shrink-0 bg-gray-200" />
              <span className="text-sm font-medium leading-snug text-gray-400" style={{ maxWidth: '130px' }}>
                {current.statLabel}
              </span>
            </div>

            <button
              className="group flex items-center gap-2 text-sm font-semibold transition-colors duration-300 text-gray-900"
              onMouseEnter={e => { e.currentTarget.style.color = '#3b62ff'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#111'; }}
            >
              <span className="relative" style={{ paddingBottom: '1px' }}>
                Khám phá dịch vụ
                <span
                  className="absolute bottom-0 left-0 h-px transition-all duration-300 group-hover:w-full"
                  style={{ background: '#3b62ff', width: '0%' }}
                />
              </span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <div className="flex gap-2 mt-10 lg:hidden">
              {serviceFeatures.map((_, i) => (
                <button
                  key={i}
                  onClick={() => handleTabChange(i)}
                  className="h-1 rounded-full transition-all duration-300"
                  style={{
                    width: activeTab === i ? '24px' : '6px',
                    background: activeTab === i ? '#3b62ff' : '#d1d5db',
                  }}
                />
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div
              className="relative overflow-hidden rounded-2xl shadow-2xl"
              style={{ aspectRatio: '16/10', background: '#111' }}
            >
              {serviceFeatures.map((f, i) => (
                <video
                  key={f.id}
                  ref={(el) => { videoRefs.current[i] = el; }}
                  src={f.video}
                  muted
                  loop
                  playsInline
                  preload="auto"
                  autoPlay={i === 0}
                  onCanPlay={() => {
                    const v = videoRefs.current[i];
                    if (!v) return;
                    if (i === activeTab && !paused) {
                      v.play().catch(() => {});
                    }
                  }}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{
                    opacity: activeTab === i ? 1 : 0,
                    zIndex: activeTab === i ? 2 : 1,
                    transition: 'opacity 0.65s ease',
                  }}
                />
              ))}

              <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.60) 0%, transparent 55%)' }}
              />

              <div className="absolute top-4 right-4 z-20">
                <span
                  key={activeTab}
                  className="inline-block text-xs font-semibold px-3 py-1.5 rounded-full anim-scale-in"
                  style={{
                    background: 'rgba(59,98,255,0.18)',
                    color: '#3b62ff',
                    border: '1px solid rgba(59,98,255,0.40)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  {current.shortLabel}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ background: '#3b62ff' }}
                  />
                  <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.45)' }}>
                    Live Preview
                  </span>
                </div>

                <VideoProgressButton
                  videoIndex={activeTab}
                  videoRefs={videoRefs}
                  paused={paused}
                  onToggle={togglePause}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-3">
              {['Chuyên gia hàng đầu', 'Tùy chỉnh 100%', 'Kết quả đảm bảo'].map((pill) => (
                <span
                  key={pill}
                  className="text-xs rounded-full px-3 py-1.5 cursor-default select-none transition-all duration-200 text-gray-400 border border-gray-200"
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#3b62ff'; e.currentTarget.style.color = '#3b62ff'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.color = '#9ca3af'; }}
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-[1.03]"
            style={{ border: '1.5px solid #111', color: '#111' }}
            onMouseEnter={e => {
              e.currentTarget.style.background = '#3b62ff';
              e.currentTarget.style.borderColor = '#3b62ff';
              e.currentTarget.style.color = 'white';
              e.currentTarget.style.boxShadow = '0 4px 24px rgba(59,98,255,0.35)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.borderColor = '#111';
              e.currentTarget.style.color = '#111';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Khám phá GoPeaks Services
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── VIDEO PROGRESS BUTTON ────────────────────────────────────*/
function VideoProgressButton({ videoIndex, videoRefs, paused, onToggle }) {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(null);
  const SIZE = 44;
  const r = (SIZE - 4) / 2;
  const circ = 2 * Math.PI * r;

  useEffect(() => {
    const tick = () => {
      const v = videoRefs.current[videoIndex];
      if (v && v.duration && !isNaN(v.duration)) {
        setProgress(v.currentTime / v.duration);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [videoIndex, videoRefs]);

  const dash = circ * progress;

  return (
    <button
      onClick={onToggle}
      className="relative flex items-center justify-center transition-transform duration-200 hover:scale-110"
      style={{ width: SIZE, height: SIZE }}
    >
      <svg
        width={SIZE} height={SIZE}
        className="absolute inset-0"
        style={{ transform: 'rotate(-90deg)' }}
      >
        <circle
          cx={SIZE / 2} cy={SIZE / 2} r={r}
          fill="none"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="2"
        />
        <circle
          cx={SIZE / 2} cy={SIZE / 2} r={r}
          fill="none"
          stroke="#3b62ff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
        />
      </svg>

      <div
        className="relative z-10 flex items-center justify-center rounded-full"
        style={{
          width: SIZE - 10,
          height: SIZE - 10,
          background: 'rgba(255,255,255,0.10)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.18)',
        }}
      >
        {paused
          ? <Play style={{ width: 11, height: 11, fill: 'white', color: 'white', marginLeft: 2 }} />
          : <Pause style={{ width: 11, height: 11, fill: 'white', color: 'white' }} />}
      </div>
    </button>
  );
}

/* ─── SERVICES SECTION ───────────────────────────────────────── */
function ServicesSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredService, setHoveredService] = useState(null);

  return (
    <section className="py-24" style={{ background: 'linear-gradient(to bottom, #000 0%, #0a0a0a 100%)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase mb-3" style={{ color: '#3b62ff' }}>Danh mục dịch vụ</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 leading-[1.05] text-white">
            Dịch vụ mang lại kết quả.
          </h2>
          <p className="text-xl md:text-2xl font-bold mb-6" style={{ color: 'rgba(255,255,255,0.35)' }}>
            Chuyên gia truyền cảm hứng.
          </p>
          <p className="text-sm max-w-2xl mx-auto leading-relaxed" style={{ color: 'rgba(255,255,255,0.50)' }}>
            Với đội ngũ chuyên gia hàng đầu, dịch vụ cho mọi nhu cầu — thành công là điều chắc chắn.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-14">
          {serviceCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300"
              style={{
                background: selectedCategory === cat.id ? '#3b62ff' : 'rgba(255,255,255,0.06)',
                color: selectedCategory === cat.id ? 'white' : 'rgba(255,255,255,0.55)',
                transform: selectedCategory === cat.id ? 'scale(1.06)' : 'scale(1)',
                boxShadow: selectedCategory === cat.id ? '0 0 32px rgba(59,98,255,0.50)' : 'none',
                border: selectedCategory === cat.id ? '1px solid rgba(59,98,255,0.30)' : '1px solid rgba(255,255,255,0.08)',
              }}
              onMouseEnter={e => {
                if (selectedCategory !== cat.id) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.10)';
                  e.currentTarget.style.color = 'rgba(255,255,255,0.85)';
                }
              }}
              onMouseLeave={e => {
                if (selectedCategory !== cat.id) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                  e.currentTarget.style.color = 'rgba(255,255,255,0.55)';
                }
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 relative rounded-2xl overflow-hidden group cursor-pointer" style={{ aspectRatio: '16/9' }}>
            <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80" alt="Service preview"
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.05]" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.25) 50%, transparent 100%)' }} />
            
            <div className="absolute top-5 left-5">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full"
                style={{ 
                  background: 'rgba(59,98,255,0.25)',
                  color: '#3b62ff',
                  border: '1px solid rgba(59,98,255,0.40)',
                  backdropFilter: 'blur(12px)'
                }}>
                Phổ biến nhất
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-3xl font-bold text-white mb-2">Personal Coaching Premium</h3>
              <div className="flex items-center gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>
                <span>Nguyễn Văn An</span>
                <span>·</span>
                <span className="px-2 py-0.5 rounded-full" style={{ background: 'rgba(59,98,255,0.20)', color: '#6b8aff' }}>1-on-1</span>
                <span>·</span>
                <span>12 sessions/tháng</span>
              </div>
            </div>
            
            <div className="absolute top-5 right-5 w-11 h-11 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
              style={{ background: '#3b62ff', boxShadow: '0 8px 24px rgba(59,98,255,0.40)' }}>
              <ArrowRight className="w-5 h-5 text-white" />
            </div>
          </div>

          <div className="flex flex-col rounded-2xl p-5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Dịch vụ</h3>
              <Link to="/services" className="text-xs font-medium transition-colors duration-200 flex items-center gap-1"
                style={{ color: '#3b62ff' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#6b8aff'; }}
                onMouseLeave={e => { e.currentTarget.style.color = '#3b62ff'; }}>
                Xem tất cả
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-2 flex-1">
              {services.map((service, index) => (
                <div
                  key={index}
                  onMouseEnter={() => setHoveredService(index)}
                  onMouseLeave={() => setHoveredService(null)}
                  className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200"
                  style={{
                    background: hoveredService === index ? 'rgba(59,98,255,0.18)' : 'rgba(255,255,255,0.04)',
                    border: hoveredService === index ? '1px solid rgba(59,98,255,0.35)' : '1px solid transparent',
                    transform: hoveredService === index ? 'translateX(4px)' : 'translateX(0)',
                  }}
                >
                  <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                    <img src={service.image} alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-300"
                      style={{ transform: hoveredService === index ? 'scale(1.1)' : 'scale(1)' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-white truncate">{service.title}</div>
                    <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.45)' }}>{service.coach} · {service.sessions}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 flex-shrink-0 transition-all duration-200"
                    style={{ color: hoveredService === index ? '#3b62ff' : 'rgba(255,255,255,0.20)' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── PRICING SECTION ──────────────────────────────────────────*/
function PricingSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase mb-3" style={{ color: '#3b62ff' }}>Bảng giá</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 leading-[1.05] text-gray-900">
            Chọn gói phù hợp với bạn
          </h2>
          <p className="text-base text-gray-500 max-w-2xl mx-auto">
            Linh hoạt, minh bạch và không ràng buộc. Hủy bất cứ lúc nào.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pricingTiers.map((tier, index) => (
            <Link
              key={index}
              to="/contact"
              aria-label={`Chọn gói ${tier.name}`}
              className="group glass-card rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b62ff]/60"
              style={{
                background: tier.highlighted ? 'linear-gradient(135deg, #3b62ff 0%, #2a4fe0 100%)' : undefined,
                border: tier.highlighted ? '1px solid rgba(59,98,255,0.25)' : undefined,
                boxShadow: tier.highlighted ? '0 18px 42px rgba(59,98,255,0.26)' : undefined,
                color: tier.highlighted ? 'white' : '#111',
                transform: tier.highlighted ? 'scale(1.05)' : 'scale(1)',
              }}
            >
              {tier.highlighted && (
                <div className="mb-4">
                  <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full"
                    style={{ background: 'rgba(255,255,255,0.20)', color: 'white' }}>
                    Phổ biến nhất
                  </span>
                </div>
              )}
              
              <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
              <p className="text-sm mb-6 opacity-70">{tier.description}</p>
              
              <div className="flex items-baseline mb-8">
                <span className="text-5xl font-bold">{tier.price}</span>
                <span className="text-sm ml-2 opacity-70">{tier.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 flex-shrink-0" style={{ color: tier.highlighted ? 'white' : '#3b62ff' }} />
                    <span className="opacity-90">{feature}</span>
                  </li>
                ))}
              </ul>

              <span
                className="block w-full text-center px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 group-hover:scale-[1.02]"
                style={{
                  background: tier.highlighted ? 'white' : '#3b62ff',
                  color: tier.highlighted ? '#3b62ff' : 'white',
                }}
              >
                Chọn gói {tier.name}
              </span>
            </Link>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          Tất cả gói đều bao gồm 7 ngày dùng thử miễn phí · Không cần thẻ tín dụng
        </p>
      </div>
    </section>
  );
}

/* ─── VIDEO CTA / SERVICE INQUIRY ───────────────────────────── */
function EmailCTA() {
  return (
    <section className="relative py-24 bg-black text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          src="https://videos.pexels.com/video-files/3125907/3125907-hd_1920_1080_25fps.mp4"
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.30)' }} />

        <div
          className="absolute top-0 left-0 right-0 pointer-events-none"
          style={{
            height: 160,
            zIndex: 5,
            background: 'linear-gradient(180deg, rgba(17,18,20,1) 0%, rgba(17,18,20,0.8) 30%, rgba(0,0,0,0) 100%)',
          }}
        />

        <div
          className="absolute bottom-0 left-0 right-0 pointer-events-none"
          style={{
            height: 160,
            zIndex: 5,
            background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(8,8,10,0.84) 70%, rgba(8,8,10,1) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-xs font-semibold tracking-[0.22em] uppercase mb-4 opacity-55">
          GoPeaks Services
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-[1.08] tracking-tight">
          Tìm dịch vụ phù hợp<br />
          cho mục tiêu của bạn
        </h2>
        <p className="text-base md:text-lg mb-8 opacity-75 max-w-2xl mx-auto leading-relaxed">
          Nhận tư vấn miễn phí để được đề xuất gói coaching, phân tích dữ liệu và dinh dưỡng phù hợp nhất với thể trạng, lịch tập và mục tiêu thi đấu của bạn.
        </p>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-8 text-xs md:text-sm text-white/70">
          {['Tư vấn 1-1 miễn phí', 'Lộ trình cá nhân hóa', 'Phản hồi trong 24 giờ'].map((perk) => (
            <div key={perk} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#3b62ff' }} />
              {perk}
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
          <input
            type="email"
            placeholder="Email của bạn"
            className="flex-1 px-5 py-3.5 rounded-full text-sm text-white outline-none transition-all duration-200 placeholder-white/45"
            style={{
              background: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.22)',
            }}
          />
          <button
            className="px-7 py-3.5 rounded-full text-sm font-semibold text-white whitespace-nowrap transition-all duration-200 hover:scale-[1.03]"
            style={{ background: '#3b62ff', boxShadow: '0 16px 40px rgba(59,98,255,0.32)' }}
          >
            Nhận tư vấn miễn phí
          </button>
        </div>

        <p className="text-xs mt-5 opacity-45">
          Miễn phí • Không spam • Hủy bất cứ lúc nào
        </p>
      </div>
    </section>
  );
}

/* ─── PAGE ───────────────────────────────────────────────────── */
export default function Services() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      <Navigation />
      <main>
        <HeroSection />
        <NoticeBar />
        <BreakthroughSection />
        <MeetGoPeaksSection />
        <ServicesSection />
        <PricingSection />
        <EmailCTA />
      </main>
      <Footer />
      <ChatBubble />

      <style>{`
        @keyframes fadeslide {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes scalein {
          from { opacity: 0; transform: scale(0.88); }
          to   { opacity: 1; transform: scale(1); }
        }
        .anim-fadeslide { animation: fadeslide 0.45s cubic-bezier(0.25,1,0.5,1) both; }
        .anim-scale-in  { animation: scalein  0.30s cubic-bezier(0.25,1,0.5,1) both; }
        input::placeholder { color: rgba(255,255,255,0.25); }
        ::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}