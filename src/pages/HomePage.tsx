import { ArrowRight, ShoppingBag } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import {
  COLLECTION_PRODUCTS,
  HERO_IMAGE,
  PageId,
  ProductColorway,
  ProductItem,
  TESTIMONIALS,
} from '../data/collection';

interface HomePageProps {
  discountPercent: number;
  onNavigate: (page: PageId) => void;
  onQuickOrderHero: () => void;
  onSelectProduct: (product: ProductItem, colorway: ProductColorway) => void;
}

const HERO_METRICS = [
  { value: '100%', label: 'Lụa Tơ Tằm Bảo Lộc' },
  { value: '24+ Giờ', label: 'Thêu Tay & Đính Kết' },
  { value: 'May Đo', label: 'Chuẩn Phom & Số Đo Riêng' },
  { value: '15 Ngày', label: 'Đổi Size & Sửa 1 Lần' },
];

const CATEGORY_GATEWAYS: {
  index: string;
  page: Exclude<PageId, 'home'>;
  title: string;
  summary: string;
  ctaLabel: string;
}[] = [
  {
    index: '01.',
    page: 'about',
    title: 'Về Chúng Tôi & Lụa Bảo Lộc',
    summary:
      'Tìm hiểu hành trình giữ gìn phom áo dài chuẩn mực, quy trình 4 bước thêu tay chỉ tơ ánh kim và tiêu chuẩn lụa 19 Momme.',
    ctaLabel: 'Khám phá câu chuyện',
  },
  {
    index: '02.',
    page: 'tailoring',
    title: 'May Đo Theo Yêu Cầu',
    summary:
      'Tra cứu bảng size S–XL, ước lượng cỡ áo theo chiều cao cân nặng và nhập số đo 3 vòng để thợ may chế tác riêng trong 5–7 ngày.',
    ctaLabel: 'Đặt may số đo riêng',
  },
  {
    index: '03.',
    page: 'showroom',
    title: 'Showroom Thử Áo Riêng Tư',
    summary:
      'Đặt lịch đón tiếp cùng thợ may tại Hà Nội, TP. Hồ Chí Minh và Đà Nẵng để thử trực tiếp sắc lụa cổ điển và pastel.',
    ctaLabel: 'Xem địa chỉ & đặt lịch',
  },
  {
    index: '04.',
    page: 'policies',
    title: 'Chính Sách Đổi, Sửa & Giao Hàng',
    summary:
      'Miễn phí vận chuyển toàn quốc mọi đơn áo dài, đồng kiểm COD trước thanh toán, đổi size 15 ngày và chỉnh sửa miễn phí.',
    ctaLabel: 'Xem chi tiết quyền lợi',
  },
];

