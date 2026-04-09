'use client';

import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from '../../lib/nextNavigation';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';

import { CampNavigation } from '../../components/CampNavigation';
import { CampFooter } from '../../components/CampFooter';
import { ChatBubble } from '../../components/ChatBubble';
import {
  BRAND,
  DataPill,
  PageContainer,
  PageHero,
  PrimaryLinkButton,
  Reveal,
  VisualReveal,
} from '../../components/camp/CampSiteUI';
import { CAMP_IMAGES, UPCOMING_CAMPS, getCampById } from '../../data/campData';
import { usePageSEO } from '../../hooks/usePageSEO';

const TOTAL_STEPS = 4;

type FormState = {
  camp: string;
  discipline: string;
  level: string;
  experience: string;
  goals: string;
  roomType: string;
  companion: string;
  travelSupport: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
};

const initialForm: FormState = {
  camp: '',
  discipline: '',
  level: '',
  experience: '',
  goals: '',
  roomType: 'shared',
  companion: 'no',
  travelSupport: 'standard',
  name: '',
  email: '',
  phone: '',
  notes: '',
};

function StepIndicator({ step, onGoTo }: { step: number; onGoTo: (s: number) => void }) {
  const labels = ['Camp', 'Athlete', 'Stay', 'Liên hệ'];

  return (
    <div className="mb-8 flex flex-wrap items-center gap-3">
      {labels.map((label, index) => {
        const completed = index < step;
        const active = index === step;
        const reachable = index <= step;

        return (
          <button
            key={label}
            type="button"
            disabled={!reachable}
            onClick={() => onGoTo(index)}
            className={`flex items-center gap-3 transition-opacity ${reachable ? 'cursor-pointer hover:opacity-80' : 'cursor-default'}`}
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${
                reachable ? 'text-white' : 'bg-slate-200 text-slate-400'
              }`}
              style={reachable ? { background: 'linear-gradient(135deg, #2C4ACE, #162E97)' } : {}}
            >
              {completed ? <Check className="h-4 w-4" /> : index + 1}
            </div>
            <span className={`text-sm ${active ? 'font-semibold text-slate-950' : 'text-slate-400'}`}>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

function FieldLabel({ children }: { children: string }) {
  return <label className="mb-2 block text-sm font-medium text-slate-700">{children}</label>;
}

function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-[22px] border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition-colors focus:border-[#2C4ACE]"
      />
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-[22px] border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition-colors focus:border-[#2C4ACE]"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function TextareaField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={4}
        className="w-full resize-none rounded-[22px] border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition-colors focus:border-[#2C4ACE]"
      />
    </div>
  );
}

export default function Apply() {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const campParam = searchParams.get('camp');
    if (campParam) {
      setForm((current) => ({ ...current, camp: campParam }));
      setStep(1);
    }
  }, [searchParams]);

  usePageSEO(
    'Đăng ký camp | Form tư vấn và giữ chỗ training camp Gopeaks',
    'Đăng ký camp, nhận tư vấn về điểm đến, lưu trú, người đi cùng và gói phù hợp cho training camp hoặc race-cation cùng Gopeaks.',
  );

  const selectedCamp = useMemo(() => getCampById(form.camp), [form.camp]);

  const update = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const hasValidEmail = !form.email.trim() || /\S+@\S+\.\S+/.test(form.email.trim());
  const isStepValid =
    step === 0
      ? Boolean(form.camp)
      : step === 1
        ? Boolean(form.discipline && form.level && (form.experience.trim() || form.goals.trim()))
        : step === 2
          ? Boolean(form.roomType && form.companion && form.travelSupport)
          : Boolean(form.name.trim() && (form.phone.trim() || form.email.trim()) && hasValidEmail);

  const stepHint =
    step === 0
      ? 'Chọn camp trước để team tư vấn đúng lịch và đúng mức ngân sách.'
      : step === 1
        ? 'Chỉ cần cho team biết nền tảng hiện tại và mục tiêu gần nhất.'
        : step === 2
          ? 'Bước này giúp team chốt đúng option lưu trú và người đi cùng.'
          : 'Để lại ít nhất một kênh liên hệ để team giữ chỗ và phản hồi.';

  const next = () => setStep((current) => Math.min(TOTAL_STEPS - 1, current + 1));
  const prev = () => setStep((current) => Math.max(0, current - 1));
  const submit = () => setSubmitted(true);

  if (submitted) {
    return (
      <div className="min-h-screen overflow-x-hidden bg-[#f4f7ff] text-slate-950">
        <CampNavigation />
        <PageHero
          eyebrow="Đã nhận đăng ký"
          title={<>Team đã nhận thông tin của bạn.</>}
          description="Gopeaks sẽ liên hệ lại để xác nhận camp, chỗ còn và bước tiếp theo."
          image={selectedCamp?.image ?? CAMP_IMAGES.resort}
          chips={selectedCamp ? [selectedCamp.title, selectedCamp.date] : ['Gopeaks Training Camp']}
          metrics={[
            { label: 'Phản hồi dự kiến', value: 'Trong 24 giờ' },
            { label: 'Kênh liên hệ', value: form.email || form.phone || 'Thông tin đã điền' },
            { label: 'Camp đã chọn', value: selectedCamp?.destinationName ?? 'Đang tư vấn' },
            { label: 'Bước tiếp theo', value: 'Xác nhận chỗ' },
          ]}
          compact
        />

        <section className="bg-white py-16 text-slate-950">
          <PageContainer>
            <div className="mx-auto max-w-3xl">
              <h2 className="text-[clamp(1.8rem,4vw,3rem)] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                Bước tiếp theo
              </h2>
              <ul className="mt-6 divide-y divide-slate-200">
                {[
                  'Team kiểm tra chỗ còn và gói phù hợp với nhu cầu của bạn.',
                  'Bạn sẽ được liên hệ để xác nhận lịch, lưu trú và các lưu ý quan trọng.',
                  'Sau khi chốt, team gửi hướng dẫn chuẩn bị và checklist thật ngắn gọn.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 py-3 text-sm leading-7 text-slate-600">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#2C4ACE]" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <PrimaryLinkButton to="/camps">Xem thêm camp</PrimaryLinkButton>
                <Link
                  to="/"
                  className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700"
                >
                  Về trang chủ
                </Link>
              </div>
            </div>
          </PageContainer>
        </section>

        <CampFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f7ff] text-slate-950">
      <CampNavigation />

      <PageHero
        eyebrow="Đăng ký camp"
        title={<>Đặt chỗ.</>}
        description="Để lại thông tin — team xác nhận chỗ và liên hệ lại trong 24 giờ."
        image={selectedCamp?.image ?? CAMP_IMAGES.coastalRoad}
        chips={selectedCamp ? [selectedCamp.title, selectedCamp.date] : ['Chọn camp phù hợp trước']}
        metrics={[
          { label: 'Camp hiện mở', value: String(TOTAL_STEPS > 0 ? 3 : 3) },
          { label: 'Chỗ mỗi camp', value: 'Giới hạn' },
          { label: 'Phản hồi', value: 'Trong 24h' },
          { label: 'Tư vấn', value: 'Miễn phí' },
        ]}
        compact
      />

      <section className="bg-white py-16 text-slate-950">
        <PageContainer>
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[28px] border border-slate-200/70 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.05)] md:p-8">
              <StepIndicator step={step} onGoTo={setStep} />
              <div className="mb-8 border-b border-slate-200 pb-6 text-sm leading-7 text-slate-500">
                {stepHint}
              </div>

              {step === 0 ? (
                <div className="space-y-5">
                  <h2 className="text-[32px] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                    Chọn camp
                  </h2>
                  <p className="text-sm leading-7 text-slate-500">Camp là mốc đầu tiên để mọi gợi ý phía sau chính xác hơn.</p>

                  <div className="space-y-3">
                    {UPCOMING_CAMPS.map((camp) => {
                      const active = form.camp === camp.id;

                      return (
                        <button
                          key={camp.id}
                          type="button"
                          onClick={() => update('camp', camp.id)}
                          className={`w-full rounded-[26px] border p-5 text-left transition-all duration-300 ${
                            active
                              ? 'border-[#5d78ff] bg-[#eef2ff] shadow-[0_16px_34px_rgba(44,74,206,0.14)]'
                              : 'border-slate-200 bg-white hover:border-slate-300'
                          }`}
                        >
                          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                            <div>
                              <div className="flex flex-wrap gap-2">
                                <DataPill>{camp.destinationName}</DataPill>
                                <span className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-500">
                                  {camp.duration}
                                </span>
                              </div>
                              <h3 className="mt-4 text-2xl tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                                {camp.title}
                              </h3>
                              <p className="mt-2 text-sm leading-7 text-slate-600">{camp.subtitle}</p>
                            </div>

                            <div className="text-left md:text-right">
                              <div className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Giá từ</div>
                              <div className="mt-2 text-2xl font-semibold" style={{ color: BRAND }}>
                                {camp.priceFrom}
                              </div>
                              <div className="mt-1 text-sm text-slate-500">{camp.seatsLeft} chỗ còn</div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {step === 1 ? (
                <div className="space-y-5">
                  <h2 className="text-[32px] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                    Hồ sơ athlete
                  </h2>
                  <p className="text-sm leading-7 text-slate-500">Không cần quá chi tiết, chỉ cần đủ để team hiểu bạn đang ở đâu.</p>
                  <div className="grid gap-5 md:grid-cols-2">
                    <SelectField
                      label="Bộ môn chính"
                      value={form.discipline}
                      onChange={(value) => update('discipline', value)}
                      options={[
                        { value: '', label: 'Chọn bộ môn' },
                        { value: 'Triathlon', label: 'Triathlon' },
                        { value: 'Đạp xe', label: 'Đạp xe' },
                        { value: 'Bơi biển', label: 'Bơi biển' },
                        { value: 'Chạy bộ', label: 'Chạy bộ' },
                      ]}
                    />
                    <SelectField
                      label="Trình độ hiện tại"
                      value={form.level}
                      onChange={(value) => update('level', value)}
                      options={[
                        { value: '', label: 'Chọn trình độ' },
                        { value: 'Mới bắt đầu', label: 'Mới bắt đầu' },
                        { value: 'Đã có nền tảng', label: 'Đã có nền tảng' },
                        { value: 'Trung cấp', label: 'Trung cấp' },
                        { value: 'Nâng cao', label: 'Nâng cao' },
                      ]}
                    />
                  </div>
                  <TextareaField
                    label="Bạn đang tập như thế nào gần đây?"
                    value={form.experience}
                    onChange={(value) => update('experience', value)}
                    placeholder="Ví dụ: 5 buổi/tuần, chuẩn bị cho 70.3, còn thiếu tự tin ở open water..."
                  />
                  <TextareaField
                    label="Mục tiêu lớn nhất khi đi camp"
                    value={form.goals}
                    onChange={(value) => update('goals', value)}
                    placeholder="Ví dụ: test form, làm quen race day, đi một chuyến vừa tập vừa hồi phục..."
                  />
                </div>
              ) : null}

              {step === 2 ? (
                <div className="space-y-5">
                  <h2 className="text-[32px] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                    Lưu trú & đồng hành
                  </h2>
                  <p className="text-sm leading-7 text-slate-500">Phần này giúp team chốt option phù hợp thay vì phải gọi lại hỏi thêm.</p>
                  <div className="grid gap-5 md:grid-cols-2">
                    <SelectField
                      label="Nhu cầu phòng"
                      value={form.roomType}
                      onChange={(value) => update('roomType', value)}
                      options={[
                        { value: 'shared', label: 'Phòng chung / tiêu chuẩn' },
                        { value: 'private', label: 'Phòng riêng' },
                        { value: 'flexible', label: 'Cần team tư vấn thêm' },
                      ]}
                    />
                    <SelectField
                      label="Bạn có người đi cùng?"
                      value={form.companion}
                      onChange={(value) => update('companion', value)}
                      options={[
                        { value: 'no', label: 'Không' },
                        { value: 'yes', label: 'Có, đi cùng người thân / bạn' },
                      ]}
                    />
                  </div>
                  <SelectField
                    label="Bạn cần hỗ trợ gì thêm về logistics?"
                    value={form.travelSupport}
                    onChange={(value) => update('travelSupport', value)}
                    options={[
                      { value: 'standard', label: 'Chỉ cần support theo camp' },
                      { value: 'stay', label: 'Cần hỗ trợ thêm về lưu trú' },
                      { value: 'transport', label: 'Cần hỗ trợ thêm về di chuyển' },
                      { value: 'full', label: 'Muốn team tư vấn trọn gói hơn' },
                    ]}
                  />
                  <TextareaField
                    label="Ghi chú thêm về nhu cầu ở / đi cùng"
                    value={form.notes}
                    onChange={(value) => update('notes', value)}
                    placeholder="Ví dụ: muốn đi cùng partner, cần phòng yên tĩnh hơn, cần tư vấn Option B/C..."
                  />
                </div>
              ) : null}

              {step === 3 ? (
                <div className="space-y-5">
                  <h2 className="text-[32px] leading-[1.02] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                    Thông tin liên hệ
                  </h2>
                  <p className="text-sm leading-7 text-slate-500">Chỉ cần một kênh để team xác nhận chỗ và gửi bước tiếp theo.</p>
                  <div className="grid gap-5 md:grid-cols-2">
                    <InputField label="Họ và tên" value={form.name} onChange={(value) => update('name', value)} placeholder="Nguyễn Văn A" />
                    <InputField label="Số điện thoại" value={form.phone} onChange={(value) => update('phone', value)} placeholder="0912 345 678" />
                  </div>
                  <InputField label="Email" type="email" value={form.email} onChange={(value) => update('email', value)} placeholder="email@example.com" />

                  <div className="border-t border-slate-200 pt-5">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">Tóm tắt</div>
                    <div className="mt-4 space-y-2 text-sm leading-7 text-slate-600">
                      <div><span className="font-semibold text-slate-950">Camp:</span> {selectedCamp?.title ?? 'Chưa chọn'}</div>
                      <div><span className="font-semibold text-slate-950">Bộ môn:</span> {form.discipline || 'Chưa điền'}</div>
                      <div><span className="font-semibold text-slate-950">Mục tiêu:</span> {form.goals || 'Chưa điền'}</div>
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="mt-10 flex items-center justify-between border-t border-slate-200 pt-6">
                {step > 0 ? (
                  <button type="button" onClick={prev} className="inline-flex items-center gap-2 text-sm font-medium text-slate-500">
                    <ArrowLeft className="h-4 w-4" />
                    Quay lại
                  </button>
                ) : (
                  <div />
                )}

                {step < TOTAL_STEPS - 1 ? (
                  <button
                    type="button"
                    onClick={next}
                    disabled={!isStepValid}
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 ${
                      isStepValid ? 'text-white hover:-translate-y-0.5' : 'cursor-not-allowed bg-slate-200 text-slate-400'
                    }`}
                    style={{
                      background: isStepValid ? 'linear-gradient(135deg, #2C4ACE, #162E97)' : undefined,
                      boxShadow: isStepValid ? '0 16px 34px rgba(44,74,206,0.24)' : undefined,
                    }}
                  >
                    Tiếp tục
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={submit}
                    disabled={!isStepValid}
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 ${
                      isStepValid ? 'text-white hover:-translate-y-0.5' : 'cursor-not-allowed bg-slate-200 text-slate-400'
                    }`}
                    style={{
                      background: isStepValid ? 'linear-gradient(135deg, #2C4ACE, #162E97)' : undefined,
                      boxShadow: isStepValid ? '0 16px 34px rgba(44,74,206,0.24)' : undefined,
                    }}
                  >
                    Gửi đăng ký
                    <Check className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-5 self-start lg:sticky lg:top-28">
              <VisualReveal>
                <div className="border-b border-slate-200 pb-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">Camp đang chọn</p>
                  {selectedCamp ? (
                    <>
                      <h3 className="mt-4 text-[30px] leading-[1.04] tracking-tight text-slate-950" style={{ fontWeight: 700 }}>
                        {selectedCamp.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{selectedCamp.subtitle}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {selectedCamp.highlights.map((item) => (
                          <span key={item} className="rounded-full bg-white px-3 py-2 text-xs font-medium text-slate-500">
                            {item}
                          </span>
                        ))}
                      </div>
                      <div className="mt-6 text-sm leading-7 text-slate-600">
                        <div><span className="font-semibold text-slate-950">Ngày đi:</span> {selectedCamp.date}</div>
                        <div><span className="font-semibold text-slate-950">Thời lượng:</span> {selectedCamp.duration}</div>
                        <div><span className="font-semibold text-slate-950">Giá từ:</span> {selectedCamp.priceFrom}</div>
                      </div>
                    </>
                  ) : (
                    <p className="mt-4 text-sm leading-7 text-slate-500">
                      Chọn camp ở bước đầu tiên để phần này tự cập nhật ngay theo lựa chọn của bạn.
                    </p>
                  )}
                </div>
              </VisualReveal>

              {selectedCamp ? (
                <VisualReveal delay={70}>
                  <div className="pt-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">Gợi ý gói</p>
                    <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                      {selectedCamp.pricingOptions.slice(0, 2).map((option) => (
                        <div key={option.name} className="py-4">
                          <div className="flex items-center justify-between gap-3">
                            <div className="text-sm font-semibold text-slate-950">{option.title}</div>
                            {option.featured ? (
                              <span className="rounded-full bg-[#2C4ACE] px-3 py-1 text-[11px] font-semibold text-white">
                                Phổ biến
                              </span>
                            ) : null}
                          </div>
                          <div className="mt-2 text-lg font-semibold" style={{ color: BRAND }}>
                            {option.price}
                          </div>
                          <p className="mt-1 text-sm leading-6 text-slate-500">{option.note}</p>
                        </div>
                      ))}
                    </div>

                    {selectedCamp.id === 'bau-trang-race-simulation' ? (
                      <p className="mt-4 text-sm leading-7 text-slate-500">
                        Nếu bạn cần phương án không lưu trú hoặc không di chuyển, team sẽ tư vấn riêng qua Zalo để ra đúng option hơn so với ép vào một form cứng.
                      </p>
                    ) : null}
                  </div>
                </VisualReveal>
              ) : null}
            </div>
          </div>
        </PageContainer>
      </section>

      <CampFooter />
      <ChatBubble />
    </div>
  );
}
