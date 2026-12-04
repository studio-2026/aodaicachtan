import { ArrowRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import {
  EXCHANGE_ALTERATION_POLICY,
  PageId,
  POLICY_FAQS,
  SHIPPING_POLICY,
  SILK_CARE_RULES,
} from '../data/collection';

interface PoliciesPageProps {
  onNavigate: (page: PageId) => void;
}

export function PoliciesPage({ onNavigate }: PoliciesPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div>
      {/* Page Intro */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-12 lg:pt-14 lg:pb-14 border-b border-[#E5DFD5]">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
            Trang Chủ · Chính Sách Khách Hàng
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#161413] leading-[1.15] text-balance">
            Chính Sách Đổi, Sửa Áo Dài, Giao Hàng &amp; Bảo Quản Lụa Tơ Tằm
          </h1>
          <p className="text-base text-[#3F3A35] leading-[1.75]">
            Dáng Kiều cam kết đồng hành trọn vẹn từ khâu tư vấn chọn size, kiểm tra lụa khi nhận hàng đến bảo hành
            chỉnh sửa phom áo vừa vặn trên vóc dáng quý khách.
          </p>
        </div>
      </section>

      {/* Core Two-Column Policy Grid */}
      <section className="bg-white border-b border-[#E5DFD5] py-12 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* Left Column: Exchange & Alteration Policy */}
          <div className="bg-[#FAF8F5] border border-[#E5DFD5] rounded-md p-6 sm:p-8 space-y-6">
            <div className="space-y-1.5 pb-4 border-b border-[#E5DFD5]">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8F2429]">Cam Kết Phom Dáng</p>
              <h2 className="font-serif text-2xl font-semibold text-[#161413]">Chính Sách Đổi &amp; Sửa Hàng</h2>
            </div>

            <dl className="divide-y divide-[#E5DFD5]">
              {EXCHANGE_ALTERATION_POLICY.map((item) => (
                <div key={item.title} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <dt className="text-sm font-semibold text-[#161413]">{item.title}</dt>
                    <span className="text-xs font-semibold text-[#8F2429] tabular-nums">{item.highlight}</span>
                  </div>
                  <dd className="text-sm text-[#5C554E] leading-relaxed">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Shipping Policy */}
          <div className="bg-[#FAF8F5] border border-[#E5DFD5] rounded-md p-6 sm:p-8 space-y-6">
            <div className="space-y-1.5 pb-4 border-b border-[#E5DFD5]">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8F2429]">Giao Nhận &amp; Đồng Kiểm</p>
              <h2 className="font-serif text-2xl font-semibold text-[#161413]">Chính Sách Gửi Hàng</h2>
            </div>

            <dl className="divide-y divide-[#E5DFD5]">
              {SHIPPING_POLICY.map((item) => (
                <div key={item.title} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <dt className="text-sm font-semibold text-[#161413]">{item.title}</dt>
                    <span className="text-xs font-semibold text-[#8F2429] tabular-nums">{item.highlight}</span>
                  </div>
                  <dd className="text-sm text-[#5C554E] leading-relaxed">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Silk Care Instructions */}
      <section className="bg-[#F1EDE7]/65 border-b border-[#E5DFD5] py-12 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
              Giữ Bền Sắc Lụa &amp; Đường Thêu
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#161413]">
              Hướng Dẫn Bảo Quản Áo Dài Lụa Tơ Tằm Bảo Lộc
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SILK_CARE_RULES.map((rule, index) => (
              <div key={rule.title} className="p-6 bg-white border border-[#E5DFD5] rounded-md space-y-2.5">
                <span className="font-serif text-lg font-semibold text-[#8F2429] tabular-nums block">
                  0{index + 1}.
                </span>
                <h3 className="text-base font-semibold text-[#161413]">{rule.title}</h3>
                <p className="text-sm text-[#5C554E] leading-relaxed">{rule.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion + Action Links */}
      <section className="bg-[#FAF8F5] py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
              Giải Đáp Nhanh
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#161413]">Câu Hỏi Thường Gặp</h2>
            <p className="text-sm text-[#5C554E] leading-relaxed">
              Nếu cần hỗ trợ khẩn cấp về đơn hàng hoặc đặt lịch chỉnh sửa gấp cho lễ cưới, lễ gia tiên, quý khách vui
              lòng liên hệ Hotline 1900 666 889.
            </p>

            <div className="pt-2 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onNavigate('collection')}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 bg-[#8F2429] text-white text-xs font-semibold hover:bg-[#731C20] rounded-md transition-colors cursor-pointer"
              >
                <span>Khám Phá Bộ Sưu Tập</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('showroom')}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 bg-[#C59B27] text-[#161413] hover:bg-[#B2891E] rounded-md text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>Đặt Lịch Sửa Áo Tại Showroom</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 bg-white border border-[#E5DFD5] rounded-md overflow-hidden divide-y divide-[#E5DFD5]">
            {POLICY_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[56px] px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#161413]">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#8F2429] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#5C554E] leading-relaxed border-t border-[#F1EDE7] pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
