import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router';
import {
  Play, Pause, ArrowRight, Mic, X, ChevronRight,
  Volume2, VolumeX, Wind, Flame, Footprints, Dumbbell,
  Heart, Sun, Mountain, Music, ChevronDown,
} from 'lucide-react';

/* ═══════════════════════════════════════════════════════════════
   DESIGN TOKENS — matches Peloton dark mode
   ═══════════════════════════════════════════════════════════════ */
const T = {
  bg: '#0b0c0d',
  card: '#0f1113',
  cardHover: '#151719',
  text: '#e6e7e8',
  muted: '#9aa0a6',
  cta: '#2C4ACE',
  blue: '#3b62ff',
  radius: '12px',
  shadow: '0 8px 24px rgba(0,0,0,0.45)',
};

/* ═══════════════════════════════════════════════════════════════
   CATEGORY PILLS
   ═══════════════════════════════════════════════════════════════ */
const CATEGORIES = [
  { id: 'strength', label: 'Strength', icon: Dumbbell },
  { id: 'yoga', label: 'Yoga', icon: Sun },
  { id: 'meditation', label: 'Meditation', icon: Mountain },
  { id: 'cardio', label: 'Cardio', icon: Flame },
  { id: 'stretching', label: 'Stretching', icon: Wind },
  { id: 'cycling', label: 'Cycling', icon: Footprints },
  { id: 'rowing', label: 'Rowing', icon: Wind },
  { id: 'running', label: 'Running', icon: Footprints },
  { id: 'walking', label: 'Walking', icon: Footprints },
  { id: 'outdoor', label: 'Outdoor', icon: Mountain },
];

/* ═══════════════════════════════════════════════════════════════
   CLASSES DATA (per category)
   ═══════════════════════════════════════════════════════════════ */
interface ClassItem {
  id: string;
  title: string;
  duration: string;
  instructor: string;
  instructorAvatar: string;
  category: string;
  level: string;
  date: string;
  thumbnail: string;
  videoUrl: string;
  equipment: string[];
  playlist: { title: string; artist: string; avatar: string }[];
  classPlan: { icon: string; minutes: string; label: string }[];
  bodyActivity: { muscle: string; percent: number }[];
  moreInfo: string;
}

