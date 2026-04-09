import { Star } from 'lucide-react';

export function Results() {
  const stats = [
    { number: '500+', label: 'Vận động viên' },
    { number: '95%', label: 'Hoàn thành mục tiêu' },
    { number: '4.9/5', label: 'Đánh giá trung bình' },
    { number: '1000+', label: 'Cuộc đua hoàn thành' },
  ];

  const testimonials = [
    {
      name: 'Nguyễn Minh Tuấn',
      program: 'Marathon Training',
      result: 'Sub 3:30 - HCMC Marathon 2025',
      quote: 'Chương trình tập luyện từ GoPeaks đã giúp tôi cải thiện thành tích Marathon từ 4 giờ xuống còn 3 giờ 28 phút. Huấn luyện viên rất tận tâm và chuyên nghiệp.',
      image: 'https://images.unsplash.com/photo-1728454994668-62f1c3b56e78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmlhdGhsZXRlJTIwdHJhaW5pbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzczMjA5NzUyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 5,
    },
    {
      name: 'Trần Thu Hương',
      program: 'Triathlon Pro',
      result: 'Top 10 - Ironman 70.3 Vietnam',
      quote: 'Từ một người hoàn toàn mới với Triathlon, GoPeaks đã dẫn dắt tôi vượt qua Ironman 70.3 và đạt Top 10 age group. Không thể tin được!',
      image: 'https://images.unsplash.com/photo-1760462568873-068cb7ac908f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWNsaXN0JTIwbW91bnRhaW4lMjB0cmFpbmluZ3xlbnwxfHx8fDE3NzMyMDk3NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 5,
    },
    {
      name: 'Lê Hoàng Anh',
      program: 'Cycling Performance',
      result: 'National Champion - Road Racing',
      quote: 'Kế hoạch tập luyện khoa học và phân tích dữ liệu chi tiết đã giúp tôi nâng cao công suất và giành chức vô địch quốc gia.',
      image: 'https://images.unsplash.com/photo-1536922246289-88c42f957773?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwY29hY2hpbmclMjBwZXJzb25hbCUyMHRyYWluZXJ8ZW58MXx8fHwxNzczMjA5NzUzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 5,
    },
  ];

  return (
    <section id="results" className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2
          className="text-4xl md:text-5xl text-center mb-16 text-[var(--gopeaks-text-primary)] tracking-tight"
          style={{ fontWeight: 800 }}
        >
          CÂU CHUYỆN THÀNH CÔNG
        </h2>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl text-[var(--gopeaks-deep-blue)] mb-2" style={{ fontWeight: 800 }}>
                {stat.number}
              </div>
              <div className="text-[var(--gopeaks-text-secondary)]">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-[var(--gopeaks-light-grey)] rounded-2xl p-8 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-[var(--gopeaks-text-primary)]" style={{ fontWeight: 700 }}>
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-[var(--gopeaks-text-secondary)]">
                    {testimonial.program}
                  </p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[var(--gopeaks-cyan)] text-[var(--gopeaks-cyan)]" />
                ))}
              </div>

              <div className="mb-4 px-4 py-2 bg-white rounded-lg inline-block">
                <p className="text-sm text-[var(--gopeaks-deep-blue)]" style={{ fontWeight: 600 }}>
                  {testimonial.result}
                </p>
              </div>

              <p className="text-[var(--gopeaks-text-secondary)] italic">
                "{testimonial.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
