import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Tôi hoàn toàn mới bắt đầu có tham gia được không?',
      answer: 'Hoàn toàn được! Chúng tôi có các chương trình dành riêng cho người mới bắt đầu với cường độ phù hợp. Huấn luyện viên sẽ đánh giá thể lực hiện tại của bạn và xây dựng kế hoạch từng bước một cách khoa học và an toàn.',
    },
    {
      question: 'Tôi cần tập bao nhiêu buổi mỗi tuần?',
      answer: 'Tùy vào mục tiêu và chương trình bạn chọn. Với người mới bắt đầu, chúng tôi khuyến nghị 3-4 buổi/tuần. Với vận động viên nâng cao, có thể lên đến 6-8 buổi/tuần. Huấn luyện viên sẽ tư vấn cụ thể dựa trên lịch trình và khả năng của bạn.',
    },
    {
      question: 'Bao lâu tôi thấy kết quả?',
      answer: 'Thông thường, bạn sẽ bắt đầu thấy sự thay đổi về sức bền và thể lực sau 4-6 tuần tập luyện đều đặn. Kết quả rõ rệt về hiệu suất sẽ xuất hiện sau 8-12 tuần. Tuy nhiên, điều này còn phụ thuộc vào điểm xuất phát, sự kiên trì và tuân thủ kế hoạch.',
    },
    {
      question: 'Tôi cần thiết bị gì?',
      answer: 'Tùy vào bộ môn bạn chọn. Với chạy bộ, bạn chỉ cần giày chạy phù hợp. Với xe đạp, bạn cần xe và mũ bảo hiểm. Với Triathlon, cần thêm đồ bơi và kính bơi. Huấn luyện viên sẽ tư vấn chi tiết về thiết bị cần thiết và giúp bạn lựa chọn phù hợp với ngân sách.',
    },
    {
      question: 'Tôi có thể thay đổi hoặc hủy gói huấn luyện không?',
      answer: 'Có, bạn có thể thay đổi gói huấn luyện sau mỗi chu kỳ thanh toán. Nếu muốn hủy, vui lòng thông báo trước 7 ngày để chúng tôi xử lý. Chúng tôi cũng có chính sách hoàn tiền trong 14 ngày đầu nếu bạn chưa hài lòng với dịch vụ.',
    },
    {
      question: 'Làm thế nào để theo dõi tiến độ tập luyện?',
      answer: 'Chúng tôi cung cấp ứng dụng di động để bạn theo dõi các buổi tập, ghi nhận tiến độ và nhận phản hồi từ huấn luyện viên. Bạn cũng sẽ nhận được báo cáo phân tích chi tiết hàng tuần/tháng về các chỉ số quan trọng như cự ly, tốc độ, nhịp tim, và cải thiện hiệu suất.',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[900px] mx-auto px-6">
        <h2
          className="text-4xl md:text-5xl text-center mb-16 text-[var(--gopeaks-text-primary)] tracking-tight"
          style={{ fontWeight: 800 }}
        >
          CÂU HỎI THƯỜNG GẶP
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[var(--gopeaks-light-grey)] rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-100 transition-colors"
              >
                <span className="text-[var(--gopeaks-text-primary)] pr-4" style={{ fontWeight: 600 }}>
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-[var(--gopeaks-deep-blue)] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5 text-[var(--gopeaks-text-secondary)]">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
