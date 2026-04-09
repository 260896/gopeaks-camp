import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { Link } from 'react-router';
import { ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="flex items-center justify-center py-32 md:py-40">
        <div className="text-center px-6">
          <p className="text-[120px] leading-none tracking-tight text-gray-100" style={{ fontWeight: 800 }}>404</p>
          <h1 className="text-3xl md:text-4xl text-gray-900 mb-4 -mt-4" style={{ fontWeight: 700 }}>Trang không tồn tại</h1>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            Trang bạn đang tìm kiếm có thể đã bị xóa, đổi tên hoặc không khả dụng.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm text-white transition-all hover:-translate-y-0.5"
              style={{ fontWeight: 600, background: '#3b62ff', boxShadow: '0 12px 28px rgba(59,98,255,0.24)' }}
            >
              <Home className="w-4 h-4" />
              Về trang chủ
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm text-gray-700 border border-gray-200 hover:bg-gray-50 transition-all"
              style={{ fontWeight: 600 }}
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
