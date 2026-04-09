import { Facebook, Instagram, Youtube } from 'lucide-react'
import { Link } from 'react-router'

export function Footer() {
  return (
    <footer className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="md:col-span-2">

            {/* GOPEAKS Logo */}
            <img 
              src="https://res.cloudinary.com/dxai5ztql/image/upload/v1773042817/Gopeaks_Logo_3_c3x1yd.png"
              alt="GoPeaks"
              className="h-10 mb-6"
            />

            <p className="text-gray-400 max-w-md mb-6">
              Huấn luyện endurance chuyên nghiệp, giúp vận động viên đạt hiệu suất cao nhất.
            </p>

            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Facebook className="w-5 h-5"/>
              </a>

              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Instagram className="w-5 h-5"/>
              </a>

              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Youtube className="w-5 h-5"/>
              </a>
            </div>

          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-medium mb-4 text-white">
              Điều hướng
            </h4>

            <ul className="space-y-3">
              <li><Link to="/home" className="text-sm text-gray-400 hover:text-white transition-colors">Trang chủ</Link></li>
              <li><Link to="/services" className="text-sm text-gray-400 hover:text-white transition-colors">Dịch vụ</Link></li>
              <li><Link to="/programs" className="text-sm text-gray-400 hover:text-white transition-colors">Chương trình</Link></li>
              <li><Link to="/testimonials" className="text-sm text-gray-400 hover:text-white transition-colors">Đánh giá</Link></li>
              <li><Link to="/contact" className="text-sm text-gray-400 hover:text-white transition-colors">Liên hệ</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-medium mb-4 text-white">
              Liên hệ
            </h4>

            <ul className="space-y-3 text-sm text-gray-400">
              <li className="font-medium text-white">Gopeaks Thủ Thiêm</li>
              <li>21 Tố Hữu, Thủ Thiêm</li>
              <li>Thủ Đức, TP.HCM</li>
              <li className="pt-3 font-medium text-white">Fitzone Phú Mỹ Hưng</li>
              <li>210 Phạm Thái Bường, Q7</li>
              <li>TP.HCM</li>
              <li className="pt-3">0866 036 099</li>
              <li>Info@fitzone.vn</li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 GoPeaks. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="text-white font-medium">Coach</span>
            <span>·</span>
            <Link to="/camp" className="hover:text-white transition-colors">Training Camp</Link>
            <span>·</span>
            <span className="text-gray-600">Bike</span>
          </div>

          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">
              Điều khoản dịch vụ
            </a>

            <a href="#" className="hover:text-white transition-colors">
              Chính sách bảo mật
            </a>
          </div>
        </div>

      </div>
    </footer>
  )
}