import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router';
import { Check } from 'lucide-react';

interface PricingPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  isPrimary?: boolean;
}

const pricingPlans: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    monthlyPrice: 2500000,
    yearlyPrice: 2000000,
    description: 'Bắt đầu hành trình của bạn',
    features: [
      'Kế hoạch tập luyện cá nhân',
      'Theo dõi tiến độ',
      'Hỗ trợ qua email',
      'Truy cập app mobile',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 4500000,
    yearlyPrice: 3600000,
    description: 'Công cụ nâng cao để đạt hiệu quả tốt hơn',
    isPrimary: true,
    features: [
      'Tất cả tính năng Basic',
      'Huấn luyện viên cá nhân 1-1',
      'Phân tích dữ liệu chi tiết',
      'Video call hàng tuần',
      'Kế hoạch dinh dưỡng',
    ],
  },
  {
    id: 'elite',
    name: 'Elite',
    monthlyPrice: 8000000,
    yearlyPrice: 6400000,
    description: 'Huấn luyện cấp độ chuyên nghiệp',
    features: [
      'Tất cả tính năng Pro',
      'Tư vấn chiến lược thi đấu',
      'Phân tích video chuyên sâu',
      'Hỗ trợ 24/7',
      'Theo dõi tại địa điểm tập',
    ],
  },
];

