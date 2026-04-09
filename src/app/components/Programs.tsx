import { useState } from 'react'
import { Clock, Calendar, Repeat, ArrowRight } from 'lucide-react'

export function Programs() {
  const [activeTab, setActiveTab] = useState('Running')

  const categories = ['Running', 'Cycling', 'Triathlon', 'Duathlon', 'Strength']

  const programs = {
    Running: [
      {
        level: 'Beginner',
        title: 'Chương Trình Khởi Đầu',
        goal: '5K - 10K',
        duration: '8-12 tuần',
        frequency: '3-4 buổi/tuần',
        description:
          'Phù hợp cho người mới bắt đầu chạy bộ, xây dựng nền tảng sức bền cơ bản.',
      },
      {
        level: 'Intermediate',
        title: 'Chương Trình Nâng Cao',
        goal: 'Half Marathon (21K)',
        duration: '12-16 tuần',
        frequency: '4-5 buổi/tuần',
        description:
          'Phát triển sức bền và tốc độ cho cự ly Half Marathon.',
      },
      {
        level: 'Advanced',
        title: 'Chương Trình Chuyên Nghiệp',
        goal: 'Marathon (42K)',
        duration: '16-20 tuần',
        frequency: '5-6 buổi/tuần',
        description:
          'Chuẩn bị chuyên nghiệp cho các giải Marathon lớn.',
      },
    ],

    Cycling: [
      {
        level: 'Beginner',
        title: 'Cycling Foundation',
        goal: '50K Distance',
        duration: '8-10 tuần',
        frequency: '3-4 buổi/tuần',
        description: 'Xây dựng kỹ năng và sức bền đạp xe cơ bản.',
      },
      {
        level: 'Intermediate',
        title: 'Century Ride Prep',
        goal: '100K Distance',
        duration: '12-14 tuần',
        frequency: '4-5 buổi/tuần',
        description: 'Chuẩn bị cho các chặng đua 100km.',
      },
      {
        level: 'Advanced',
        title: 'Road Racing',
        goal: 'Competitive Racing',
        duration: '16-20 tuần',
        frequency: '5-6 buổi/tuần',
        description:
          'Tập luyện chuyên nghiệp cho các giải đua xe đạp.',
      },
    ],

    Triathlon: [
      {
        level: 'Beginner',
        title: 'Sprint Triathlon',
        goal: 'Sprint Distance',
        duration: '12-14 tuần',
        frequency: '5-6 buổi/tuần',
        description: 'Kết hợp bơi, đạp xe, chạy cho người mới.',
      },
      {
        level: 'Intermediate',
        title: 'Olympic Triathlon',
        goal: 'Olympic Distance',
        duration: '16-18 tuần',
        frequency: '6-7 buổi/tuần',
        description:
          'Tập luyện cho cự ly Olympic tiêu chuẩn.',
      },
      {
        level: 'Advanced',
        title: 'Ironman Prep',
        goal: 'Ironman 70.3/140.6',
        duration: '20-24 tuần',
        frequency: '8-10 buổi/tuần',
        description:
          'Chuẩn bị cho các giải Ironman đầy thử thách.',
      },
    ],

    Duathlon: [
      {
        level: 'Beginner',
        title: 'Sprint Duathlon',
        goal: 'Sprint Distance',
        duration: '10-12 tuần',
        frequency: '4-5 buổi/tuần',
        description: 'Chạy - Đạp xe - Chạy cự ly ngắn.',
      },
      {
        level: 'Intermediate',
        title: 'Standard Duathlon',
        goal: 'Standard Distance',
        duration: '14-16 tuần',
        frequency: '5-6 buổi/tuần',
        description:
          'Phát triển sức mạnh cho Duathlon tiêu chuẩn.',
      },
      {
        level: 'Advanced',
        title: 'Long Course Duathlon',
        goal: 'Long Distance',
        duration: '18-20 tuần',
        frequency: '6-7 buổi/tuần',
        description:
          'Thách thức cự ly dài chuyên nghiệp.',
      },
    ],

    Strength: [
      {
        level: 'Beginner',
        title: 'Foundation Strength',
        goal: 'Basic Strength',
        duration: '8-10 tuần',
        frequency: '3 buổi/tuần',
        description:
          'Xây dựng sức mạnh nền tảng cho vận động viên.',
      },
      {
        level: 'Intermediate',
        title: 'Power Development',
        goal: 'Explosive Power',
        duration: '12-14 tuần',
        frequency: '4 buổi/tuần',
        description:
          'Phát triển sức mạnh bùng nổ và công suất.',
      },
      {
        level: 'Advanced',
        title: 'Elite Performance',
        goal: 'Peak Strength',
        duration: '16-18 tuần',
        frequency: '4-5 buổi/tuần',
        description:
          'Tối ưu hóa sức mạnh cho hiệu suất tối đa.',
      },
    ],
  }

  return (
    <section id="programs" className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">

        <h2
          className="text-4xl md:text-5xl text-center mb-16 text-[var(--gopeaks-text-primary)] tracking-tight"
          style={{ fontWeight: 800 }}
        >
          CHƯƠNG TRÌNH TẬP LUYỆN
        </h2>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                activeTab === category
                  ? 'bg-[var(--gopeaks-deep-blue)] text-white shadow-lg'
                  : 'bg-[var(--gopeaks-light-grey)] text-[var(--gopeaks-text-primary)] hover:bg-gray-200'
              }`}
              style={{ fontWeight: 600 }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Program Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {programs[activeTab as keyof typeof programs].map(
            (program, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className="text-sm text-[var(--gopeaks-cyan)] mb-2"
                  style={{ fontWeight: 700 }}
                >
                  {program.level.toUpperCase()}
                </div>

                <h3
                  className="text-2xl mb-4 text-[var(--gopeaks-text-primary)]"
                  style={{ fontWeight: 700 }}
                >
                  {program.title}
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-[var(--gopeaks-text-secondary)]">
                    <Calendar className="w-5 h-5 text-[var(--gopeaks-royal-blue)]" />
                    <span>Mục tiêu: {program.goal}</span>
                  </div>

                  <div className="flex items-center gap-3 text-[var(--gopeaks-text-secondary)]">
                    <Clock className="w-5 h-5 text-[var(--gopeaks-royal-blue)]" />
                    <span>Thời gian: {program.duration}</span>
                  </div>

                  <div className="flex items-center gap-3 text-[var(--gopeaks-text-secondary)]">
                    <Repeat className="w-5 h-5 text-[var(--gopeaks-royal-blue)]" />
                    <span>Tần suất: {program.frequency}</span>
                  </div>
                </div>

                <p className="text-[var(--gopeaks-text-secondary)] mb-6">
                  {program.description}
                </p>

                <button className="w-full px-6 py-3 bg-[var(--gopeaks-light-grey)] text-[var(--gopeaks-deep-blue)] rounded-full hover:bg-[var(--gopeaks-deep-blue)] hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group">
                  Tìm hiểu thêm
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )
          )}
        </div>

      </div>
    </section>
  )
}