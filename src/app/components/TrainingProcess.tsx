import { ClipboardCheck, PenTool, Activity, TrendingUp, Trophy } from 'lucide-react';

export function TrainingProcess() {
  const steps = [
    {
      icon: ClipboardCheck,
      title: 'Consultation & Assessment',
      description: 'Đánh giá thể lực và mục tiêu cá nhân',
    },
    {
      icon: PenTool,
      title: 'Program Design',
      description: 'Thiết kế chương trình tập luyện phù hợp',
    },
    {
      icon: Activity,
      title: 'Training Execution',
      description: 'Thực hiện kế hoạch tập luyện',
    },
    {
      icon: TrendingUp,
      title: 'Monitoring & Adjustment',
      description: 'Theo dõi và điều chỉnh liên tục',
    },
    {
      icon: Trophy,
      title: 'Achieve Performance Goals',
      description: 'Đạt được mục tiêu hiệu suất',
    },
  ];

  return (
    <section className="py-24 bg-[var(--gopeaks-light-grey)]">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2
          className="text-4xl md:text-5xl text-center mb-16 text-[var(--gopeaks-text-primary)] tracking-tight"
          style={{ fontWeight: 800 }}
        >
          QUY TRÌNH HUẤN LUYỆN
        </h2>

        {/* Desktop Timeline */}
        <div className="hidden lg:flex items-start justify-between relative">
          {/* Connection Line */}
          <div className="absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--gopeaks-deep-blue)] via-[var(--gopeaks-royal-blue)] to-[var(--gopeaks-cyan)]"></div>

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="flex flex-col items-center w-1/5 relative">
                {/* Icon Circle */}
                <div className="w-24 h-24 bg-white border-4 border-[var(--gopeaks-deep-blue)] rounded-full flex items-center justify-center mb-6 relative z-10 shadow-lg">
                  <Icon className="w-10 h-10 text-[var(--gopeaks-deep-blue)]" />
                </div>
                {/* Step Number */}
                <div className="text-sm text-[var(--gopeaks-cyan)] mb-2" style={{ fontWeight: 700 }}>
                  BƯỚC {index + 1}
                </div>
                {/* Title */}
                <h3 className="text-center mb-2 text-[var(--gopeaks-text-primary)]" style={{ fontWeight: 700 }}>
                  {step.title}
                </h3>
                {/* Description */}
                <p className="text-sm text-center text-[var(--gopeaks-text-secondary)]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-white border-4 border-[var(--gopeaks-deep-blue)] rounded-full flex items-center justify-center shadow-lg flex-shrink-0">
                    <Icon className="w-7 h-7 text-[var(--gopeaks-deep-blue)]" />
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-0.5 h-full bg-[var(--gopeaks-royal-blue)] mt-2"></div>
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <div className="text-sm text-[var(--gopeaks-cyan)] mb-1" style={{ fontWeight: 700 }}>
                    BƯỚC {index + 1}
                  </div>
                  <h3 className="mb-2 text-[var(--gopeaks-text-primary)]" style={{ fontWeight: 700 }}>
                    {step.title}
                  </h3>
                  <p className="text-sm text-[var(--gopeaks-text-secondary)]">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
