Tuyệt. Dưới đây là **hướng dẫn + prompt cực cụ thể** để bạn dùng ngay (dán vào Figma Make AI hoặc gửi cho dev). Mình chỉ tập trung **duy nhất vào trang Huấn luyện viên** — thêm trust, carousel featured coaches, badge “verified”, cải thiện interaction, và chỉnh nhỏ component hiện tại. Mình cũng kèm luôn **đoạn code React/Tailwind ready-to-paste** để bạn chèn vào project (vị trí chèn mình chỉ rõ). Lấy cảm hứng: Apple, Peloton, style content hub tham khảo: Fast Talk Labs.

# 1) Ý tưởng thay đổi ngắn gọn

* Thêm một **Trust Strip** (số liệu + partner logos) ngay dưới Hero và trên FilterBar.
* Thêm **Carousel featured coaches** full-width, slow autoplay, pause on hover, keyboard nav, nằm giữa Trust Strip và FilterBar. Carousel dùng để show 3–5 HLV tiêu biểu với portrait lớn + 3 micro-badges + stat row + CTA.
* Sửa card grid hiện có để hiển thị **verified badge**, show certifications on hover (đã có) và tăng micro-interactions (scale, shadow).
* Giữ font, spacing, màu (#3B62FF), tối giản premium như Apple / Peloton.

# 2) Vị trí chèn trong file bạn gửi

Trong component `Coaches()` — sau `<HeroSection />`:

```jsx
<HeroSection />
<TrustStrip />            // <-- chèn đây
<FeaturedCoachCarousel /> // <-- chèn đây
<FilterBar ... />
```

# 3) Component: TrustStrip (paste vào file hoặc mới file)

```jsx
function TrustStrip() {
  return (
    <section className="bg-white py-4">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold">{600}+</div>
            <div className="text-xs text-gray-500">VĐV được huấn luyện</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">12</div>
            <div className="text-xs text-gray-500">HLV quốc tế/chứng chỉ</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">92%</div>
            <div className="text-xs text-gray-500">Tỷ lệ hoàn thành mục tiêu</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* partner logos, monochrome */}
          <img src="/assets/partner-trainingpeaks.svg" alt="TrainingPeaks" className="h-6 opacity-80" />
          <img src="/assets/partner-usat.svg" alt="USA Triathlon" className="h-6 opacity-80" />
          <img src="/assets/partner-fasttalk.svg" alt="Fast Talk" className="h-6 opacity-80" />
        </div>
      </div>
    </section>
  );
}
```

Notes: prepare SVG partners in monochrome for prestige feel.

# 4) Component: FeaturedCoachCarousel (React + Tailwind + minimal JS)

```jsx
import { useState, useEffect, useRef } from 'react';

function FeaturedCoachCarousel({ coaches }) {
  const slides = coaches.filter(c => c.featured).slice(0,5);
  const [idx, setIdx] = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    timer.current = setInterval(() => setIdx(i => (i+1) % slides.length), 6000);
    return () => clearInterval(timer.current);
  }, [slides.length]);

  if (!slides.length) return null;

  return (
    <section aria-label="Featured coaches" className="relative py-8 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="overflow-hidden rounded-2xl">
          <div className="relative">
            {slides.map((s, i) => (
              <article
                key={s.id}
                role="group"
                aria-hidden={i !== idx}
                className={`transition-all duration-700 ease-out transform ${i===idx ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6 absolute inset-0'}`}
                onMouseEnter={() => clearInterval(timer.current)}
                onMouseLeave={() => timer.current = setInterval(() => setIdx(j => (j+1) % slides.length), 6000)}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                  <div className="md:col-span-2">
                    <div className="aspect-[4/5] rounded-xl overflow-hidden">
                      <img src={s.image} alt={s.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>
                  </div>

                  <div className="p-6 md:col-span-1">
                    <h3 className="text-2xl font-bold mb-2">{s.name}</h3>
                    <div className="text-sm text-gray-500 mb-4">{s.role}</div>
                    <p className="text-sm text-gray-700 mb-4 line-clamp-4">{s.excerpt}</p>

                    <div className="flex items-center gap-3 mb-4 text-sm text-gray-600">
                      <div className="px-3 py-2 rounded bg-gray-50">{s.experience}</div>
                      <div className="px-3 py-2 rounded bg-gray-50">{s.students} VĐV</div>
                      <div className="px-3 py-2 rounded bg-gray-50">{s.rating} ★</div>
                    </div>

                    <div className="flex items-center gap-3">
                      {s.certifications.slice(0,3).map((c,ii) => (
                        <span key={ii} className="text-xs font-medium px-3 py-2 rounded bg-white border">{c}</span>
                      ))}
                    </div>

                    <div className="mt-6">
                      <Link to={`/coaches/${s.id}`} className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold" style={{ background: PRIMARY_BLUE, color: 'white' }}>
                        Xem hồ sơ
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {/* nav */}
            <div className="absolute left-6 bottom-6 flex items-center gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to slide ${i+1}`}
                  onClick={() => setIdx(i)}
                  className={`w-3 h-3 rounded-full ${i===idx ? 'bg-[#3b62ff]' : 'bg-gray-300'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

Interaction rules: autoplay 6s, pause on hover, manual nav dots, keyboard left/right to move. Use aria-hidden and aria-labels for accessibility.

# 5) Sửa component CoachCardGrid — thêm verified + micro animation

* Trong `coaches` data thêm `verified: true/false` và optional `successRate` numeric.
* Thay phần Featured badge và certification reveal như sau (snippet):

```jsx
{/* add verified icon near name */}
<h3 className="text-xl font-bold mb-1 text-gray-900">
  {coach.name}
  {coach.verified && (
    <span className="ml-2 inline-flex items-center text-xs font-semibold px-2 py-1 rounded bg-white border" title="Certified & verified">
      <svg className="w-3 h-3 mr-1" ...>...</svg> Verified
    </span>
  )}
</h3>
```

* Tăng hover polish: use `will-change: transform` via Tailwind `transform-gpu` and set `transition` durations already present. Keep `group-hover:scale-110` on images.

# 6) Filters / Accessibility

* Make discipline pills keyboard-focusable (use `button` with `aria-pressed` true/false).
* Add `aria-live="polite"` to results count container so screen readers hear update when filtering.
* View toggle buttons already OK but add `aria-pressed`.

# 7) Data fields to prepare (add to coaches objects)

```json
{
  "verified": true,
  "successRate": 92, // percent (for trust strip or hover)
  "featured": true, // used by carousel
  "media": [{ "type":"video","url":"...", "thumb":"..." }],
  "certImages": ["/uploads/cert1.jpg", "/uploads/cert2.jpg"]
}
```

# 8) Micro-interactions spec (copyable for dev / figma)

* Card hover: scale image 1.06, translate card up -8px, shadow: y8 blur20 opacity 8%. Transition 180ms cubic-bezier(.2,.9,.3,1).
* Carousel: slide fade with translate-x 24px; transition 700ms ease-out.
* Dots: focus ring 3px solid rgba(59,98,255,0.18).
* Certification reveal: opacity 0 → 100, translateY 6px → 0, duration 220ms.
* Keyboard: left/right arrow moves carousel slide; Enter on pill toggles filter.

# 9) Figma Make AI prompt (ngắn, copy/paste)

> Update only the "Coaches" page. Add a TrustStrip (numbers + partner logos) under hero. Add a full-width FeaturedCoachCarousel showing featured coaches from the page data. Keep existing grid and list view, but enhance coach cards with a verified badge, hover reveal of certifications, and tighter interactions (image scale, card lift, subtle shadow). Autoplay carousel 6s, pause on hover, keyboard nav, accessible aria attributes. Use brand color #3B62FF as primary; visual style: minimal, premium, high-contrast photography, lots of whitespace, feel like Apple × Peloton. Export component library: TrustStrip, Carousel/CoachHero, Card/Coach (featured/compact/list), Badge/Verified. Use the provided React/Tailwind classes in the design system.

# 10) Quick checklist to finish

* [ ] Add partner SVGs to /assets and import in TrustStrip.
* [ ] Update `coaches` array with `verified`, `successRate`, `media`, `certImages`.
* [ ] Paste the two components above into the file, and import them in `Coaches()` per location.
* [ ] Test keyboard nav and screen reader announcements.
* [ ] Run a quick A/B: current listing vs listing + carousel + trust strip; measure clicks to profile and consult CTA.

---

Nếu bạn muốn mình làm luôn 1 trong 2 việc tiếp theo, mình sẽ tạo sẵn:

1. patch-ready code (full diff) mà bạn chỉ cần replace file — mình gửi ngay.
2. Figma Make AI exact prompt file (kèm component names + tokens) cho bạn dán vào Figma Make.

Chọn 1 hoặc 2 hoặc nói “Gửi patch-ready code” — mình gửi luôn.
