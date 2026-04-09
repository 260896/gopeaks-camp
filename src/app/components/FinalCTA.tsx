import { Link } from 'react-router';

export function FinalCTA() {
  return (
    <section
      className="relative overflow-hidden py-20"
      style={{
        background: 'linear-gradient(135deg, var(--gopeaks-deep-blue) 0%, var(--gopeaks-royal-blue) 100%)',
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_16%,rgba(4,237,247,0.12),transparent_26%),radial-gradient(circle_at_88%_78%,rgba(4,237,247,0.10),transparent_30%)]" />

      <div className="relative z-10 mx-auto max-w-[900px] px-6 text-center">
        <h2 className="mb-5 text-4xl tracking-tight text-white md:text-5xl" style={{ fontWeight: 800 }}>
          Sẵn sàng chinh phục mục tiêu của bạn?
        </h2>
        <p className="mx-auto mb-9 max-w-2xl text-lg text-white/85">
          Hãy để GoPeaks đồng hành cùng bạn trên hành trình đạt đến đỉnh cao của chính mình.
        </p>

        <Link
          to="/contact"
          className="edge-glow-btn edge-glow-ready edge-glow-btn-light inline-flex rounded-full p-[1.5px]"
          style={{ fontWeight: 700, fontSize: '1.125rem' }}
        >
          <span className="edge-glow-btn__inner inline-flex items-center gap-2 rounded-full bg-white px-10 py-4 text-[var(--gopeaks-deep-blue)]">
            Đăng ký huấn luyện ngay
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  );
}
