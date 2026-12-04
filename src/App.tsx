import { MouseEvent, useEffect, useMemo, useState } from 'react';
import { BrandLogo } from './components/BrandLogo';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { DiscountWheelModal } from './components/DiscountWheelModal';
import { Header, PAGE_ROUTES } from './components/Header';
import { MiniWheelTrigger } from './components/MiniWheelTrigger';
import { ProductModal, SelectedSizingOption } from './components/ProductModal';
import {
  COLLECTION_PRODUCTS,
  CustomMeasurements,
  PageId,
  ProductColorway,
  ProductItem,
  ProductSize,
} from './data/collection';
import { AboutPage } from './pages/AboutPage';
import { CollectionPage } from './pages/CollectionPage';
import { CustomTailoringPage } from './pages/CustomTailoringPage';
import { HomePage } from './pages/HomePage';
import { PoliciesPage } from './pages/PoliciesPage';
import { ShowroomPage } from './pages/ShowroomPage';

const WHEEL_STORAGE_KEY = 'dangkieu_wheel_offer_v2';
const CART_STORAGE_KEY = 'dangkieu_cart_v1';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Dáng Kiều | Áo Dài Lụa Tơ Tằm & Thêu Tay Thủ Công',
  about: 'Về Chúng Tôi | Dáng Kiều Atelier',
  collection: 'Bộ Sưu Tập Áo Dài | Dáng Kiều',
  tailoring: 'May Đo Theo Yêu Cầu | Dáng Kiều',
  showroom: 'Hệ Thống Showroom & Đặt Lịch | Dáng Kiều',
  policies: 'Chính Sách Đổi Sửa, Giao Hàng & Bảo Quản | Dáng Kiều',
};

const FOOTER_LINKS: { page: Exclude<PageId, 'home'>; label: string }[] = [
  { page: 'about', label: 'Về Chúng Tôi' },
  { page: 'collection', label: 'Bộ Sưu Tập' },
  { page: 'tailoring', label: 'May Đo Theo Yêu Cầu' },
  { page: 'showroom', label: 'Showroom' },
  { page: 'policies', label: 'Chính Sách' },
];

interface StoredWheelState {
  status: 'won' | 'dismissed';
  discountPercent: number;
}

interface SerializedCartEntry {
  key: string;
  productId: string;
  colorwayId: string;
  sizingMode: 'standard' | 'custom';
  size?: ProductSize;
  customMeasurements?: CustomMeasurements;
  quantity: number;
}

function readStoredWheelState(): StoredWheelState | null {
  try {
    const raw = window.localStorage.getItem(WHEEL_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredWheelState>;
    if (parsed.status === 'won' && typeof parsed.discountPercent === 'number') {
      return { status: 'won', discountPercent: parsed.discountPercent };
    }
    if (parsed.status === 'dismissed') {
      return { status: 'dismissed', discountPercent: 0 };
    }
    return null;
  } catch {
    return null;
  }
}

function readStoredCart(): CartEntry[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const restored: CartEntry[] = [];
    for (const entry of parsed as Partial<SerializedCartEntry>[]) {
      if (!entry || typeof entry.productId !== 'string' || typeof entry.colorwayId !== 'string') {
        continue;
      }
      const product = COLLECTION_PRODUCTS.find((p) => p.id === entry.productId);
      if (!product) continue;
      const colorway =
        product.colorways.find((c) => c.id === entry.colorwayId) ?? product.colorways[0];
      const quantity =
        typeof entry.quantity === 'number' && Number.isFinite(entry.quantity)
          ? Math.max(1, Math.min(10, Math.round(entry.quantity)))
          : 1;
      const sizingMode = entry.sizingMode === 'custom' ? 'custom' : 'standard';

      restored.push({
        key:
          typeof entry.key === 'string' && entry.key.length > 0
            ? entry.key
            : `${product.id}-${colorway.id}-${sizingMode}`,
        product,
        colorway,
        sizingMode,
        size: entry.size ?? 'M',
        customMeasurements: entry.customMeasurements,
        quantity,
      });
    }
    return restored;
  } catch {
    return [];
  }
}

function writeStoredCart(items: CartEntry[]): void {
  try {
    const serialized: SerializedCartEntry[] = items.map((item) => ({
      key: item.key,
      productId: item.product.id,
      colorwayId: item.colorway.id,
      sizingMode: item.sizingMode,
      size: item.size,
      customMeasurements: item.customMeasurements,
      quantity: item.quantity,
    }));
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serialized));
  } catch {
    // Ignore storage failures in restricted browsing contexts
  }
}

