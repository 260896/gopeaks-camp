import { Check } from 'lucide-react';

export function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: '2.500.000',
      period: 'tháng',
      features: [
        'Kế hoạch tập luyện cơ bản',
        'Hỗ trợ qua email',
        'Truy cập app di động',
        'Báo cáo tiến độ hàng tháng',
        'Tư vấn dinh dưỡng cơ bản',
      ],
      highlighted: false,
    },
    {
      name: 'Professional',
      price: '4.500.000',
      period: 'tháng',
      features: [
        'Kế hoạch tập luyện cá nhân hóa',
        'Huấn luyện viên riêng 1-1',
        'Hỗ trợ 24/7',
        'Phân tích dữ liệu chi tiết',
        'Tư vấn dinh dưỡng chuyên sâu',
        'Kế hoạch phục hồi',
        'Buổi tập nhóm hàng tuần',
      ],
      highlighted: true,
    },
    {
      name: 'Elite',
      price: '8.500.000',
      period: 'tháng',
      features: [
        'Tất cả tính năng Professional',
        'Coaching không giới hạn',
        'Phân tích sinh học học nâng cao',
        'Chiến lược thi đấu',
        'Tư vấn thiết bị chuyên nghiệp',
        'Camp tập huấn định kỳ',
        'Ưu tiên hỗ trợ',
      ],
      highlighted: false,
    },
  ];

  return (
    <section className="py-24 bg-[var(--gopeaks-light-grey)]">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2
          className="text-4xl md:text-5xl text-center mb-16 text-[var(--gopeaks-text-primary)] tracking-tight"
          style={{ fontWeight: 800 }}
        >
          GÓI HUẤN LUYỆN
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 transition-all duration-300 ${
                plan.highlighted
                  ? 'border-2 border-[var(--gopeaks-royal-blue)] shadow-2xl scale-105 md:scale-110 relative'
                  : 'border border-gray-200 hover:shadow-xl'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[var(--gopeaks-cyan)] text-[var(--gopeaks-deep-blue)] px-4 py-1 rounded-full text-sm" style={{ fontWeight: 700 }}>
                  PHỔ BIẾN NHẤT
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl mb-4 text-[var(--gopeaks-text-primary)]" style={{ fontWeight: 700 }}>
                  {plan.name}
                </h3>
                <div className="flex items-end justify-center gap-1 mb-2">
                  <span className="text-5xl text-[var(--gopeaks-deep-blue)]" style={{ fontWeight: 800 }}>
                    {plan.price}
                  </span>
                  <span className="text-[var(--gopeaks-text-secondary)] mb-2">₫/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-[var(--gopeaks-cyan)]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-[var(--gopeaks-deep-blue)]" />
                    </div>
                    <span className="text-[var(--gopeaks-text-secondary)]">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full px-6 py-4 rounded-full transition-all duration-300 ${
                  plan.highlighted
                    ? 'edge-glow-btn bg-[var(--gopeaks-deep-blue)] text-white transform hover:scale-[1.02]'
                    : 'bg-[var(--gopeaks-light-grey)] text-[var(--gopeaks-deep-blue)] hover:bg-[var(--gopeaks-deep-blue)] hover:text-white'
                }`}
                style={{ fontWeight: 600 }}
              >
                Chọn gói {plan.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
