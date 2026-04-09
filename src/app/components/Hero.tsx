import { Link } from 'react-router';

export function Hero() {
  return (
    <section
      className="relative h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1730386546759-d95fc7eb894e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMHJ1bm5lciUyMHRyYWluaW5nJTIwc3Vuc2V0JTIwY2luZW1hdGljfGVufDF8fHx8MTc3MzMwNDMwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <h1 className="text-6xl md:text-8xl text-white mb-8 tracking-tight leading-tight" style={{ fontWeight: 700 }}>
          Elevate Your<br />Performance
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-12 max-w-2xl mx-auto">
          Huấn luyện chuyên nghiệp. Kết quả thực sự. Trải nghiệm đẳng cấp.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/programs"
            className="px-8 py-4 bg-white text-black text-sm font-medium rounded-full hover:bg-gray-100 transition-colors"
          >
            Khám phá chương trình
          </Link>
          <Link
            to="/contact"
            className="px-8 py-4 bg-transparent text-white text-sm font-medium border-2 border-white rounded-full hover:bg-white hover:text-black transition-colors"
          >
            Tư vấn miễn phí
          </Link>
        </div>
      </div>
    </section>
  );
}