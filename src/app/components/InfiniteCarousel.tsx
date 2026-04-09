import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, animate } from "motion/react";

interface CarouselItem {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

interface InfiniteCarouselProps {
  items: CarouselItem[];
}

export function InfiniteCarousel({
  items,
}: InfiniteCarouselProps) {
  const x = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [hovering, setHovering] = useState(false);

  const CARD_WIDTH = 280;
  const GAP = 32;
  const ITEM_SIZE = CARD_WIDTH + GAP;
  const LOOP_WIDTH = ITEM_SIZE * items.length;
  const SPEED = -0.4;

  // Create enough copies for smooth infinite scroll
  const repeatedItems = [
    ...items,
    ...items,
    ...items,
    ...items,
    ...items,
  ];

  // Auto-scroll animation with seamless looping
  useEffect(() => {
    let raf: number;

    const animate = () => {
      if (!hovering && !dragging.current) {
        let current = x.get();
        current += SPEED;

        // Seamless loop - reset position when reaching the boundary
        if (current <= -LOOP_WIDTH) {
          x.set(current + LOOP_WIDTH);
        } else if (current >= 0) {
          x.set(current - LOOP_WIDTH);
        } else {
          x.set(current);
        }
      }

      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [hovering, LOOP_WIDTH, x, SPEED]);

  // Monitor position and reset seamlessly when needed (but not during drag)
  useEffect(() => {
    const unsubscribe = x.on("change", (latest) => {
      // Only reset if not actively dragging
      if (!dragging.current) {
        if (latest <= -LOOP_WIDTH * 2) {
          x.set(latest + LOOP_WIDTH);
        } else if (latest >= LOOP_WIDTH) {
          x.set(latest - LOOP_WIDTH);
        }
      }
    });

    return () => unsubscribe();
  }, [x, LOOP_WIDTH]);

  // Handle drag end to ensure position is within bounds
  const handleDragEnd = () => {
    dragging.current = false;

    const current = x.get();

    // If dragged too far, reset position
    if (current <= -LOOP_WIDTH * 2) {
      x.set(current + LOOP_WIDTH);
    } else if (current >= LOOP_WIDTH) {
      x.set(current - LOOP_WIDTH);
    }
  };

  return (
    <div className="relative w-full overflow-hidden py-14">
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-32 md:w-48 bg-gradient-to-r from-black via-black/80 to-transparent pointer-events-none z-10" />

      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-32 md:w-48 bg-gradient-to-l from-black via-black/80 to-transparent pointer-events-none z-10" />

      <div
        ref={containerRef}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        <motion.div
          className="flex gap-8 cursor-grab active:cursor-grabbing"
          style={{ x }}
          drag="x"
          dragElastic={0.1}
          dragMomentum={true}
          dragTransition={{
            bounceStiffness: 300,
            bounceDamping: 30,
            power: 0.2,
            timeConstant: 200,
          }}
          dragConstraints={{ left: -999999, right: 999999 }}
          onDragStart={() => {
            dragging.current = true;
          }}
          onDragEnd={handleDragEnd}
        >
          {repeatedItems.map((item, index) => (
            <CarouselCard
              key={`${item.id}-${index}`}
              item={item}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function CarouselCard({ item }: { item: CarouselItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const scale = useMotionValue(0.85);

  useEffect(() => {
    let raf: number;

    const updateScale = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const viewportCenter = window.innerWidth / 2;
      const cardCenter = rect.left + rect.width / 2;
      const distance = Math.abs(viewportCenter - cardCenter);
      const maxDistance = window.innerWidth / 2;
      const newScale = Math.max(
        0.75,
        1 - (distance / maxDistance) * 0.25,
      );

      scale.set(newScale);
      raf = requestAnimationFrame(updateScale);
    };

    raf = requestAnimationFrame(updateScale);
    return () => cancelAnimationFrame(raf);
  }, [scale]);

  return (
    <motion.div
      ref={ref}
      className="flex-shrink-0 w-[280px]"
      style={{ scale }}
      whileHover={{ y: -10 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30,
      }}
    >
      <div className="relative aspect-[4/5] rounded-3xl overflow-hidden group">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="text-2xl font-bold mb-1">
            {item.title}
          </h3>
          <p className="text-sm text-white/80">
            {item.subtitle}
          </p>
        </div>
      </div>
    </motion.div>
  );
}