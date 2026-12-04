import { Ruler } from 'lucide-react';
import { useState } from 'react';
import { formatVND, ProductColorway, ProductItem } from '../data/collection';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: ProductItem;
  variant?: 'default' | 'compact';
  onSelectProduct: (product: ProductItem, activeColorway: ProductColorway) => void;
}

export function ProductCard({ product, variant = 'default', onSelectProduct }: ProductCardProps) {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  const activeColorway = product.colorways[selectedColorIndex] ?? product.colorways[0];
  const isCompact = variant === 'compact';

  if (isCompact) {
    return (
      <article className="group flex flex-col bg-white border border-[#E5DFD5] rounded-md overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C59B27] hover:shadow-[0_10px_24px_-12px_rgba(22,20,19,0.14)]">
        {/* Compact Shopee-style Portrait Thumbnail */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F1EDE7]">
          <button
            type="button"
            onClick={() => onSelectProduct(product, activeColorway)}
            className="block w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8F2429]"
            aria-label={`Xem chi tiết và đặt hàng ${product.name}`}
          >
            <SafeImage
              src={activeColorway.image}
              alt={`${product.name} — ${activeColorway.name}`}
              fallbackTitle={product.name}
              className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          </button>
        </div>

        {/* Compact Card Body */}
        <div className="flex flex-col flex-1 p-3 gap-1.5">
          <div className="flex items-center justify-between gap-1 text-[10px] text-[#5C554E]">
            <span className="truncate font-medium">{product.sku}</span>
            <span className="text-[#8F2429] font-medium whitespace-nowrap shrink-0">
              {activeColorway.tone === 'Pastel' ? 'Pastel' : 'Cổ Điển'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelectProduct(product, activeColorway)}
            className="text-left font-serif text-[13px] sm:text-sm font-semibold text-[#161413] hover:text-[#8F2429] transition-colors cursor-pointer line-clamp-2 leading-snug min-h-[2.45em] focus-visible:outline-none focus-visible:underline"
          >
            {product.name}
          </button>

          {/* Compact Swatches + Price */}
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <div className="flex items-center gap-0.5 shrink-0" role="group" aria-label={`Chọn màu cho ${product.name}`}>
              {product.colorways.map((colorway, index) => {
                const isSelected = index === selectedColorIndex;
                return (
                  <button
                    key={colorway.id}
                    type="button"
                    onClick={() => setSelectedColorIndex(index)}
                    aria-label={`Chọn màu ${colorway.name}`}
                    aria-pressed={isSelected}
                    className="w-6 h-6 inline-flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429]"
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                        isSelected
                          ? 'border-[#161413] scale-110 ring-1 ring-[#C59B27] ring-offset-1'
                          : 'border-[#D5CCC0]'
                      }`}
                      style={{ backgroundColor: colorway.hex }}
                    />
                  </button>
                );
              })}
            </div>

            <span className="text-xs sm:text-[13px] font-semibold text-[#8F2429] tabular-nums whitespace-nowrap">
              {formatVND(product.price)}
            </span>
          </div>

          <div className="pt-1.5 mt-auto">
            <button
              type="button"
              onClick={() => onSelectProduct(product, activeColorway)}
              className="w-full inline-flex items-center justify-center min-h-[38px] px-2.5 py-1.5 text-[11px] font-semibold bg-[#8F2429] text-white hover:bg-[#731C20] rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429] focus-visible:ring-offset-1"
            >
              <span>Chọn Size &amp; Đặt</span>
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col bg-white border border-[#E5DFD5] rounded-md overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_rgba(22,20,19,0.12)]">
      {/* Image Container - uniform 3:4 aspect ratio */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F1EDE7]">
        <button
          type="button"
          onClick={() => onSelectProduct(product, activeColorway)}
          className="block w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8F2429]"
          aria-label={`Xem bảng size và đặt hàng ${product.name}`}
        >
          <SafeImage
            src={activeColorway.image}
            alt={`${product.name} — ${activeColorway.name}`}
            fallbackTitle={product.name}
            className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </button>

        <button
          type="button"
          onClick={() => onSelectProduct(product, activeColorway)}
          className="hidden md:inline-flex absolute bottom-3 right-3 items-center gap-1.5 min-h-[40px] px-3.5 py-2 bg-[#FAF8F5]/95 text-[#161413] text-xs font-semibold border border-[#E5DFD5] rounded-md opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-all duration-150 hover:bg-[#C59B27] hover:border-[#C59B27] hover:text-[#161413] cursor-pointer whitespace-nowrap"
        >
          <Ruler className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Xem Bảng Số Đo</span>
        </button>
      </div>

      {/* Card Body - identical field order across all cards */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <div className="flex items-center justify-between gap-2 text-xs text-[#5C554E]">
          <span className="truncate font-medium">
            {product.category} · {product.sku}
          </span>
          <span className="text-[#8F2429] font-medium whitespace-nowrap shrink-0">
            {activeColorway.tone === 'Pastel' ? 'Pastel Xu Hướng' : 'Sắc Cổ Điển'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelectProduct(product, activeColorway)}
          className="text-left font-serif text-lg font-semibold text-[#161413] hover:text-[#8F2429] transition-colors cursor-pointer line-clamp-1 focus-visible:outline-none focus-visible:underline"
        >
          {product.name}
        </button>

        <p className="text-xs text-[#5C554E] line-clamp-1">{product.craftDetail}</p>

        {/* Colorway selector + Price row */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-1.5 min-w-0">
            <div className="flex items-center shrink-0" role="group" aria-label={`Chọn màu cho ${product.name}`}>
              {product.colorways.map((colorway, index) => {
                const isSelected = index === selectedColorIndex;
                return (
                  <button
                    key={colorway.id}
                    type="button"
                    onClick={() => setSelectedColorIndex(index)}
                    aria-label={`Chọn màu ${colorway.name}`}
                    aria-pressed={isSelected}
                    className="w-9 h-9 sm:w-7 sm:h-7 inline-flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429]"
                  >
                    <span
                      className={`w-5 h-5 rounded-full border transition-transform ${
                        isSelected
                          ? 'border-[#161413] scale-110 ring-1 ring-[#161413] ring-offset-1'
                          : 'border-[#D5CCC0]'
                      }`}
                      style={{ backgroundColor: colorway.hex }}
                    />
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-[#5C554E] truncate">{activeColorway.name}</span>
          </div>

          <span className="text-[15px] font-semibold text-[#161413] tabular-nums whitespace-nowrap shrink-0">
            {formatVND(product.price)}
          </span>
        </div>

        {/* High-conversion CTA opening Size Selection & Direct Order */}
        <div className="pt-2 mt-auto">
          <button
            type="button"
            onClick={() => onSelectProduct(product, activeColorway)}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] sm:min-h-[44px] px-4 py-2.5 text-xs font-semibold bg-[#8F2429] text-white hover:bg-[#731C20] rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429] focus-visible:ring-offset-2"
          >
            <span>Đặt Hàng &amp; Chọn Size</span>
          </button>
        </div>
      </div>
    </article>
  );
}