const classesData: Record<string, { main: ClassItem; sidebar: ClassItem[] }> = {
  strength: {
    main: {
      id: 's1',
      title: '22 min Full Body Strength',
      duration: '22:00',
      instructor: 'Erik Jäger',
      instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
      category: 'Strength',
      level: 'Intermediate',
      date: '03/10/2026',
      thumbnail: 'https://images.unsplash.com/photo-1764426445448-95103b0024a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900&q=80',
      videoUrl: 'https://videos.pexels.com/video-files/3125907/3125907-hd_1920_1080_25fps.mp4',
      equipment: ['Dumbbells', 'Resistance Band', 'Mat'],
      playlist: [
        { title: 'Stronger', artist: 'Kanye West', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&q=80' },
        { title: 'Till I Collapse', artist: 'Eminem', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&q=80' },
        { title: 'Eye of the Tiger', artist: 'Survivor', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&q=80' },
      ],
      classPlan: [
        { icon: 'wind', minutes: '3 min', label: 'Warm Up' },
        { icon: 'flame', minutes: '8 min', label: 'Upper Body' },
        { icon: 'flame', minutes: '8 min', label: 'Lower Body' },
        { icon: 'wind', minutes: '3 min', label: 'Cool Down' },
      ],
      bodyActivity: [
        { muscle: 'Chest', percent: 18 },
        { muscle: 'Shoulders', percent: 16 },
        { muscle: 'Quads', percent: 14 },
        { muscle: 'Glutes', percent: 12 },
        { muscle: 'Core', percent: 11 },
        { muscle: 'Other', percent: 29 },
      ],
      moreInfo: 'This full body strength workout targets all major muscle groups using compound movements. Build functional strength and improve your overall fitness with expert coaching.',
    },
    sidebar: [
      {
        id: 's2', title: '10 min Arms & Light Weights', duration: '10:00', instructor: 'Erik Jäger',
        instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
        category: 'Strength', level: 'Beginner', date: '03/08/2026',
        thumbnail: 'https://images.unsplash.com/photo-1683586861092-596182a95463?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80',
        videoUrl: '', equipment: ['Light Dumbbells'], playlist: [], classPlan: [
          { icon: 'wind', minutes: '2 min', label: 'Warm Up' },
          { icon: 'flame', minutes: '6 min', label: 'Arms Circuit' },
          { icon: 'wind', minutes: '2 min', label: 'Cool Down' },
        ], bodyActivity: [{ muscle: 'Biceps', percent: 22 }, { muscle: 'Triceps', percent: 20 }, { muscle: 'Shoulders', percent: 18 }, { muscle: 'Other', percent: 40 }],
        moreInfo: 'A quick arms-focused session using light weights. Perfect for toning and building endurance in your upper body.',
      },
      {
        id: 's3', title: '45 min Full Body Strength: HiLit', duration: '45:00', instructor: 'Rebecca Kennedy',
        instructorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
        category: 'Strength', level: 'Advanced', date: '03/05/2026',
        thumbnail: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80',
        videoUrl: '', equipment: ['Heavy Dumbbells', 'Mat'], playlist: [], classPlan: [
          { icon: 'wind', minutes: '5 min', label: 'Warm Up' },
          { icon: 'flame', minutes: '15 min', label: 'Upper Body' },
          { icon: 'flame', minutes: '15 min', label: 'Lower Body' },
          { icon: 'flame', minutes: '5 min', label: 'Core' },
          { icon: 'wind', minutes: '5 min', label: 'Cool Down' },
        ], bodyActivity: [{ muscle: 'Full Body', percent: 100 }],
        moreInfo: 'An intense 45-minute full body strength workout. High-intensity with lighter weights for maximum burn.',
      },
      {
        id: 's4', title: '15 min Barre: Express', duration: '15:00', instructor: 'Hannah Corbin',
        instructorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
        category: 'Strength', level: 'Beginner', date: '03/02/2026',
        thumbnail: 'https://images.unsplash.com/photo-1760551732963-6b4eed857733?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80',
        videoUrl: '', equipment: ['Light Weights'], playlist: [], classPlan: [
          { icon: 'wind', minutes: '2 min', label: 'Warm Up' },
          { icon: 'flame', minutes: '11 min', label: 'Barre Flow' },
          { icon: 'wind', minutes: '2 min', label: 'Stretch' },
        ], bodyActivity: [{ muscle: 'Glutes', percent: 24 }, { muscle: 'Quads', percent: 20 }, { muscle: 'Core', percent: 16 }, { muscle: 'Other', percent: 40 }],
        moreInfo: 'A quick barre-inspired workout focusing on small isometric movements for toning and sculpting.',
      },
      {
        id: 's5', title: '10 min Countdown to TB Core', duration: '10:00', instructor: 'Logan Aldridge',
        instructorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
        category: 'Strength', level: 'Intermediate', date: '02/28/2026',
        thumbnail: 'https://images.unsplash.com/photo-1765302741884-e846c7a178df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80',
        videoUrl: '', equipment: ['Mat'], playlist: [], classPlan: [
          { icon: 'wind', minutes: '1 min', label: 'Warm Up' },
          { icon: 'flame', minutes: '8 min', label: 'Core Circuit' },
          { icon: 'wind', minutes: '1 min', label: 'Cool Down' },
        ], bodyActivity: [{ muscle: 'Core', percent: 45 }, { muscle: 'Hip Flexors', percent: 20 }, { muscle: 'Other', percent: 35 }],
        moreInfo: 'A countdown-style core workout that builds progressively. Every rep counts in this focused 10-minute session.',
      },
    ],
  },
  yoga: {
    main: {
      id: 'y1',
      title: '30 min Yoga Flow',
      duration: '30:00',
      instructor: 'Mariana Fernández',
      instructorAvatar: 'https://images.unsplash.com/photo-1649738247362-4e43a2665a77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100&q=80',
      category: 'Yoga',
      level: 'Beginner',
      date: '03/02/2026',
      thumbnail: 'https://images.unsplash.com/photo-1649738247362-4e43a2665a77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900&q=80',
      videoUrl: 'https://videos.pexels.com/video-files/3125907/3125907-hd_1920_1080_25fps.mp4',
      equipment: ['Yoga Blanket', 'Yoga Block', 'Yoga Mat'],
      playlist: [
        { title: 'Hoy', artist: 'Gian Marco', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&q=80' },
        { title: 'Canta Corazón', artist: 'Alejandro Fernández', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&q=80' },
        { title: 'Rezo', artist: 'Carlos Ponce', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&q=80' },
      ],
      classPlan: [
        { icon: 'wind', minutes: '3 min', label: 'Breathwork' },
        { icon: 'flame', minutes: '6 min', label: 'Warm Up' },
        { icon: 'sun', minutes: '4 min', label: 'Sun Salutations' },
        { icon: 'mountain', minutes: '15 min', label: 'Flow' },
        { icon: 'wind', minutes: '2 min', label: 'Final Poses' },
      ],
      bodyActivity: [
        { muscle: 'Hips', percent: 13 },
        { muscle: 'Glutes', percent: 11 },
        { muscle: 'Quads', percent: 11 },
        { muscle: 'Calves', percent: 9 },
        { muscle: 'Hamstrings', percent: 9 },
        { muscle: 'Other', percent: 47 },
      ],
      moreInfo: 'In this vinyasa-style active yoga workout, you connect each posture and movement with your breath. Hone your inner focus as you develop strength, flexibility and balance.',
    },
    sidebar: [
      {
        id: 'y2', title: '30 min Advanced Beginner 80s Y...', duration: '30:00', instructor: 'Chelsea Jackson Roberts',
        instructorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
        category: 'Yoga', level: 'Beginner', date: '03/01/2026',
        thumbnail: 'https://images.unsplash.com/photo-1758274539654-23fa349cc090?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80',
        videoUrl: '', equipment: ['Yoga Mat'], playlist: [], classPlan: [
          { icon: 'wind', minutes: '5 min', label: 'Breathwork' },
          { icon: 'flame', minutes: '20 min', label: 'Flow' },
          { icon: 'wind', minutes: '5 min', label: 'Savasana' },
        ], bodyActivity: [{ muscle: 'Full Body', percent: 100 }],
        moreInfo: 'An 80s-themed yoga flow designed for beginners looking to advance their practice.',
      },
      {
        id: 'y3', title: '45 min Yoga Flow', duration: '45:00', instructor: 'Kirra Michel',
        instructorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
        category: 'Yoga', level: 'Intermediate', date: '02/28/2026',
        thumbnail: 'https://images.unsplash.com/photo-1649738247362-4e43a2665a77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80',
        videoUrl: '', equipment: ['Yoga Mat', 'Yoga Block'], playlist: [], classPlan: [
          { icon: 'wind', minutes: '5 min', label: 'Centering' },
          { icon: 'flame', minutes: '35 min', label: 'Flow' },
          { icon: 'wind', minutes: '5 min', label: 'Savasana' },
        ], bodyActivity: [{ muscle: 'Hips', percent: 15 }, { muscle: 'Core', percent: 12 }, { muscle: 'Other', percent: 73 }],
        moreInfo: 'A longer yoga flow session to deepen your practice and improve flexibility.',
      },
      {
        id: 'y4', title: '30 min Advanced Beginner 80s Y...', duration: '30:00', instructor: 'Chelsea Jackson Roberts',
        instructorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
        category: 'Yoga', level: 'Beginner', date: '02/25/2026',
        thumbnail: 'https://images.unsplash.com/photo-1758274539654-23fa349cc090?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80',
        videoUrl: '', equipment: ['Yoga Mat'], playlist: [], classPlan: [
          { icon: 'wind', minutes: '5 min', label: 'Warm Up' },
          { icon: 'flame', minutes: '20 min', label: 'Flow' },
          { icon: 'wind', minutes: '5 min', label: 'Cool Down' },
        ], bodyActivity: [{ muscle: 'Full Body', percent: 100 }],
        moreInfo: 'Another edition of the popular 80s yoga series for advancing beginners.',
      },
    ],
  },
};

// Default fallback for categories without specific data
const defaultCategoryData = classesData.strength;

/* ═══════════════════════════════════════════════════════════════
   PODCAST DATA
   ═══════════════════════════════════════════════════════════════ */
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
  { title: '10 min Arms & Light Weights', duration: '10:00', author: 'Erik Jäger', category: 'Strength', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=200&q=80' },
  { title: '45 min Full Body Strength: HIIT', duration: '45:00', author: 'Rebecca Kennedy', category: 'Strength', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=200&q=80' },
  { title: '15 min Barre: Express', duration: '15:00', author: 'Hannah Corbin', category: 'Strength', image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=200&q=80' },
  { title: '10 min Countdown to TB Core', duration: '10:00', author: 'Logan Aldridge', category: 'Strength', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&q=80' },
];

/* ═══════════════════════════════════════════════════════════════
   HELPER: plan icon
   ═══════════════════════════════════════════════════════════════ */
function PlanIcon({ type }: { type: string }) {
  const cls = 'w-5 h-5 text-gray-400';
  switch (type) {
    case 'wind': return <Wind className={cls} />;
    case 'flame': return <Flame className={cls} />;
    case 'sun': return <Sun className={cls} />;
    case 'mountain': return <Mountain className={cls} />;
    default: return <Dumbbell className={cls} />;
  }
}

/* ═══════════════════════════════════════════════════════════════
   CIRCULAR PLAY BUTTON (reusable)
   ═══════════════════════════════════════════════════════════════ */
function CircularControl({
  icon,
  size = 40,
  onClick,
}: {
  icon: React.ReactNode;
  size?: number;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center rounded-full transition-transform duration-200 hover:scale-110"
      style={{
        width: size,
        height: size,
        background: 'rgba(0,0,0,0.55)',
        backdropFilter: 'blur(10px)',
      }}
    >
      {icon}
    </button>
  );
}

/* ═══════════════════════════════════════════════════════════════
   BODY ACTIVITY MAP (SVG silhouettes)
   ═══════════════════════════════════════════════════════════════ */
function BodyActivityMap({ data }: { data: { muscle: string; percent: number }[] }) {
  return (
    <div>
      <h4 className="text-base font-bold text-white mb-5">Body activity</h4>

      {/* Silhouette placeholder */}
      <div className="flex justify-center gap-8 mb-6">
        {/* Front */}
        <div className="relative w-20 h-36 flex items-center justify-center">
          <svg viewBox="0 0 80 140" className="w-full h-full opacity-60">
            <ellipse cx="40" cy="14" rx="10" ry="12" fill="#3b82f6" opacity="0.4" />
            <rect x="28" y="26" width="24" height="35" rx="6" fill="#3b82f6" opacity="0.3" />
            <rect x="14" y="28" width="12" height="30" rx="5" fill="#3b82f6" opacity="0.25" />
            <rect x="54" y="28" width="12" height="30" rx="5" fill="#3b82f6" opacity="0.25" />
            <rect x="28" y="62" width="10" height="38" rx="4" fill="#3b82f6" opacity="0.35" />
            <rect x="42" y="62" width="10" height="38" rx="4" fill="#3b82f6" opacity="0.35" />
            <rect x="28" y="100" width="10" height="32" rx="4" fill="#3b82f6" opacity="0.2" />
            <rect x="42" y="100" width="10" height="32" rx="4" fill="#3b82f6" opacity="0.2" />
          </svg>
          <span className="absolute -bottom-5 text-[10px] text-gray-500">Front</span>
        </div>
        {/* Back */}
        <div className="relative w-20 h-36 flex items-center justify-center">
          <svg viewBox="0 0 80 140" className="w-full h-full opacity-60">
            <ellipse cx="40" cy="14" rx="10" ry="12" fill="#3b82f6" opacity="0.3" />
            <rect x="28" y="26" width="24" height="35" rx="6" fill="#3b82f6" opacity="0.25" />
            <rect x="14" y="28" width="12" height="30" rx="5" fill="#3b82f6" opacity="0.2" />
            <rect x="54" y="28" width="12" height="30" rx="5" fill="#3b82f6" opacity="0.2" />
            <rect x="28" y="62" width="10" height="38" rx="4" fill="#3b82f6" opacity="0.3" />
            <rect x="42" y="62" width="10" height="38" rx="4" fill="#3b82f6" opacity="0.3" />
            <rect x="28" y="100" width="10" height="32" rx="4" fill="#3b82f6" opacity="0.2" />
            <rect x="42" y="100" width="10" height="32" rx="4" fill="#3b82f6" opacity="0.2" />
          </svg>
          <span className="absolute -bottom-5 text-[10px] text-gray-500">Back</span>
        </div>
      </div>

      {/* Percentage bars */}
      <div className="space-y-3 mt-8">
        {data.map((item, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="text-sm text-gray-300 w-28 shrink-0">{item.muscle}</span>
            <span className="text-sm text-gray-400 w-10 text-right shrink-0">{item.percent}%</span>
            <div className="flex-1 h-2 rounded-full bg-gray-800 overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${item.percent}%`,
                  background: 'linear-gradient(90deg, #3b82f6, #60a5fa)',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   CLASS DETAIL MODAL
   ═══════════════════════════════════════════════════════════════ */
function ClassDetailModal({
  classItem,
  onClose,
}: {
  classItem: ClassItem;
  onClose: () => void;
}) {
  const [playlistExpanded, setPlaylistExpanded] = useState(false);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const levelColor = classItem.level === 'Beginner' ? '#22c55e' : classItem.level === 'Intermediate' ? '#f59e0b' : '#3b82f6';

  return (
    <div
      className="fixed inset-0 z-[100] flex justify-center items-start md:items-center"
      style={{ animation: 'fadeIn 220ms ease-out' }}
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/55"
        onClick={onClose}
      />

      {/* Modal panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="relative w-full md:w-[500px] h-full md:h-[92vh] md:rounded-xl overflow-hidden flex flex-col"
        style={{
          background: T.card,
          boxShadow: T.shadow,
          animation: 'slideDown 300ms ease-out',
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full flex items-center justify-center bg-black/50 hover:bg-black/70 transition-colors"
          style={{ backdropFilter: 'blur(8px)' }}
        >
          <X className="w-5 h-5 text-white" />
        </button>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
          {/* Video / Image header */}
          <div className="relative w-full" style={{ aspectRatio: '16/10' }}>
            <img
              src={classItem.thumbnail}
              alt={classItem.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f1113] via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div className="px-6 pb-8 -mt-4 relative z-10">
            {/* Level tag */}
            <div className="flex items-center gap-2 mb-2">
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: levelColor }}
              />
              <span className="text-xs font-medium" style={{ color: levelColor }}>
                {classItem.level}
              </span>
            </div>

            {/* Title */}
            <h2 id="modal-title" className="text-2xl font-bold text-white mb-2">
              {classItem.title}
            </h2>

            {/* Date */}
            <p className="text-xs text-gray-500 mb-4">
              Originally aired {classItem.date}
            </p>

            {/* Instructor + category tags */}
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 text-gray-300">
                <img src={classItem.instructorAvatar} alt="" className="w-5 h-5 rounded-full object-cover" />
                {classItem.instructor}
              </span>
              <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 text-gray-300">
                {classItem.category}
              </span>
            </div>

            {/* CTA */}
            <button
              className="w-full py-3.5 rounded-full text-sm font-bold text-white transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
              style={{ background: T.cta }}
            >
              Try 30 days free
            </button>

            {/* Divider */}
            <div className="border-t border-gray-800 my-6" />

            {/* Equipment */}
            {classItem.equipment.length > 0 && (
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-400 mb-3">Equipment</h4>
                <div className="flex flex-wrap gap-2">
                  {classItem.equipment.map((eq, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/8 text-gray-300 border border-gray-700">
                      {eq}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Playlist */}
            {classItem.playlist.length > 0 && (
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-400 mb-1">Featuring music by</h4>
                <p className="text-xs text-gray-500 mb-3">
                  {classItem.playlist.map(p => p.artist).join(', ')}
                </p>

                <h4 className="text-sm font-semibold text-gray-400 mb-3">Playlist</h4>
                <div className="space-y-3">
                  {classItem.playlist.slice(0, playlistExpanded ? undefined : 3).map((track, i) => (
                    <div key={i} className="flex items-center gap-3 group cursor-pointer hover:bg-white/5 p-1.5 -mx-1.5 rounded-lg transition-colors">
                      <img src={track.avatar} alt="" className="w-9 h-9 rounded-md object-cover" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-white truncate">{track.title}</div>
                        <div className="text-xs text-gray-500">{track.artist}</div>
                      </div>
                      <Music className="w-4 h-4 text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
                {classItem.playlist.length > 3 && (
                  <button
                    onClick={() => setPlaylistExpanded(!playlistExpanded)}
                    className="flex items-center gap-1 mx-auto mt-3 text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    View {playlistExpanded ? 'less' : 'more'}
                    <ChevronDown className={`w-4 h-4 transition-transform ${playlistExpanded ? 'rotate-180' : ''}`} />
                  </button>
                )}
              </div>
            )}

            {/* Divider */}
            <div className="border-t border-gray-800 my-6" />

            {/* Class plan */}
            <div className="mb-6">
              <h4 className="text-base font-bold text-white mb-4">Class plan</h4>
              <div className="space-y-0">
                {classItem.classPlan.map((step, i) => (
                  <div key={i} className="flex items-center gap-4 py-3 border-b border-gray-800/60 last:border-0 group cursor-default">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                      <PlanIcon type={step.icon} />
                    </div>
                    <span className="text-sm font-bold text-white w-14 shrink-0">{step.minutes}</span>
                    <span className="text-sm text-gray-400">{step.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-800 my-6" />

            {/* Body activity */}
            <BodyActivityMap data={classItem.bodyActivity} />

            {/* Divider */}
            <div className="border-t border-gray-800 my-6" />

            {/* More info */}
            <div>
              <h4 className="text-base font-bold text-white mb-3">More info</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                {classItem.moreInfo}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Keyframe animations */}
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-16px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   CLASSES HERO SECTION (dark, Peloton-exact)
   ═══════════════════════════════════════════════════════════════ */
function ClassesHero() {
  const [activeCategory, setActiveCategory] = useState('strength');
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const [selectedClass, setSelectedClass] = useState<ClassItem | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const catData = classesData[activeCategory] || defaultCategoryData;
  const mainClass = catData.main;
  const sideClasses = catData.sidebar;

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !muted;
      setMuted(!muted);
    }
  };
  const togglePause = () => {
    if (!videoRef.current) return;
    if (paused) videoRef.current.play();
    else videoRef.current.pause();
    setPaused(!paused);
  };

  return (
    <>
      <section style={{ background: T.bg }} className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}
          <h2 className="text-3xl md:text-[44px] font-bold tracking-tight mb-3 leading-tight" style={{ color: T.text }}>
            Classes that challenge. Instructors who inspire.
          </h2>
          <p className="text-sm md:text-base mb-8" style={{ color: T.muted }}>
            With thousands of workouts, instructors for every mood, and endless ways to build strength, it's easy to stay motivated.
          </p>

          {/* Category pills */}
          <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className="flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl shrink-0 transition-all duration-200"
                  style={{
                    minWidth: 80,
                    background: isActive ? 'transparent' : 'transparent',
                    border: isActive ? '1.5px solid rgba(255,255,255,0.5)' : '1.5px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: isActive ? '#fff' : T.muted }} />
                  <span className="text-xs font-medium" style={{ color: isActive ? '#fff' : T.muted }}>
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Main area: Video + sidebar */}
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left: Main video player */}
            <div className="flex-1 min-w-0">
              <div className="relative overflow-hidden bg-black" style={{ borderRadius: T.radius, aspectRatio: '16/9' }}>
                <video
                  ref={videoRef}
                  src={mainClass.videoUrl || 'https://videos.pexels.com/video-files/3125907/3125907-hd_1920_1080_25fps.mp4'}
                  poster={mainClass.thumbnail}
                  className="w-full h-full object-cover"
                  loop
                  autoPlay
                  muted
                  playsInline
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                {/* Timecode overlay top-left */}
                <div className="absolute top-4 left-4 text-white">
                  <div className="text-2xl font-bold tabular-nums">20:35</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs font-medium px-1.5 py-0.5 rounded bg-blue-600/80 text-white">
                      {mainClass.duration.replace(':00', '')} min {mainClass.title.split(' ').slice(2).join(' ').substring(0, 20)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Heart className="w-3 h-3 text-blue-400" />
                    <span className="text-sm font-bold">112</span>
                  </div>
                </div>

                {/* Instructor chip bottom-left */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2.5">
                  <img
                    src={mainClass.instructorAvatar}
                    alt={mainClass.instructor}
                    className="w-10 h-10 rounded-full object-cover border-2 border-white/30"
                  />
                  <div>
                    <div className="text-xs text-white/80 font-medium">Power {mainClass.category}</div>
                    <div className="text-xs text-white/50 uppercase tracking-wider">
                      {mainClass.instructor} · {mainClass.category}
                    </div>
                  </div>
                </div>

                {/* Controls bottom-right */}
                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  <CircularControl
                    icon={muted
                      ? <VolumeX className="w-4 h-4 text-white" />
                      : <Volume2 className="w-4 h-4 text-white" />
                    }
                    onClick={toggleMute}
                  />
                  <CircularControl
                    icon={paused
                      ? <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                      : <Pause className="w-4 h-4 text-white fill-white" />
                    }
                    onClick={togglePause}
                  />
                </div>
              </div>
            </div>

            {/* Right: Classes sidebar */}
            <div className="lg:w-[320px] xl:w-[360px] shrink-0">
              <h3 className="text-lg font-bold text-white mb-4">Classes</h3>
              <div className="space-y-1">
                {sideClasses.map((cls) => (
                  <div
                    key={cls.id}
                    onClick={() => setSelectedClass(cls)}
                    className="flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all duration-200 group"
                    style={{ background: 'transparent' }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = T.cardHover)}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <div className="relative w-24 h-16 shrink-0 rounded-lg overflow-hidden bg-gray-800">
                      <img src={cls.thumbnail} alt={cls.title} className="w-full h-full object-cover" />
                      <div className="absolute bottom-1 right-1 px-1 py-0.5 rounded text-[10px] font-bold bg-black/70 text-white">
                        {cls.duration}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-white line-clamp-2 leading-tight group-hover:text-blue-400 transition-colors">
                        {cls.title}
                      </h4>
                      <p className="text-[11px] text-gray-500 mt-0.5 truncate">
                        {cls.instructor} · {cls.category}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-600 shrink-0 group-hover:translate-x-1 transition-transform" />
                  </div>
                ))}
              </div>
              <button
                className="mt-4 text-sm font-medium underline underline-offset-4 transition-colors"
                style={{ color: T.muted }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={(e) => (e.currentTarget.style.color = T.muted)}
              >
                See more classes
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedClass && (
        <ClassDetailModal classItem={selectedClass} onClose={() => setSelectedClass(null)} />
      )}
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════
   "THERE'S NO WRONG WAY TO TRAIN" + FEATURE CARDS
   ═══════════════════════════════════════════════════════════════ */
function NoWrongWaySection() {
  return (
    <section style={{ background: T.bg }} className="pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Centered heading */}
        <div className="text-center py-16">
          <h2 className="text-3xl md:text-[44px] font-bold tracking-tight text-white mb-3 leading-tight">
            There's no wrong way to train
          </h2>
          <p className="text-sm md:text-base max-w-2xl mx-auto" style={{ color: T.muted }}>
            From instructor-led rides to solo sessions, there's a workout style for everyone.
          </p>
        </div>

        {/* Two feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="group relative overflow-hidden cursor-pointer" style={{ borderRadius: T.radius, aspectRatio: '4/3' }}>
            <img
              src="https://images.unsplash.com/photo-1712932115370-4f9d354ced6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2RjYXN0JTIwc3R1ZGlvJTIwbWljcm9waG9uZSUyMGRhcmt8ZW58MXx8fHwxNzczNzIxNzUzfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Expert Insights"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                Listen to expert insights on training and performance
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed max-w-md">
                Tune in to GoPeaks Podcast featuring Dr. Stephen Seiler, pro coaches, and top athletes sharing science-backed strategies.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group relative overflow-hidden cursor-pointer" style={{ borderRadius: T.radius, aspectRatio: '4/3' }}>
            <img
              src="https://images.unsplash.com/photo-1627301021815-3a04366c7d07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWNsaW5nJTIwdmlydHVhbCUyMHRyYWluaW5nJTIwc2NyZWVufGVufDF8fHx8MTc3MzcyMTc1NHww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Virtual Worlds"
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
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN EXPORT — combines all sub-sections
   ═══════════════════════════════════════════════════════════════ */
export function ClassesPodcastSection() {
  return (
    <>
      <ClassesHero />
      <NoWrongWaySection />
    </>
  );
}