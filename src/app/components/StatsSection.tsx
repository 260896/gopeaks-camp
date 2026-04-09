import { useState, useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'motion/react';

interface Stat {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  decimals?: number;
}

const stats: Stat[] = [
  {
    value: 500,
    suffix: '+',
    label: 'Vận động viên',
  },
  {
    value: 95,
    suffix: '%',
    label: 'Đạt mục tiêu',
  },
  {
    value: 50,
    suffix: '+',
    label: 'Sự kiện thi đấu',
  },
  {
    value: 4.9,
    suffix: '/5',
    label: 'Đánh giá trung bình',
    decimals: 1,
  },
];

function Counter({ 
  value, 
  suffix = '', 
  prefix = '',
  decimals = 0,
  duration = 2,
}: { 
  value: number; 
  suffix?: string; 
  prefix?: string;
  decimals?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
  });
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [motionValue, isInView, value]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = `${prefix}${latest.toFixed(decimals)}${suffix}`;
      }
    });

    return () => unsubscribe();
  }, [springValue, decimals, suffix, prefix]);

  return <span ref={ref}>{prefix}0{suffix}</span>;
}

export function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [isInView, hasAnimated]);

  return (
    <section ref={sectionRef} className="relative py-24 bg-black overflow-hidden">
      {/* Ambient Blue Light Sweep */}
      {hasAnimated && (
        <motion.div
          initial={{ x: '-100%', opacity: 0 }}
          animate={{ x: '200%', opacity: [0, 0.3, 0] }}
          transition={{ duration: 2.5, ease: 'easeInOut' }}
          className="absolute top-0 left-0 w-full h-full pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 800px 400px at center, rgba(59, 98, 255, 0.15), transparent)',
          }}
        />
      )}

      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#3b62ff]/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              stat={stat}
              index={index}
              isInView={hasAnimated}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ 
  stat, 
  index, 
  isInView 
}: { 
  stat: Stat; 
  index: number; 
  isInView: boolean;
}) {
  const [progress, setProgress] = useState(0);
  const [isGlowing, setIsGlowing] = useState(false);

  useEffect(() => {
    if (isInView) {
      setIsGlowing(true);
      
      // Animate progress bar
      const duration = 2000; // 2 seconds
      const startTime = Date.now();
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease out curve
        const eased = 1 - Math.pow(1 - progress, 3);
        setProgress(eased * 100);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          // Remove glow after animation completes
          setTimeout(() => setIsGlowing(false), 300);
        }
      };
      
      // Start animation after stagger delay
      setTimeout(() => {
        requestAnimationFrame(animate);
      }, index * 150);
    }
  }, [isInView, index]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative text-center group"
    >
      {/* Glow Effect */}
      <motion.div
        animate={{
          opacity: isGlowing ? 0.6 : 0,
          scale: isGlowing ? 1 : 0.8,
        }}
        transition={{ duration: 0.4 }}
        className="absolute -inset-4 rounded-2xl blur-xl"
        style={{
          background: 'radial-gradient(circle at center, rgba(59, 98, 255, 0.4), transparent 70%)',
        }}
      />

      <div className="relative">
        {/* Number */}
        <motion.div
          animate={{
            textShadow: isGlowing
              ? '0 0 20px rgba(59, 98, 255, 0.5), 0 0 40px rgba(59, 98, 255, 0.3)'
              : '0 0 0px rgba(59, 98, 255, 0)',
          }}
          transition={{ duration: 0.4 }}
          className="text-5xl md:text-6xl lg:text-7xl mb-2 text-white"
          style={{ fontWeight: 700 }}
        >
          <Counter
            value={stat.value}
            suffix={stat.suffix}
            prefix={stat.prefix}
            decimals={stat.decimals}
            duration={2}
          />
        </motion.div>

        {/* Label */}
        <p className="text-sm md:text-base text-gray-400 mb-3">
          {stat.label}
        </p>

        {/* Animated Progress Bar */}
        <div className="relative h-1 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            style={{ width: `${progress}%` }}
            className="absolute top-0 left-0 h-full rounded-full"
            initial={{ width: 0 }}
          >
            {/* Gradient bar */}
            <div className="w-full h-full bg-gradient-to-r from-[#3b62ff] to-cyan-400" />
            
            {/* Glowing tip */}
            <motion.div
              animate={{
                opacity: progress < 100 ? [0.5, 1, 0.5] : 0,
              }}
              transition={{
                duration: 1,
                repeat: progress < 100 ? Infinity : 0,
                ease: 'easeInOut',
              }}
              className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-white/60 to-transparent"
            />
          </motion.div>
        </div>

        {/* Decorative corner accents */}
        <motion.div
          animate={{
            opacity: isGlowing ? 0.6 : 0.2,
          }}
          transition={{ duration: 0.4 }}
          className="absolute -top-2 -left-2 w-6 h-6 border-l-2 border-t-2 border-[#3b62ff]/40 rounded-tl-lg"
        />
        <motion.div
          animate={{
            opacity: isGlowing ? 0.6 : 0.2,
          }}
          transition={{ duration: 0.4 }}
          className="absolute -bottom-2 -right-2 w-6 h-6 border-r-2 border-b-2 border-[#3b62ff]/40 rounded-br-lg"
        />
      </div>
    </motion.div>
  );
}
