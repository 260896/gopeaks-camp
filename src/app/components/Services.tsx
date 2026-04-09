import { useState } from 'react';
import { Clock, Users, Activity, ArrowRight } from 'lucide-react';

export function Services() {
const [activeTab, setActiveTab] = useState('Coaching');

const categories = [
'Coaching',
'Data Analysis',
'Performance Testing',
'Race Preparation',
'Community',
];

const services = {
Coaching: [
{
level: 'Core Service',
title: 'Huấn Luyện Cá Nhân Hóa',
goal: 'Training Plan',
duration: 'Liên tục',
frequency: '3-6 buổi/tuần',
description:
'Huấn luyện cá nhân hóa dựa trên dữ liệu TrainingPeaks, phù hợp mục tiêu và thể trạng.',
},
{
level: 'Advanced',
title: 'Elite Coaching',
goal: 'High Performance',
duration: 'Theo mùa giải',
frequency: '5-8 buổi/tuần',
description:
'Huấn luyện nâng cao dành cho vận động viên hướng tới thành tích thi đấu.',
},
{
level: 'Pro',
title: '1-on-1 Coaching',
goal: 'Peak Performance',
duration: 'Tùy chỉnh',
frequency: 'Theo kế hoạch',
description:
'Làm việc trực tiếp cùng HLV để tối ưu toàn bộ chương trình tập luyện.',
},
],

```
'Data Analysis': [
  {
    level: 'Core Service',
    title: 'Training Data Analysis',
    goal: 'Performance Insight',
    duration: 'Theo tuần',
    frequency: 'Phân tích định kỳ',
    description:
      'Phân tích dữ liệu từ TrainingPeaks, Garmin, Strava để đánh giá hiệu suất.',
  },
  {
    level: 'Advanced',
    title: 'Load Management',
    goal: 'Optimal Training Load',
    duration: 'Theo chu kỳ',
    frequency: 'Cập nhật liên tục',
    description:
      'Theo dõi Training Stress Score và quản lý tải tập luyện khoa học.',
  },
  {
    level: 'Pro',
    title: 'Race Data Review',
    goal: 'Performance Optimization',
    duration: 'Sau mỗi giải',
    frequency: 'Theo sự kiện',
    description:
      'Phân tích dữ liệu thi đấu để cải thiện chiến thuật và pacing.',
  },
],

'Performance Testing': [
  {
    level: 'Core Service',
    title: 'Fitness Assessment',
    goal: 'Baseline Fitness',
    duration: '1 buổi',
    frequency: 'Theo nhu cầu',
    description:
      'Đánh giá VO2max, FTP và các chỉ số nền tảng cho chương trình tập.',
  },
  {
    level: 'Advanced',
    title: 'Lactate Threshold Test',
    goal: 'Training Zones',
    duration: '1 buổi',
    frequency: '3-6 tháng/lần',
    description:
      'Xác định vùng cường độ tập luyện chính xác dựa trên ngưỡng lactate.',
  },
  {
    level: 'Pro',
    title: 'Full Performance Lab',
    goal: 'Elite Metrics',
    duration: '2-3 giờ',
    frequency: 'Theo mùa giải',
    description:
      'Đánh giá toàn diện hiệu suất vận động viên chuyên nghiệp.',
  },
],

'Race Preparation': [
  {
    level: 'Core Service',
    title: 'Race Strategy',
    goal: 'Optimal Pacing',
    duration: '4-8 tuần',
    frequency: 'Theo chương trình',
    description:
      'Xây dựng chiến thuật thi đấu cho marathon, triathlon và cycling.',
  },
  {
    level: 'Advanced',
    title: 'Race Simulation',
    goal: 'Competition Readiness',
    duration: 'Theo chu kỳ',
    frequency: 'Theo kế hoạch',
    description:
      'Mô phỏng điều kiện thi đấu để chuẩn bị tâm lý và thể lực.',
  },
  {
    level: 'Pro',
    title: 'Elite Race Prep',
    goal: 'Peak Race Day',
    duration: '12-16 tuần',
    frequency: '5-7 buổi/tuần',
    description:
      'Chương trình chuẩn bị thi đấu chuyên nghiệp cho các giải lớn.',
  },
],

Community: [
  {
    level: 'Core Service',
    title: 'Group Training',
    goal: 'Consistency',
    duration: 'Liên tục',
    frequency: '2-3 buổi/tuần',
    description:
      'Tập luyện cùng cộng đồng GoPeaks để duy trì động lực.',
  },
  {
    level: 'Advanced',
    title: 'Training Camps',
    goal: 'Skill Development',
    duration: '2-5 ngày',
    frequency: 'Theo sự kiện',
    description:
      'Các trại tập luyện chuyên sâu dành cho runner và triathlete.',
  },
  {
    level: 'Pro',
    title: 'Elite Community',
    goal: 'High Performance',
    duration: 'Theo mùa giải',
    frequency: 'Theo chương trình',
    description:
      'Mạng lưới vận động viên hiệu suất cao của GoPeaks.',
  },
],
```

};

return ( <section id="services" className="py-24 bg-white"> <div className="max-w-[1200px] mx-auto px-6">
<h2
className="text-4xl md:text-5xl text-center mb-16 text-[var(--gopeaks-text-primary)] tracking-tight"
style={{ fontWeight: 800 }}
>
DỊCH VỤ GOPEAKS </h2>

```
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

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {services[activeTab as keyof typeof services].map((service, index) => (
        <div
          key={index}
          className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          <div className="text-sm text-[var(--gopeaks-cyan)] mb-2" style={{ fontWeight: 700 }}>
            {service.level.toUpperCase()}
          </div>

          <h3 className="text-2xl mb-4 text-[var(--gopeaks-text-primary)]" style={{ fontWeight: 700 }}>
            {service.title}
          </h3>

          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-3 text-[var(--gopeaks-text-secondary)]">
              <Users className="w-5 h-5 text-[var(--gopeaks-royal-blue)]" />
              <span>Mục tiêu: {service.goal}</span>
            </div>

            <div className="flex items-center gap-3 text-[var(--gopeaks-text-secondary)]">
              <Clock className="w-5 h-5 text-[var(--gopeaks-royal-blue)]" />
              <span>Thời gian: {service.duration}</span>
            </div>

            <div className="flex items-center gap-3 text-[var(--gopeaks-text-secondary)]">
              <Activity className="w-5 h-5 text-[var(--gopeaks-royal-blue)]" />
              <span>Tần suất: {service.frequency}</span>
            </div>
          </div>

          <p className="text-[var(--gopeaks-text-secondary)] mb-6">
            {service.description}
          </p>

          <button className="w-full px-6 py-3 bg-[var(--gopeaks-light-grey)] text-[var(--gopeaks-deep-blue)] rounded-full hover:bg-[var(--gopeaks-deep-blue)] hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group">
            Tìm hiểu thêm
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      ))}
    </div>
  </div>
</section>
```

);
}
