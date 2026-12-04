import { ChevronDown, Search, ShoppingBag, X } from 'lucide-react';
import { FormEvent, MouseEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  COLLECTION_PRODUCTS,
  formatVND,
  matchesProductSearch,
  PageId,
  ProductColorway,
  ProductItem,
} from '../data/collection';
import { BrandLogo } from './BrandLogo';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  activePage: PageId;
  cartCount: number;
  discountPercent?: number;
  searchQuery: string;
  onNavigate: (page: PageId) => void;
  onSearchChange: (query: string) => void;
  onSelectProduct: (product: ProductItem, colorway: ProductColorway) => void;
  onOpenCart: () => void;
}

export const PAGE_ROUTES: Record<PageId, string> = {
  home: '/',
  about: '/ve-chung-toi',
  collection: '/bo-suu-tap',
  tailoring: '/may-do',
  showroom: '/showroom',
  policies: '/chinh-sach',
};

const NAV_ITEMS: { page: Exclude<PageId, 'home'>; label: string }[] = [
  { page: 'about', label: 'Về Chúng Tôi' },
  { page: 'collection', label: 'Bộ Sưu Tập' },
  { page: 'tailoring', label: 'May Đo Theo Yêu Cầu' },
  { page: 'showroom', label: 'Showroom' },
  { page: 'policies', label: 'Chính Sách' },
];