function formatPrice(price: number): string {
  return price.toLocaleString('vi-VN');
}

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section className="relative py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl mb-4 text-black tracking-tight"
            style={{ fontWeight: 700 }}
          >
            Plans & Pricing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg text-gray-600 mb-12"
          >
            Chọn gói phù hợp với mục tiêu của bạn
          </motion.p>

          {/* Premium Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3"
          >
            <div className="relative inline-flex items-center p-1 bg-gray-100 rounded-full">
              {/* Sliding Background */}
              <motion.div
                className="absolute top-1 bottom-1 bg-white rounded-full shadow-sm"
                initial={false}
                animate={{
                  left: isYearly ? '50%' : '4px',
                  right: isYearly ? '4px' : '50%',
                }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 30,
                }}
              />
              
              <button
                onClick={() => setIsYearly(false)}
                className={`relative z-10 px-6 py-2.5 text-sm font-medium transition-colors rounded-full ${
                  !isYearly ? 'text-black' : 'text-gray-600'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsYearly(true)}
                className={`relative z-10 px-6 py-2.5 text-sm font-medium transition-colors rounded-full ${
                  isYearly ? 'text-black' : 'text-gray-600'
                }`}
              >
                Yearly
              </button>
            </div>
            {isYearly && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="text-sm font-medium text-[#3b62ff] bg-[#3b62ff]/10 px-3 py-1.5 rounded-full"
              >
                Save 20%
              </motion.span>
            )}
          </motion.div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto items-center">
          {pricingPlans.map((plan, index) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              isYearly={isYearly}
              isHovered={hoveredCard === plan.id}
              isOtherHovered={hoveredCard !== null && hoveredCard !== plan.id}
              onHoverStart={() => setHoveredCard(plan.id)}
              onHoverEnd={() => setHoveredCard(null)}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface PricingCardProps {
  plan: PricingPlan;
  isYearly: boolean;
  isHovered: boolean;
  isOtherHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  index: number;
}

function PricingCard({
  plan,
  isYearly,
  isHovered,
  isOtherHovered,
  onHoverStart,
  onHoverEnd,
  index,
}: PricingCardProps) {
  const isPrimary = plan.isPrimary;
  const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{ once: true }}
      onHoverStart={onHoverStart}
      onHoverEnd={onHoverEnd}
      className="relative h-full"
      style={{
        zIndex: isPrimary ? 20 : isHovered ? 15 : 10,
      }}
    >
      {/* Ambient Glow for Primary Card */}
      {isPrimary && (
        <motion.div
          className="absolute -inset-6 rounded-[32px] opacity-0 blur-2xl"
          style={{
            background: 'radial-gradient(circle at center, rgba(59, 98, 255, 0.15), transparent 70%)',
          }}
          animate={{
            opacity: isHovered ? 0.4 : 0.2,
          }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Main Card Container */}
      <motion.div
        className="relative h-full"
        animate={{
          scale: isPrimary ? 1.05 : isHovered ? 1.03 : isOtherHovered ? 0.98 : 1,
          y: isHovered ? -8 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 30,
        }}
      >
        {/* Gradient Border Container */}
        <div className="relative h-full rounded-[28px] p-[1px]">
          {/* Gradient Border */}
          {isPrimary && (
            <motion.div
              className="absolute inset-0 rounded-[28px]"
              style={{
                background: 'linear-gradient(135deg, rgba(59, 98, 255, 0.5), rgba(59, 98, 255, 0.1), rgba(59, 98, 255, 0.5))',
              }}
              animate={{
                opacity: isHovered ? 1 : 0.6,
              }}
              transition={{ duration: 0.3 }}
            />
          )}

          {/* Card Content */}
          <motion.div
            className={`relative h-full rounded-[28px] ${
              isPrimary ? 'bg-[#0a0a0a]' : 'bg-[#fafafa]'
            }`}
            animate={{
              opacity: isOtherHovered ? 0.6 : 1,
            }}
            transition={{ duration: 0.3 }}
            style={{
              boxShadow: isPrimary
                ? isHovered
                  ? '0 20px 60px -15px rgba(0, 0, 0, 0.4)'
                  : '0 10px 40px -10px rgba(0, 0, 0, 0.3)'
                : isHovered
                ? '0 12px 40px -8px rgba(0, 0, 0, 0.12)'
                : '0 4px 20px -4px rgba(0, 0, 0, 0.08)',
            }}
          >
            {/* Popular Badge */}
            {isPrimary && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="inline-block px-4 py-1.5 bg-[#3b62ff] text-white text-xs font-semibold rounded-full uppercase tracking-wider shadow-lg">
                  Most Popular
                </span>
              </div>
            )}

            <div className="p-10">
              {/* Plan Name */}
              <h3
                className={`text-xl mb-2 ${isPrimary ? 'text-white' : 'text-black'}`}
                style={{ fontWeight: 600 }}
              >
                {plan.name}
              </h3>
              
              {/* Description */}
              <p className={`text-sm mb-8 ${isPrimary ? 'text-gray-400' : 'text-gray-600'}`}>
                {plan.description}
              </p>

              {/* Price */}
              <div className="mb-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={isYearly ? 'yearly' : 'monthly'}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-baseline"
                  >
                    <span
                      className={`text-5xl tracking-tight ${
                        isPrimary ? 'text-white' : 'text-black'
                      }`}
                      style={{ fontWeight: 700 }}
                    >
                      {formatPrice(price)}₫
                    </span>
                    <span
                      className={`text-base ml-2 ${
                        isPrimary ? 'text-gray-400' : 'text-gray-600'
                      }`}
                    >
                      /tháng
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 + idx * 0.05 }}
                    viewport={{ once: true }}
                    className={`flex items-start text-sm ${
                      isPrimary ? 'text-gray-300' : 'text-gray-700'
                    }`}
                    whileHover={{ x: 2 }}
                  >
                    <motion.div
                      className={`flex-shrink-0 w-5 h-5 mr-3 rounded-full flex items-center justify-center mt-0.5 ${
                        isPrimary ? 'bg-[#3b62ff]/20' : 'bg-gray-200'
                      }`}
                      whileHover={{
                        scale: 1.1,
                        backgroundColor: isPrimary ? 'rgba(59, 98, 255, 0.3)' : 'rgba(0, 0, 0, 0.1)',
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      <Check
                        className={`w-3 h-3 ${isPrimary ? 'text-[#3b62ff]' : 'text-black'}`}
                        strokeWidth={3}
                      />
                    </motion.div>
                    {feature}
                  </motion.li>
                ))}
              </ul>

              {/* CTA Button */}
              <Link to="/contact">
                <motion.button
                  className={`w-full py-3.5 text-sm font-medium rounded-full transition-all relative overflow-hidden ${
                    isPrimary
                      ? 'bg-[#3b62ff] text-white shadow-lg shadow-[#3b62ff]/30'
                      : 'bg-black text-white'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Shimmer Effect on Hover */}
                  {isPrimary && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: '100%' }}
                      transition={{ duration: 0.6 }}
                    />
                  )}
                  <span className="relative">Choose plan</span>
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
