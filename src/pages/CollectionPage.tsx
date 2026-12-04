import { ArrowRight, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import {
  COLLECTION_PRODUCTS,
  matchesProductSearch,
  PageId,
  ProductCategory,
  ProductColorway,
  ProductItem,
  ToneGroup,
} from '../data/collection';

interface CollectionPageProps {
  discountPercent: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onNavigate: (page: PageId) => void;
  onSelectProduct: (product: ProductItem, colorway: ProductColorway) => void;
}

const CATEGORIES: ProductCategory[] = ['Tất Cả', 'Áo Dài Truyền Thống', 'Áo Dài Cách Tân'];
const TONE_GROUPS: ToneGroup[] = ['Tất Cả', 'Sắc Cổ Điển', 'Pastel Xu Hướng'];
type SortMode = 'default' | 'price-asc' | 'price-desc';

export function CollectionPage({
  discountPercent,
  searchQuery,
  onSearchChange,
  onNavigate,
  onSelectProduct,
}: CollectionPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Tất Cả');
  const [selectedTone, setSelectedTone] = useState<ToneGroup>('Tất Cả');
  const [sortMode, setSortMode] = useState<SortMode>('default');

  const filteredProducts = useMemo(() => {
    const base = COLLECTION_PRODUCTS.filter((item) => {
      const matchCategory = selectedCategory === 'Tất Cả' || item.category === selectedCategory;
      const matchTone = selectedTone === 'Tất Cả' || item.toneTag === selectedTone;
      const matchSearch = matchesProductSearch(item, searchQuery);
      return matchCategory && matchTone && matchSearch;
    });

    if (sortMode === 'price-asc') {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortMode === 'price-desc') {
      return [...base].sort((a, b) => b.price - a.price);
    }
    return base;
  }, [selectedCategory, selectedTone, searchQuery, sortMode]);

  const handleResetFilters = () => {
    setSelectedCategory('Tất Cả');
    setSelectedTone('Tất Cả');
    onSearchChange('');
    setSortMode('default');
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-16 space-y-10">
      {/* Header + Search + Filters */}
      <div className="flex flex-col gap-6 pb-8 border-b border-[#E5DFD5]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
              Trang Chủ · Bộ Sưu Tập Áo Dài
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#161413] text-balance leading-tight">
              Thiết Kế Truyền Thống &amp; Cách Tân Lụa Tơ Tằm
            </h1>
            <p className="text-sm text-[#5C554E] leading-relaxed">
              Lựa chọn sắc lụa cổ điển hoặc pastel thời thượng, xem đầy đủ bảng số đo chuẩn S–XL hoặc đặt may theo số đo
              cá nhân ngay trong từng thiết kế.
            </p>
            {discountPercent > 0 && (
              <p className="text-xs font-semibold text-[#8F2429] tabular-nums pt-1">
                Ưu đãi Vòng Quay giảm {discountPercent}% đang được tự động áp dụng trong giỏ hàng · Miễn phí giao toàn
                quốc
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 self-stretch lg:self-auto">
            <div className="relative flex-1 sm:w-64 lg:w-72">
              <Search
                className="w-4 h-4 text-[#5C554E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Tìm tên áo, hoa thêu, sắc lụa..."
                aria-label="Tìm kiếm mẫu áo dài"
                className="w-full min-h-[44px] sm:min-h-[40px] pl-9 pr-8 py-1.5 bg-white border border-[#E5DFD5] rounded-md text-xs text-[#161413] placeholder:text-[#7A7168] focus:outline-none focus:border-[#8F2429]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center text-[#5C554E] hover:text-[#161413] hover:bg-[#F1EDE7] rounded-md cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="collection-sort" className="text-xs text-[#5C554E] whitespace-nowrap">
                Sắp xếp:
              </label>
              <select
                id="collection-sort"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="flex-1 sm:flex-initial min-h-[44px] sm:min-h-[40px] px-3 py-1.5 bg-white border border-[#E5DFD5] rounded-md text-xs font-medium text-[#161413] focus:outline-none focus:border-[#8F2429] cursor-pointer"
              >
                <option value="default">Nổi bật nhất</option>
                <option value="price-asc">Giá: Thấp đến cao</option>
                <option value="price-desc">Giá: Cao đến thấp</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 sm:gap-4">
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F1EDE7] border border-[#E5DFD5] rounded-md"
            role="tablist"
            aria-label="Lọc theo phom áo dài"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === 'Tất Cả'
                  ? COLLECTION_PRODUCTS.length
                  : COLLECTION_PRODUCTS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`flex-1 sm:flex-initial min-h-[44px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    active ? 'bg-white text-[#161413] shadow-xs font-semibold' : 'text-[#5C554E] hover:text-[#161413]'
                  }`}
                >
                  {category} (<span className="tabular-nums">{count}</span>)
                </button>
              );
            })}
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F1EDE7] border border-[#E5DFD5] rounded-md"
            role="tablist"
            aria-label="Lọc theo sắc độ màu"
          >
            {TONE_GROUPS.map((tone) => {
              const active = selectedTone === tone;
              return (
                <button
                  key={tone}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTone(tone)}
                  className={`flex-1 sm:flex-initial min-h-[44px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    active ? 'bg-[#C59B27] text-[#161413] font-semibold' : 'text-[#5C554E] hover:text-[#161413]'
                  }`}
                >
                  {tone === 'Tất Cả' ? 'Tất Cả Sắc Độ' : tone}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {searchQuery.trim() !== '' && filteredProducts.length > 0 && (
        <p className="text-xs text-[#5C554E]">
          Hiển thị <strong className="text-[#161413] tabular-nums">{filteredProducts.length}</strong> mẫu áo dài phù hợp
          với từ khóa “<strong className="text-[#8F2429]">{searchQuery.trim()}</strong>”
        </p>
      )}

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center space-y-4 bg-white border border-[#E5DFD5] rounded-md p-6">
          <p className="font-serif text-2xl text-[#161413]">
            Chưa tìm thấy mẫu áo dài phù hợp với điều kiện lọc
          </p>
          <p className="text-sm text-[#5C554E]">
            Quý khách có thể xóa từ khóa tìm kiếm hoặc đặt lại bộ lọc để xem trọn bộ 6 thiết kế của Dáng Kiều.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="min-h-[44px] px-5 py-2.5 bg-[#C59B27] text-[#161413] hover:bg-[#B2891E] rounded-md text-xs font-semibold transition-colors cursor-pointer"
          >
            Hiển Thị Toàn Bộ Bộ Sưu Tập
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onSelectProduct={onSelectProduct} />
          ))}
        </div>
      )}

      {/* Bespoke Tailoring Bridge Banner */}
      <div className="p-6 sm:p-8 bg-[#F1EDE7]/80 border border-[#E5DFD5] rounded-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8F2429]">
            Dịch Vụ May Đo Dáng Kiều
          </p>
          <h2 className="font-serif text-2xl font-semibold text-[#161413]">
            Cần Chỉnh Chiều Dài Tà Hoặc May Chuẩn Số Đo 3 Vòng Riêng?
          </h2>
          <p className="text-sm text-[#5C554E]">
            Sử dụng công cụ gợi ý size thông minh và gửi số đo riêng trực tuyến, hoàn thiện trong 5–7 ngày làm việc.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('tailoring')}
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 bg-[#C59B27] text-[#161413] text-xs font-semibold hover:bg-[#B2891E] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Chuyển Tới May Đo Theo Yêu Cầu</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