export function HomePage({
  discountPercent,
  onNavigate,
  onQuickOrderHero,
  onSelectProduct,
}: HomePageProps) {
  return (
    <div>
      {/* SECTION 1: Conversion-Focused Editorial Hero Split */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-12 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-8 gap-8">
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
                Dáng Kiều Atelier · Áo Dài Lụa Tơ Tằm Thêu Thủ Công
              </p>

              <h1 className="font-serif text-[clamp(2.25rem,4.2vw,3.85rem)] font-semibold leading-[1.12] tracking-[-0.01em] text-[#161413] text-balance">
                Nét Ngọc Phương Đông Trên Tà Lụa Việt
              </h1>

              <p className="text-base md:text-[17px] text-[#3F3A35] leading-[1.7] max-w-[54ch]">
                Bộ sưu tập áo dài truyền thống và cách tân thanh lịch dệt từ 100% lụa tơ tằm Bảo Lộc. Tôn vinh vẻ đẹp
                trang trọng qua từng đường thêu hoa sen, mẫu đơn, chim hạc và phượng hoàng kết ngọc trai tinh xảo.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
                <button
                  type="button"
                  onClick={onQuickOrderHero}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 sm:px-8 py-3.5 bg-[#8F2429] text-white text-sm font-semibold tracking-wide hover:bg-[#731C20] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429] focus-visible:ring-offset-2"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Đặt Hàng Ngay</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('collection')}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 bg-[#C59B27] text-[#161413] text-sm font-semibold hover:bg-[#B2891E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429] focus-visible:ring-offset-2"
                >
                  <span>Xem Bộ Sưu Tập</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5DFD5] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#5C554E]">
              <span>Miễn phí vận chuyển toàn quốc</span>
              <span aria-hidden="true">·</span>
              <span>Kiểm tra lụa trước khi thanh toán (COD)</span>
              <span aria-hidden="true">·</span>
              <span>Đổi size miễn phí 15 ngày</span>
            </div>
          </div>

          {/* Right Campaign Visual */}
          <div className="lg:col-span-6">
            <div className="w-full aspect-[3/4] lg:aspect-auto lg:h-[640px] bg-[#F1EDE7] border border-[#E5DFD5] rounded-md overflow-hidden">
              <SafeImage
                src={HERO_IMAGE}
                alt="Áo Dài Truyền Thống Đỏ Son Liên Hoa chất liệu lụa tơ tằm thêu tay của Dáng Kiều"
                fallbackTitle="Dáng Kiều — Áo Dài Lụa Tơ Tằm"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-Column Collection Strip */}
        <div className="mt-10 lg:mt-14 bg-white border border-[#E5DFD5] rounded-md overflow-hidden grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E5DFD5]">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="py-5 px-4 lg:px-6 flex flex-col gap-1">
              <span className="font-serif text-2xl lg:text-[28px] font-semibold text-[#161413] tabular-nums">
                {metric.value}
              </span>
              <span className="text-xs text-[#5C554E]">{metric.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: Shopee-Style Compact Vertical Overview of All Collection Designs */}
      <section className="bg-white border-y border-[#E5DFD5] py-12 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E5DFD5]">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
                Tổng Quan Bộ Sưu Tập ({COLLECTION_PRODUCTS.length} Mẫu)
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#161413] text-balance">
                Toàn Bộ Thiết Kế Áo Dài Lụa Tơ Tằm
              </h2>
              {discountPercent > 0 && (
                <p className="text-xs font-medium text-[#8F2429] tabular-nums">
                  Ưu đãi Vòng Quay giảm {discountPercent}% đang tự động trừ trong giỏ hàng · Miễn phí giao toàn quốc
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('collection')}
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 bg-[#C59B27] text-[#161413] hover:bg-[#B2891E] rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>
                Lọc &amp; Tìm Trong Bộ Sưu Tập (<span className="tabular-nums">{COLLECTION_PRODUCTS.length}</span>)
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 max-w-[880px] mx-auto grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-5">
            {COLLECTION_PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="compact"
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Four Dedicated Pages Directory */}
      <section className="bg-[#FAF8F5] py-14 lg:py-20 border-b border-[#E5DFD5]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
              Dịch Vụ &amp; Trải Nghiệm Dáng Kiều
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-[#161413] text-balance">
              Khám Phá Trọn Vẹn Từng Chuyên Mục
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CATEGORY_GATEWAYS.map((item) => (
              <article
                key={item.page}
                className="p-6 sm:p-8 bg-white border border-[#E5DFD5] rounded-md flex flex-col justify-between gap-6"
              >
                <div className="space-y-2.5">
                  <span className="font-serif text-lg font-semibold text-[#8F2429] tabular-nums block">
                    {item.index}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#161413]">{item.title}</h3>
                  <p className="text-sm text-[#5C554E] leading-relaxed">{item.summary}</p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.page)}
                    className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-[40px] px-4 py-2 bg-[#C59B27] text-[#161413] hover:bg-[#B2891E] rounded-md text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Customer Reviews */}
      <section className="bg-[#F1EDE7]/65 py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
                Cảm Nhận Khách Hàng
              </p>
              <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-[#161413]">
                Chia Sẻ Từ Khách Hàng Đã Diện Áo Dài Dáng Kiều
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('tailoring')}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 bg-[#C59B27] text-[#161413] hover:bg-[#B2891E] rounded-md text-xs font-semibold transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>Đặt may theo số đo riêng</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.name}
                className="p-6 bg-white border border-[#E5DFD5] rounded-md flex flex-col justify-between gap-4"
              >
                <p className="text-sm text-[#3F3A35] leading-relaxed">“{item.quote}”</p>
                <footer className="text-xs text-[#5C554E] pt-3 border-t border-[#F1EDE7]">
                  <strong className="text-[#161413] font-semibold">{item.name}</strong>
                  <span aria-hidden="true"> · </span>
                  <span>{item.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