export function Header({
  activePage,
  cartCount,
  discountPercent = 0,
  searchQuery,
  onNavigate,
  onSearchChange,
  onSelectProduct,
  onOpenCart,
}: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      window.requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!dropdownOpen && !searchOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setSearchOpen(false);
      }
    };

    const handlePointerDown = (event: globalThis.MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
        setSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [dropdownOpen, searchOpen]);

  const quickResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return COLLECTION_PRODUCTS.filter((item) => matchesProductSearch(item, searchQuery));
  }, [searchQuery]);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    setDropdownOpen(false);
    setSearchOpen(false);
    onNavigate(page);
  };

  const handleGoToCollectionSearch = () => {
    setSearchOpen(false);
    setDropdownOpen(false);
    onNavigate('collection');
  };

  const handleSearchSubmit = (event: FormEvent) => {
    event.preventDefault();
    handleGoToCollectionSearch();
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E5DFD5]"
    >
      <div className="relative max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left Cluster: BrandLogo + 5 Category Pages placed directly next to Logo on desktop */}
        <div className="flex items-center gap-3 lg:gap-5 xl:gap-7 min-w-0">
          <a
            href={PAGE_ROUTES.home}
            onClick={(e) => handleLinkClick(e, 'home')}
            aria-label="Dáng Kiều — Trang chủ"
            aria-current={activePage === 'home' ? 'page' : undefined}
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429] rounded-md"
          >
            <BrandLogo variant="light" />
          </a>

          <span
            aria-hidden="true"
            className="hidden lg:block h-5 w-px bg-[#DFD7CA] shrink-0"
          />

          <nav
            aria-label="Điều hướng chính"
            className="nav-desktop-inline items-center flex-nowrap gap-3 lg:gap-4 xl:gap-6 text-[12px] lg:text-[13px] xl:text-sm font-medium text-[#5C554E] relative z-10"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.page;
              return (
                <a
                  key={item.page}
                  href={PAGE_ROUTES[item.page]}
                  onClick={(e) => handleLinkClick(e, item.page)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center min-h-[40px] transition-colors duration-150 border-b-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429] rounded-sm ${
                    isActive
                      ? 'text-[#8F2429] font-semibold border-[#8F2429]'
                      : 'border-transparent text-[#5C554E] hover:text-[#161413] hover:border-[#8F2429]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right Cluster: Quick Search + Compact Cart Button + Phone/Tablet Category Dropdown */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setDropdownOpen(false);
              setSearchOpen((prev) => !prev);
            }}
            aria-label={searchOpen ? 'Đóng thanh tìm kiếm' : 'Tìm kiếm sản phẩm áo dài'}
            aria-expanded={searchOpen}
            className={`inline-flex items-center justify-center gap-1.5 h-9 px-2.5 xl:px-3 border rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429] ${
              searchOpen
                ? 'bg-[#8F2429] text-white border-[#8F2429]'
                : 'bg-white text-[#161413] border-[#E5DFD5] hover:border-[#161413] hover:bg-[#F1EDE7]'
            }`}
          >
            <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden xl:inline">Tìm kiếm</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center justify-center gap-1.5 h-9 px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold tracking-wide bg-[#C59B27] text-[#161413] hover:bg-[#B2891E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429] focus-visible:ring-offset-2"
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              Giỏ<span className="hidden sm:inline"> Hàng</span> (<span className="tabular-nums">{cartCount}</span>)
              {discountPercent > 0 && (
                <span className="ml-1 text-[#6B1519] font-bold tabular-nums">· -{discountPercent}%</span>
              )}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setDropdownOpen((prev) => !prev);
            }}
            aria-label={dropdownOpen ? 'Đóng danh mục thả xuống' : 'Mở danh mục thả xuống'}
            aria-expanded={dropdownOpen}
            aria-haspopup="true"
            className={`nav-mobile-dropdown-inline items-center justify-center gap-1 h-9 px-2.5 sm:px-3 text-xs font-semibold border rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429] ${
              dropdownOpen
                ? 'bg-[#8F2429] text-white border-[#8F2429]'
                : 'bg-white text-[#161413] border-[#E5DFD5] hover:bg-[#F1EDE7]'
            }`}
          >
            <span>Danh Mục</span>
            <ChevronDown
              className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                dropdownOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Phone & Tablet Dropdown Panel */}
        {dropdownOpen && (
          <nav
            aria-label="Danh mục trang"
            className="nav-mobile-dropdown flex-col absolute left-4 right-4 sm:left-auto sm:right-6 sm:w-72 top-full mt-1.5 bg-[#FAF8F5] border border-[#E5DFD5] rounded-md shadow-[0_18px_40px_-14px_rgba(22,20,19,0.22)] z-50 py-1.5 overflow-hidden"
          >
            <a
              href={PAGE_ROUTES.home}
              onClick={(e) => handleLinkClick(e, 'home')}
              aria-current={activePage === 'home' ? 'page' : undefined}
              className={`min-h-[44px] px-4 flex items-center justify-between text-sm border-b border-[#E5DFD5]/60 whitespace-nowrap transition-colors ${
                activePage === 'home'
                  ? 'font-semibold text-[#8F2429] bg-white'
                  : 'font-medium text-[#161413] hover:bg-[#F1EDE7]'
              }`}
            >
              <span>Trang Chủ</span>
              {activePage === 'home' && <span className="text-xs text-[#8F2429]">Đang xem</span>}
            </a>

            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.page;
              return (
                <a
                  key={item.page}
                  href={PAGE_ROUTES[item.page]}
                  onClick={(e) => handleLinkClick(e, item.page)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[44px] px-4 flex items-center justify-between text-sm border-b border-[#E5DFD5]/60 last:border-b-0 whitespace-nowrap transition-colors ${
                    isActive
                      ? 'font-semibold text-[#8F2429] bg-white'
                      : 'font-medium text-[#161413] hover:bg-[#F1EDE7]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs text-[#8F2429]">Đang xem</span>}
                </a>
              );
            })}
          </nav>
        )}
      </div>

      {/* Expandable Header Quick Search Panel */}
      {searchOpen && (
        <div className="border-t border-[#E5DFD5] bg-[#FAF8F5] shadow-[0_16px_36px_-14px_rgba(22,20,19,0.18)]">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-4 space-y-3">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-[#5C554E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Tìm áo dài theo tên, họa tiết thêu, sắc lụa (ví dụ: hoa sen, đỏ son, cách tân)..."
                  aria-label="Tìm kiếm sản phẩm áo dài"
                  className="w-full h-11 pl-10 pr-10 bg-white border border-[#D5CCC0] rounded-md text-sm text-[#161413] placeholder:text-[#7A7168] focus:outline-none focus:border-[#8F2429]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Xóa từ khóa tìm kiếm"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center text-[#5C554E] hover:text-[#161413] hover:bg-[#F1EDE7] rounded-md cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="submit"
                className="h-11 px-4 sm:px-5 bg-[#8F2429] text-white text-xs font-semibold hover:bg-[#731C20] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Tìm
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Đóng tìm kiếm"
                className="w-11 h-11 inline-flex items-center justify-center border border-[#D5CCC0] bg-white text-[#161413] hover:bg-[#F1EDE7] rounded-md transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </form>

            {searchQuery.trim() !== '' && (
              <div className="pt-1">
                {quickResults.length === 0 ? (
                  <p className="text-xs text-[#5C554E] py-2">
                    Không tìm thấy mẫu áo dài phù hợp với “<strong className="text-[#161413]">{searchQuery}</strong>”.
                    Hãy thử từ khóa như <em>hoa sen</em>, <em>đỏ son</em>, <em>bích ngọc</em> hoặc <em>cách tân</em>.
                  </p>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5C554E]">
                      <span>
                        Tìm thấy <strong className="text-[#161413] tabular-nums">{quickResults.length}</strong> mẫu áo
                        dài phù hợp
                      </span>
                      <button
                        type="button"
                        onClick={handleGoToCollectionSearch}
                        className="text-xs font-semibold text-[#8F2429] hover:underline cursor-pointer"
                      >
                        Xem tất cả trong Bộ Sưu Tập
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[50vh] overflow-y-auto">
                      {quickResults.map((product) => {
                        const firstColor = product.colorways[0];
                        return (
                          <button
                            key={product.id}
                            type="button"
                            onClick={() => {
                              setSearchOpen(false);
                              onSelectProduct(product, firstColor);
                            }}
                            className="flex items-center gap-3 p-2 bg-white border border-[#E5DFD5] hover:border-[#8F2429] rounded-md text-left transition-colors cursor-pointer"
                          >
                            <div className="w-12 h-16 bg-[#F1EDE7] rounded-sm overflow-hidden shrink-0">
                              <SafeImage
                                src={firstColor.image}
                                alt={product.name}
                                fallbackTitle={product.name}
                                className="w-full h-full object-cover object-top"
                              />
                            </div>
                            <div className="min-w-0 flex-1 space-y-0.5">
                              <p className="font-serif text-sm font-semibold text-[#161413] truncate">
                                {product.name}
                              </p>
                              <p className="text-[11px] text-[#5C554E] truncate">
                                {product.category} · {firstColor.name}
                              </p>
                              <p className="text-xs font-semibold text-[#8F2429] tabular-nums">
                                {formatVND(product.price)}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
