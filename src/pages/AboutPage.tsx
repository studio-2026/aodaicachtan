import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { CRAFT_PROCESS, PageId, STORY_IMAGE, TESTIMONIALS } from '../data/collection';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const HERITAGE_PILLARS = [
  {
    index: '01.',
    title: 'Phom Dáng Cổ Điển & Cách Tân Chừng Mực',
    body: 'Ưu tiên đường cắt raglan truyền thống ôm vai gọn eo; các mẫu cách tân chỉ tiết chế nhẹ ở cổ trụ thấp hoặc tay lỡ, tuyệt đối không phá cách rườm rà.',
  },
  {
    index: '02.',
    title: 'Thêu Tay Chỉ Tơ & Đính Ngọc Trai Đắt Giá',
    body: 'Họa tiết hoa sen, mẫu đơn, cành mai cùng chim hạc và phượng hoàng được nghệ nhân thêu nổi bằng chỉ tơ ánh kim kết hợp đính ngọc trai tự nhiên và cườm đá.',
  },
  {
    index: '03.',
    title: 'Bảng Màu Cổ Điển Hòa Quyện Pastel Thời Thượng',
    body: 'Từ sắc đỏ son sơn mài và xanh bích ngọc trang trọng đến hồng phấn hoa sen, vàng bơ, tím oải hương và xanh thiên thanh dịu mắt.',
  },
];

const MATERIAL_SPECS = [
  { label: 'Sợi chính', value: '100% Lụa tơ tằm Bảo Lộc 19 Momme & Lụa gấm dệt hoa chìm' },
  { label: 'Chi tiết thủ công', value: 'Thêu tay chỉ tơ ánh kim, đính ngọc trai nước ngọt và cườm đá nhỏ' },
  { label: 'Kỹ thuật may', value: 'Viền cổ giấu chỉ, khóa kéo ẩn sau lưng và nút bấm bọc lụa đồng bộ' },
  { label: 'Hệ thống size', value: 'Bảng size chuẩn S / M / L / XL kèm đầy đủ thông số đo và may theo số đo riêng' },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Page Intro */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-12 lg:pt-14 lg:pb-16 border-b border-[#E5DFD5]">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
            Trang Chủ · Về Chúng Tôi
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#161413] leading-[1.15] text-balance">
            Dáng Kiều Atelier — Giữ Trọn Nét Đài Các Tà Áo Dài Lụa Việt
          </h1>
          <p className="text-base text-[#3F3A35] leading-[1.75]">
            Ra đời từ tình yêu dành cho lụa tơ tằm Bảo Lộc và nghề thêu tay truyền thống, Dáng Kiều theo đuổi vẻ đẹp
            chừng mực, sang trọng và vừa vặn tuyệt đối trên vóc dáng phụ nữ Việt trong mọi dịp trọng đại.
          </p>
        </div>
      </section>

      {/* Heritage Story Split */}
      <section className="bg-[#F1EDE7]/65 border-b border-[#E5DFD5] py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-3">
              <div className="aspect-[4/3] bg-[#EAE3D8] border border-[#E5DFD5] rounded-md overflow-hidden">
                <SafeImage
                  src={STORY_IMAGE}
                  alt="Cận cảnh lụa tơ tằm Bảo Lộc màu trắng ngà và hồng phấn hoa sen thêu tay tại xưởng may Dáng Kiều"
                  fallbackTitle="Lụa Tơ Tằm Bảo Lộc & Thêu Tay"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-[#5C554E]">
                Lụa tơ tằm Bảo Lộc 19 Momme cùng họa tiết hoa sen thêu tay trên sắc trắng ngà và hồng phấn pastel.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
                  Triết Lý Thiết Kế
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#161413] leading-snug text-balance">
                  Ba Giá Trị Cốt Lõi Tại Xưởng May Dáng Kiều
                </h2>
              </div>

              <div className="bg-white border border-[#DFD7CA] rounded-md px-5 divide-y divide-[#DFD7CA]">
                {HERITAGE_PILLARS.map((pillar) => (
                  <div key={pillar.index} className="py-5 flex gap-5">
                    <span className="font-serif text-lg font-semibold text-[#8F2429] tabular-nums shrink-0">
                      {pillar.index}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-base font-semibold text-[#161413]">{pillar.title}</h3>
                      <p className="text-sm text-[#5C554E] leading-relaxed">{pillar.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Craft Process */}
      <section className="bg-white border-b border-[#E5DFD5] py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
              Quy Trình Thủ Công
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#161413]">
              Bốn Công Đoạn Hoàn Thiện Một Tà Áo Dài Dáng Kiều
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CRAFT_PROCESS.map((item) => (
              <div key={item.step} className="p-6 bg-[#FAF8F5] border border-[#E5DFD5] rounded-md space-y-3">
                <span className="font-serif text-2xl font-semibold text-[#8F2429] tabular-nums block">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-[#161413] leading-snug">{item.title}</h3>
                <p className="text-sm text-[#5C554E] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Material Specifications */}
      <section className="bg-[#FAF8F5] border-b border-[#E5DFD5] py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
              Chất Liệu &amp; Kỹ Thuật May
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#161413] text-balance">
              Quy Chuẩn Áo Dài Lụa Tơ Tằm Dáng Kiều
            </h2>
            <p className="text-sm text-[#5C554E] leading-relaxed">
              Mỗi tà áo dài Dáng Kiều được kiểm tra độ co rút sợi lụa trước khi cắt rập và thêu tay hoàn chỉnh, bảo đảm
              phom áo đứng dáng, êm dịu trên làn da suốt cả ngày dài.
            </p>
          </div>

          <div className="lg:col-span-7">
            <dl className="bg-white border border-[#DFD7CA] rounded-md px-5 divide-y divide-[#DFD7CA]">
              {MATERIAL_SPECS.map((spec) => (
                <div key={spec.label} className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C554E]">{spec.label}</dt>
                  <dd className="sm:col-span-2 text-sm text-[#161413]">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Customer Testimonials & Next Actions */}
      <section className="bg-[#F1EDE7]/65 py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
              Cảm Nhận Khách Hàng
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#161413]">
              Chia Sẻ Từ Khách Hàng Đã Diện Áo Dài Dáng Kiều
            </h2>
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

          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onNavigate('collection')}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 bg-[#8F2429] text-white text-xs font-semibold hover:bg-[#731C20] rounded-md transition-colors cursor-pointer"
            >
              <span>Xem Bộ Sưu Tập Áo Dài</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('tailoring')}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 bg-[#C59B27] text-[#161413] hover:bg-[#B2891E] rounded-md text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>Đặt May Theo Số Đo Riêng</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
