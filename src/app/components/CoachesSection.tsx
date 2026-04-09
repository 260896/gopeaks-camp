import { Link } from 'react-router';
import { ArrowRight, Award, Star } from 'lucide-react';
import { useState } from 'react';

const PRIMARY_BLUE = '#3b62ff';

const featuredCoaches = [
  {
    id: 'nicholas-chase',
    name: 'Nicholas Chase',
    role: 'Head Coach - Pro Triathlete',
    image: 'https://images.unsplash.com/photo-1552533406-9b4d6ea08df6?w=600&q=80',
    disciplines: ['Bơi', 'Đạp', 'Chạy'],
    certifications: ['USAT Level 2', 'TrainingPeaks', 'Ironman'],
    experience: '15 năm',
    rating: 4.9,
    students: 120,
    excerpt: 'Chuyên gia huấn luyện Ironman với hơn 15 năm kinh nghiệm, đã giúp hơn 120 VĐV hoàn thành mục tiêu.',
    featured: true,
  },
  {
    id: 'minh-nguyen',
    name: 'Nguyễn Văn Minh',
    role: 'Cycling Coach & Performance Analyst',
    image: 'https://images.unsplash.com/photo-1719652345881-04da3ffb9167?w=600&q=80',
    disciplines: ['Đạp', 'Performance'],
    certifications: ['USA Cycling L2', 'Power Analysis'],
    experience: '12 năm',
    rating: 4.8,
    students: 95,
    excerpt: 'Chuyên gia phân tích công suất và tối ưu hiệu suất cho xe đạp.',
    featured: false,
  },
  {
    id: 'tran-le',
    name: 'Trần Thị Lê',
    role: 'Running Coach & Nutrition Expert',
    image: 'https://images.unsplash.com/photo-1680024433473-3a526907d7a5?w=600&q=80',
    disciplines: ['Chạy', 'Dinh dưỡng'],
    certifications: ['RRCA', 'Sports Nutrition'],
    experience: '10 năm',
    rating: 4.9,
    students: 85,
    excerpt: 'Chuyên gia chạy marathon và dinh dưỡng thể thao.',
    featured: false,
  },
];

export function CoachesSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const mainCoach = featuredCoaches[0];
  const sideCoaches = featuredCoaches.slice(1);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase mb-3" style={{ color: PRIMARY_BLUE }}>
            Đội ngũ chuyên gia
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 leading-[1.05] text-gray-900">
            Gặp gỡ huấn luyện viên<br />
            <span className="text-gray-300">hàng đầu của chúng tôi.</span>
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Được đào tạo bài bản, chứng nhận quốc tế, và giàu kinh nghiệm thực chiến.
          </p>
        </div>

        {/* Grid Layout: 1 large + 2 small */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Large Featured Coach Card */}
          <Link
            to={`/coaches/${mainCoach.id}`}
            className="group relative block lg:row-span-2"
            onMouseEnter={() => setHoveredCard(0)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl h-full">
              {/* Image */}
              <div className="relative overflow-hidden bg-gray-100 h-[500px] lg:h-full">
                <img
                  src={mainCoach.image}
                  alt={mainCoach.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/0" />
                
                {/* Featured badge */}
                <div className="absolute top-6 left-6">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full text-white" style={{ background: 'rgba(59,98,255,0.95)', backdropFilter: 'blur(10px)' }}>
                    <Star className="w-4 h-4 fill-white" />
                    Featured Coach
                  </span>
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {mainCoach.disciplines.map((disc, idx) => (
                      <span key={idx} className="text-xs font-medium px-3 py-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', backdropFilter: 'blur(8px)' }}>
                        {disc}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-3xl font-bold mb-2 text-white">
                    {mainCoach.name}
                  </h3>
                  <p className="text-sm text-white/80 mb-4">{mainCoach.role}</p>

                  <div className="flex items-center gap-6 mb-6 text-sm text-white/90">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4" />
                      <span>{mainCoach.experience}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{mainCoach.rating}</span>
                    </div>
                    <div>
                      <span>{mainCoach.students} VĐV</span>
                    </div>
                  </div>

                  <p className="text-sm text-white/90 leading-relaxed mb-6 line-clamp-2">
                    {mainCoach.excerpt}
                  </p>

                  {/* Certifications */}
                  <div className="flex flex-wrap gap-2 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    {mainCoach.certifications.map((cert, idx) => (
                      <span key={idx} className="text-[11px] font-medium px-2.5 py-1 rounded-full border border-white/30 text-white/90">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Arrow icon */}
                <div className="absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300" style={{ background: PRIMARY_BLUE, boxShadow: '0 8px 24px rgba(59,98,255,0.40)' }}>
                  <ArrowRight className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </Link>

          {/* Small Coach Cards */}
          {sideCoaches.map((coach, idx) => (
            <Link
              key={coach.id}
              to={`/coaches/${coach.id}`}
              className="group relative block"
              onMouseEnter={() => setHoveredCard(idx + 1)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                {/* Image */}
                <div className="relative overflow-hidden bg-gray-100" style={{ aspectRatio: '4/3' }}>
                  <img
                    src={coach.image}
                    alt={coach.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
                  
                  {/* Certifications badges */}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    {coach.certifications.slice(0, 2).map((cert, certIdx) => (
                      <span key={certIdx} className="text-[10px] font-medium px-2 py-1 rounded-full" style={{ background: 'rgba(255,255,255,0.18)', color: 'white', backdropFilter: 'blur(8px)' }}>
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    {coach.disciplines.map((disc, discIdx) => (
                      <span key={discIdx} className="text-xs font-medium px-2.5 py-1 rounded-full" style={{ background: '#f3f4f6', color: PRIMARY_BLUE }}>
                        {disc}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-xl font-bold mb-1 text-gray-900 transition-colors duration-200 group-hover:text-[#3b62ff]">
                    {coach.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">{coach.role}</p>

                  <div className="flex items-center gap-4 mb-4 text-xs text-gray-400">
                    <div className="flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" />
                      <span>{coach.experience}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="text-gray-900 font-medium">{coach.rating}</span>
                    </div>
                    <div>
                      <span>{coach.students} VĐV</span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
                    {coach.excerpt}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            to="/coaches"
            className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-[1.04]"
            style={{ background: PRIMARY_BLUE, color: 'white' }}
          >
            Xem tất cả huấn luyện viên
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