function mapSegmentToPage(segment: string): PageId {
  const normalized = segment.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (normalized === 've-chung-toi') return 'about';
  if (normalized === 'bo-suu-tap') return 'collection';
  if (normalized === 'may-do') return 'tailoring';
  if (normalized === 'showroom') return 'showroom';
  if (normalized === 'chinh-sach') return 'policies';
  return 'home';
}

function parsePageFromLocation(): PageId {
  const pathPage = mapSegmentToPage(window.location.pathname);
  if (pathPage !== 'home') {
    return pathPage;
  }

  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash) {
    return mapSegmentToPage(hash);
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => parsePageFromLocation());
  const [searchQuery, setSearchQuery] = useState('');
  const [wheelModalOpen, setWheelModalOpen] = useState<boolean>(
    () => readStoredWheelState() === null
  );
  const [discountPercent, setDiscountPercent] = useState<number>(
    () => readStoredWheelState()?.discountPercent ?? 0
  );
  const [activeModal, setActiveModal] = useState<{
    product: ProductItem;
    colorway: ProductColorway;
    allowProductSwitch?: boolean;
  } | null>(null);
  const [cartState, setCartState] = useState<{
    open: boolean;
    startAtCheckout: boolean;
  }>({
    open: false,
    startAtCheckout: false,
  });
  const [cartItems, setCartItems] = useState<CartEntry[]>(() => readStoredCart());

  // Sync clean URL on initial mount if loaded via legacy #/... hash URL
  useEffect(() => {
    const initialPage = parsePageFromLocation();
    const targetPath = PAGE_ROUTES[initialPage];
    if (window.location.hash.startsWith('#/') && window.location.pathname !== targetPath) {
      window.history.replaceState({ page: initialPage }, '', targetPath);
    }
  }, []);

  // Listen to browser Back/Forward navigation and cross-tab storage updates
  useEffect(() => {
    const handleRouteSync = () => {
      setCurrentPage(parsePageFromLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    const handleStorageSync = (event: StorageEvent) => {
      if (event.key === CART_STORAGE_KEY) {
        setCartItems(readStoredCart());
      } else if (event.key === WHEEL_STORAGE_KEY) {
        const nextWheel = readStoredWheelState();
        if (nextWheel) {
          setDiscountPercent(nextWheel.discountPercent);
          if (nextWheel.status === 'won' || nextWheel.status === 'dismissed') {
            setWheelModalOpen(false);
          }
        }
      }
    };

    window.addEventListener('popstate', handleRouteSync);
    window.addEventListener('hashchange', handleRouteSync);
    window.addEventListener('storage', handleStorageSync);
    return () => {
      window.removeEventListener('popstate', handleRouteSync);
      window.removeEventListener('hashchange', handleRouteSync);
      window.removeEventListener('storage', handleStorageSync);
    };
  }, []);

  // Persist cart changes across pages and reloads
  useEffect(() => {
    writeStoredCart(cartItems);
  }, [cartItems]);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  const navigateTo = (page: PageId) => {
    const targetPath = PAGE_ROUTES[page];
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState({ page }, '', targetPath);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleFooterLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    page: PageId
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    navigateTo(page);
  };

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const upsertCartItem = (
    product: ProductItem,
    colorway: ProductColorway,
    sizing: SelectedSizingOption,
    quantity = 1
  ) => {
    const measurementSig =
      sizing.mode === 'custom' && sizing.customMeasurements
        ? `custom-${sizing.customMeasurements.height}-${sizing.customMeasurements.bust}-${sizing.customMeasurements.waist}-${sizing.customMeasurements.hip}-${sizing.customMeasurements.length}`
        : `std-${sizing.size ?? 'M'}`;
    const key = `${product.id}-${colorway.id}-${measurementSig}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          product,
          colorway,
          sizingMode: sizing.mode,
          size: sizing.size,
          customMeasurements: sizing.customMeasurements,
          quantity,
        },
      ];
    });
  };

  const handleOrderNow = (
    product: ProductItem,
    colorway: ProductColorway,
    sizing: SelectedSizingOption,
    quantity = 1
  ) => {
    upsertCartItem(product, colorway, sizing, quantity);
    setActiveModal(null);
    setCartState({ open: true, startAtCheckout: true });
  };

  const handleOpenHeroQuickOrder = () => {
    const flagship = COLLECTION_PRODUCTS[0];
    setActiveModal({
      product: flagship,
      colorway: flagship.colorways[0],
      allowProductSwitch: true,
    });
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleWinWheelDiscount = (percent: number) => {
    setDiscountPercent(percent);
    try {
      window.localStorage.setItem(
        WHEEL_STORAGE_KEY,
        JSON.stringify({ status: 'won', discountPercent: percent })
      );
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
  };

  const handleDismissWheel = () => {
    setWheelModalOpen(false);
    if (discountPercent === 0) {
      try {
        window.localStorage.setItem(
          WHEEL_STORAGE_KEY,
          JSON.stringify({ status: 'dismissed', discountPercent: 0 })
        );
      } catch {
        // Ignore storage failures in restricted browsing contexts
      }
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#161413]">
      <Header
        activePage={currentPage}
        cartCount={totalCartCount}
        discountPercent={discountPercent}
        searchQuery={searchQuery}
        onNavigate={navigateTo}
        onSearchChange={setSearchQuery}
        onSelectProduct={(prod, colorway) =>
          setActiveModal({ product: prod, colorway, allowProductSwitch: false })
        }
        onOpenCart={() => setCartState({ open: true, startAtCheckout: false })}
      />

      <main className="flex-1">
        <div key={currentPage} className="page-transition-enter">
          {currentPage === 'home' && (
            <HomePage
              discountPercent={discountPercent}
              onNavigate={navigateTo}
              onQuickOrderHero={handleOpenHeroQuickOrder}
              onSelectProduct={(prod, colorway) =>
                setActiveModal({ product: prod, colorway, allowProductSwitch: false })
              }
            />
          )}

          {currentPage === 'about' && <AboutPage onNavigate={navigateTo} />}

          {currentPage === 'collection' && (
            <CollectionPage
              discountPercent={discountPercent}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onNavigate={navigateTo}
              onSelectProduct={(prod, colorway) =>
                setActiveModal({ product: prod, colorway, allowProductSwitch: false })
              }
            />
          )}

          {currentPage === 'tailoring' && (
            <CustomTailoringPage
              discountPercent={discountPercent}
              onNavigate={navigateTo}
              onAddToCart={upsertCartItem}
              onOrderNow={handleOrderNow}
            />
          )}

          {currentPage === 'showroom' && <ShowroomPage />}

          {currentPage === 'policies' && <PoliciesPage onNavigate={navigateTo} />}
        </div>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#161413] text-[#FAF8F5] py-12 border-t border-[#2E2A27]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3">
            <a
              href={PAGE_ROUTES.home}
              onClick={(e) => handleFooterLinkClick(e, 'home')}
              aria-label="Dáng Kiều — Trang chủ"
              className="inline-flex items-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-md"
            >
              <BrandLogo variant="dark" />
            </a>
            <p className="text-xs text-[#B8B0A6]">
              Áo Dài Lụa Tơ Tằm Truyền Thống &amp; Cách Tân · Thêu Tay Thủ Công Việt Nam
            </p>
          </div>

          <nav
            aria-label="Liên kết chân trang"
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-[#D5CCC0]"
          >
            {FOOTER_LINKS.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <a
                  key={item.page}
                  href={PAGE_ROUTES[item.page]}
                  onClick={(e) => handleFooterLinkClick(e, item.page)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`transition-colors whitespace-nowrap rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                    isActive
                      ? 'text-[#F5E6C8] font-semibold underline underline-offset-4'
                      : 'hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <span className="text-[#8E867D] whitespace-nowrap">© 2026 Dáng Kiều Atelier</span>
          </nav>
        </div>
      </footer>

      <ProductModal
        product={activeModal?.product ?? null}
        initialColorway={activeModal?.colorway ?? null}
        allowProductSwitch={Boolean(activeModal?.allowProductSwitch)}
        discountPercent={discountPercent}
        onClose={() => setActiveModal(null)}
        onAddToCart={upsertCartItem}
        onOrderNow={handleOrderNow}
      />

      <CartDrawer
        isOpen={cartState.open}
        startAtCheckout={cartState.startAtCheckout}
        discountPercent={discountPercent}
        items={cartItems}
        onClose={() => setCartState({ open: false, startAtCheckout: false })}
        onExploreCollection={() => navigateTo('collection')}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      <DiscountWheelModal
        isOpen={wheelModalOpen}
        onClose={handleDismissWheel}
        onWinDiscount={handleWinWheelDiscount}
      />

      {discountPercent === 0 && !wheelModalOpen && (
        <MiniWheelTrigger onOpen={() => setWheelModalOpen(true)} />
      )}
    </div>
  );
}
