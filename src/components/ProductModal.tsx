import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  COLLECTION_PRODUCTS,
  CustomMeasurements,
  formatVND,
  ProductColorway,
  ProductItem,
  ProductSize,
  SIZE_CHART,
} from '../data/collection';
import { SafeImage } from './SafeImage';

export interface SelectedSizingOption {
  mode: 'standard' | 'custom';
  size?: ProductSize;
  customMeasurements?: CustomMeasurements;
}

interface ProductModalProps {
  product: ProductItem | null;
  initialColorway: ProductColorway | null;
  allowProductSwitch?: boolean;
  discountPercent?: number;
  onClose: () => void;
  onAddToCart: (
    product: ProductItem,
    colorway: ProductColorway,
    sizing: SelectedSizingOption,
    quantity: number
  ) => void;
  onOrderNow: (
    product: ProductItem,
    colorway: ProductColorway,
    sizing: SelectedSizingOption,
    quantity: number
  ) => void;
}

const INITIAL_MEASUREMENTS: CustomMeasurements = {
  height: '160',
  bust: '86',
  waist: '66',
  hip: '92',
  length: '130',
};

function compactRange(val: string): string {
  return val.replace(/\s*cm$/i, '').replace(/\s*kg$/i, '').replace(/\s*–\s*/g, '–');
}

export function ProductModal({
  product,
  initialColorway,
  allowProductSwitch = false,
  discountPercent = 0,
  onClose,
  onAddToCart,
  onOrderNow,
}: ProductModalProps) {
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(product);
  const [selectedColorway, setSelectedColorway] = useState<ProductColorway | null>(initialColorway);
  const [sizingMode, setSizingMode] = useState<'standard' | 'custom'>('standard');
  const [selectedSize, setSelectedSize] = useState<ProductSize>('M');
  const [measurements, setMeasurements] = useState<CustomMeasurements>(INITIAL_MEASUREMENTS);
  const [measurementError, setMeasurementError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!product) {
      setActiveProduct(null);
      setSelectedColorway(null);
      return;
    }
    setActiveProduct(product);
    setSelectedColorway(initialColorway ?? product.colorways[0]);
    setSizingMode('standard');
    setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
    setMeasurements(INITIAL_MEASUREMENTS);
    setMeasurementError('');
    setQuantity(1);
    setAddedFeedback(false);
  }, [product, initialColorway]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product || !activeProduct || !selectedColorway) return null;

  const activeSizeRow = SIZE_CHART.find((row) => row.size === selectedSize) ?? SIZE_CHART[1];
  const discountedUnitPrice =
    discountPercent > 0
      ? Math.round(activeProduct.price * (1 - discountPercent / 100))
      : activeProduct.price;

  const handleSwitchProduct = (newProductId: string) => {
    const found = COLLECTION_PRODUCTS.find((p) => p.id === newProductId);
    if (found) {
      setActiveProduct(found);
      setSelectedColorway(found.colorways[0]);
    }
  };

  const validateMeasurements = (): boolean => {
    const h = Number(measurements.height);
    const b = Number(measurements.bust);
    const w = Number(measurements.waist);
    const hip = Number(measurements.hip);
    const len = Number(measurements.length);

    if (!h || h < 135 || h > 190) {
      setMeasurementError('Vui lòng nhập chiều cao hợp lệ (135 – 190 cm).');
      return false;
    }
    if (!b || b < 68 || b > 125 || !w || w < 52 || w > 110 || !hip || hip < 75 || hip > 130) {
      setMeasurementError('Vui lòng nhập đủ số đo 3 vòng (Ngực, Eo, Mông) hợp lệ theo đơn vị cm.');
      return false;
    }
    if (!len || len < 90 || len > 155) {
      setMeasurementError('Vui lòng nhập chiều dài áo dài mong muốn (90 – 155 cm).');
      return false;
    }
    setMeasurementError('');
    return true;
  };

  const getSizingOption = (): SelectedSizingOption | null => {
    if (sizingMode === 'custom') {
      if (!validateMeasurements()) return null;
      return { mode: 'custom', customMeasurements: { ...measurements } };
    }
    return { mode: 'standard', size: selectedSize };
  };

  const handleAddOnly = () => {
    const sizing = getSizingOption();
    if (!sizing) return;
    onAddToCart(activeProduct, selectedColorway, sizing, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => {
      setAddedFeedback(false);
      onClose();
    }, 650);
  };

  const handleBuyImmediately = () => {
    const sizing = getSizingOption();
    if (!sizing) return;
    onOrderNow(activeProduct, selectedColorway, sizing, quantity);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] bg-[#FAF8F5] border border-[#E5DFD5] rounded-md shadow-2xl grid grid-cols-1 md:grid-cols-12 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Đóng cửa sổ đặt hàng"
          className="absolute top-3 right-5 z-30 inline-flex items-center justify-center w-11 h-11 bg-white text-[#161413] border border-[#D5CCC0] rounded-md shadow-sm hover:bg-[#C59B27] hover:border-[#C59B27] hover:text-[#161413] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Ao Dai Editorial Photo */}
        <div className="md:col-span-5 bg-[#F1EDE7] aspect-[3/4] md:aspect-auto md:h-full max-h-[42vh] md:max-h-[92vh] overflow-hidden">
          <SafeImage
            src={selectedColorway.image}
            alt={`${activeProduct.name} — ${selectedColorway.name}`}
            fallbackTitle={activeProduct.name}
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Right: Contiguous Purchase & Clean Size Chart */}
        <div className="md:col-span-7 p-5 sm:p-7 pr-6 sm:pr-8 flex flex-col justify-between gap-4 max-h-[50vh] md:max-h-[92vh] overflow-y-auto">
          <div className="space-y-4">
            {/* Optional Quick Design Switcher when opened from Hero "Đặt Hàng Ngay" */}
            {allowProductSwitch && (
              <div className="pr-12">
                <label htmlFor="quick-order-design" className="block text-xs font-semibold text-[#8F2429] mb-1.5">
                  Chọn nhanh mẫu áo dài đặt hàng
                </label>
                <select
                  id="quick-order-design"
                  value={activeProduct.id}
                  onChange={(e) => handleSwitchProduct(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 bg-white border border-[#D5CCC0] rounded-md text-sm font-medium text-[#161413] focus:outline-none focus:border-[#8F2429] cursor-pointer"
                >
                  {COLLECTION_PRODUCTS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} — {formatVND(item.price)}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className={!allowProductSwitch ? 'pr-10' : ''}>
              <p className="text-xs text-[#5C554E] font-medium">
                {activeProduct.category} · Mã {activeProduct.sku} ·{' '}
                {selectedColorway.tone === 'Pastel' ? 'Pastel Xu Hướng' : 'Sắc Cổ Điển'}
              </p>
              <h2
                id="modal-product-title"
                className="font-serif text-2xl sm:text-[28px] font-semibold text-[#161413] mt-1 leading-snug"
              >
                {activeProduct.name}
              </h2>
              <div className="flex flex-wrap items-baseline gap-2.5 mt-1">
                <p className="text-xl font-semibold text-[#8F2429] tabular-nums">
                  {formatVND(discountedUnitPrice)}
                </p>
                {discountPercent > 0 && (
                  <>
                    <span className="text-sm text-[#5C554E] line-through tabular-nums">
                      {formatVND(activeProduct.price)}
                    </span>
                    <span className="text-xs font-medium text-[#8F2429] tabular-nums">
                      Ưu đãi Vòng Quay -{discountPercent}%
                    </span>
                  </>
                )}
              </div>
            </div>

            <p className="text-sm text-[#3F3A35] leading-relaxed">{activeProduct.description}</p>

            {/* Colorway Selection */}
            <div className="space-y-2 pt-2.5 border-t border-[#E5DFD5]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#161413]">Màu lụa</span>
                <span className="text-[#5C554E]">{selectedColorway.name}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {activeProduct.colorways.map((colorway) => {
                  const active = colorway.id === selectedColorway.id;
                  return (
                    <button
                      key={colorway.id}
                      type="button"
                      onClick={() => setSelectedColorway(colorway)}
                      aria-label={`Màu ${colorway.name}`}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 min-h-[44px] sm:min-h-[40px] px-3 py-1.5 text-xs border rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-[#161413] bg-white text-[#161413] font-semibold'
                          : 'border-[#E5DFD5] bg-transparent text-[#5C554E] hover:border-[#161413]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-[#D5CCC0] shrink-0"
                        style={{ backgroundColor: colorway.hex }}
                      />
                      <span>{colorway.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sizing Mode Switch: Clean label without (S / M / L / XL) */}
            <div className="space-y-3 pt-2.5 border-t border-[#E5DFD5]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#161413]">Chọn kích cỡ &amp; đối chiếu số đo</span>
                {sizingMode === 'standard' && (
                  <span className="text-xs text-[#8F2429] font-medium tabular-nums">
                    Đã chọn Size {selectedSize} ({activeSizeRow.weight})
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F1EDE7] border border-[#E5DFD5] rounded-md">
                <button
                  type="button"
                  onClick={() => {
                    setSizingMode('standard');
                    setMeasurementError('');
                  }}
                  className={`min-h-[44px] sm:min-h-[40px] px-3 text-xs font-medium rounded-md transition-colors cursor-pointer truncate ${
                    sizingMode === 'standard'
                      ? 'bg-white text-[#161413] font-semibold shadow-xs'
                      : 'text-[#5C554E] hover:text-[#161413]'
                  }`}
                >
                  Bảng Size Chuẩn
                </button>
                <button
                  type="button"
                  onClick={() => setSizingMode('custom')}
                  className={`min-h-[44px] sm:min-h-[40px] px-3 text-xs font-medium rounded-md transition-colors cursor-pointer truncate ${
                    sizingMode === 'custom'
                      ? 'bg-white text-[#161413] font-semibold shadow-xs'
                      : 'text-[#5C554E] hover:text-[#161413]'
                  }`}
                >
                  May Theo Số Đo Riêng
                </button>
              </div>

              {sizingMode === 'standard' ? (
                <div className="space-y-3">
                  {/* Size Buttons */}
                  <div className="grid grid-cols-4 gap-2">
                    {activeProduct.sizes.map((size) => {
                      const active = size === selectedSize;
                      const row = SIZE_CHART.find((r) => r.size === size);
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          aria-pressed={active}
                          className={`min-h-[48px] px-2 py-1.5 flex flex-col items-center justify-center border rounded-md transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#C59B27] text-[#161413] border-[#C59B27]'
                              : 'bg-white text-[#161413] border-[#E5DFD5] hover:border-[#C59B27]'
                          }`}
                        >
                          <span className="text-sm font-semibold leading-tight">{size}</span>
                          {row && (
                            <span
                              className={`text-[11px] tabular-nums ${
                                active ? 'text-[#3F3A35]' : 'text-[#5C554E]'
                              }`}
                            >
                              {row.weight}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Always-Visible Complete Size Chart - zero horizontal clipping */}
                  <div className="bg-white border border-[#E5DFD5] rounded-md overflow-hidden">
                    <div className="px-3 py-2 bg-[#F1EDE7]/70 border-b border-[#E5DFD5] flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#161413]">
                        Bảng Số Đo Áo Dài Chuẩn
                      </span>
                      <span className="text-[11px] text-[#5C554E]">Đơn vị: cm · Cân nặng: kg</span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-[11px] sm:text-xs text-left">
                        <thead>
                          <tr className="border-b border-[#E5DFD5] text-[#5C554E] bg-[#FAF8F5]">
                            <th className="py-2 pl-2.5 pr-1.5 font-semibold">Size</th>
                            <th className="py-2 px-1.5 font-semibold">Cao</th>
                            <th className="py-2 px-1.5 font-semibold">Nặng</th>
                            <th className="py-2 px-1.5 font-semibold">Ngực</th>
                            <th className="py-2 px-1.5 font-semibold">Eo</th>
                            <th className="py-2 px-1.5 font-semibold">Mông</th>
                            <th className="py-2 pl-1.5 pr-2.5 font-semibold">Dài áo</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F1EDE7] tabular-nums">
                          {SIZE_CHART.map((row) => {
                            const isRowSelected = row.size === selectedSize;
                            return (
                              <tr
                                key={row.size}
                                onClick={() => setSelectedSize(row.size)}
                                className={`cursor-pointer transition-colors ${
                                  isRowSelected
                                    ? 'bg-[#8F2429]/8 text-[#161413] font-semibold'
                                    : 'hover:bg-[#FAF8F5] text-[#3F3A35]'
                                }`}
                              >
                                <td className="py-2 pl-2.5 pr-1.5">
                                  <span
                                    className={`inline-block w-6 text-center py-0.5 rounded-md ${
                                      isRowSelected ? 'bg-[#8F2429] text-white' : 'text-[#161413] font-semibold'
                                    }`}
                                  >
                                    {row.size}
                                  </span>
                                </td>
                                <td className="py-2 px-1.5 whitespace-nowrap">{compactRange(row.height)}</td>
                                <td className="py-2 px-1.5 whitespace-nowrap">{compactRange(row.weight)}</td>
                                <td className="py-2 px-1.5 whitespace-nowrap">{compactRange(row.bust)}</td>
                                <td className="py-2 px-1.5 whitespace-nowrap">{compactRange(row.waist)}</td>
                                <td className="py-2 px-1.5 whitespace-nowrap">{compactRange(row.hip)}</td>
                                <td className="py-2 pl-1.5 pr-2.5 whitespace-nowrap">{compactRange(row.length)}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-white border border-[#E5DFD5] rounded-md space-y-3">
                  <p className="text-xs text-[#5C554E]">
                    Nhập số đo cơ thể (cm). Thợ may Dáng Kiều hoàn thiện trong 5–7 ngày làm việc và miễn phí chỉnh sửa 1
                    lần.
                  </p>

                  {measurementError && (
                    <p className="text-xs text-[#8F2429] bg-[#8F2429]/10 p-2 border border-[#8F2429]/30 rounded-md" role="alert">
                      {measurementError}
                    </p>
                  )}

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    <div>
                      <label htmlFor="m-height" className="block text-[11px] font-medium text-[#5C554E] mb-1">
                        Chiều cao (cm)
                      </label>
                      <input
                        id="m-height"
                        type="number"
                        min={135}
                        max={190}
                        value={measurements.height}
                        onChange={(e) => setMeasurements({ ...measurements, height: e.target.value })}
                        className="w-full min-h-[40px] px-2.5 py-1.5 bg-[#FAF8F5] border border-[#D5CCC0] rounded-md text-sm tabular-nums focus:outline-none focus:border-[#8F2429]"
                      />
                    </div>
                    <div>
                      <label htmlFor="m-bust" className="block text-[11px] font-medium text-[#5C554E] mb-1">
                        Vòng ngực (cm)
                      </label>
                      <input
                        id="m-bust"
                        type="number"
                        min={68}
                        max={125}
                        value={measurements.bust}
                        onChange={(e) => setMeasurements({ ...measurements, bust: e.target.value })}
                        className="w-full min-h-[40px] px-2.5 py-1.5 bg-[#FAF8F5] border border-[#D5CCC0] rounded-md text-sm tabular-nums focus:outline-none focus:border-[#8F2429]"
                      />
                    </div>
                    <div>
                      <label htmlFor="m-waist" className="block text-[11px] font-medium text-[#5C554E] mb-1">
                        Vòng eo (cm)
                      </label>
                      <input
                        id="m-waist"
                        type="number"
                        min={52}
                        max={110}
                        value={measurements.waist}
                        onChange={(e) => setMeasurements({ ...measurements, waist: e.target.value })}
                        className="w-full min-h-[40px] px-2.5 py-1.5 bg-[#FAF8F5] border border-[#D5CCC0] rounded-md text-sm tabular-nums focus:outline-none focus:border-[#8F2429]"
                      />
                    </div>
                    <div>
                      <label htmlFor="m-hip" className="block text-[11px] font-medium text-[#5C554E] mb-1">
                        Vòng mông (cm)
                      </label>
                      <input
                        id="m-hip"
                        type="number"
                        min={75}
                        max={130}
                        value={measurements.hip}
                        onChange={(e) => setMeasurements({ ...measurements, hip: e.target.value })}
                        className="w-full min-h-[40px] px-2.5 py-1.5 bg-[#FAF8F5] border border-[#D5CCC0] rounded-md text-sm tabular-nums focus:outline-none focus:border-[#8F2429]"
                      />
                    </div>
                    <div className="col-span-2 sm:col-span-2">
                      <label htmlFor="m-length" className="block text-[11px] font-medium text-[#5C554E] mb-1">
                        Chiều dài áo dài mong muốn (cm)
                      </label>
                      <input
                        id="m-length"
                        type="number"
                        min={90}
                        max={155}
                        value={measurements.length}
                        onChange={(e) => setMeasurements({ ...measurements, length: e.target.value })}
                        className="w-full min-h-[40px] px-2.5 py-1.5 bg-[#FAF8F5] border border-[#D5CCC0] rounded-md text-sm tabular-nums focus:outline-none focus:border-[#8F2429]"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Fabric & Craftsmanship Specifications */}
            <div className="space-y-1 pt-2.5 border-t border-[#E5DFD5] text-xs text-[#5C554E] leading-relaxed">
              <p>
                <strong className="text-[#161413] font-semibold">Chất liệu &amp; Thêu tay:</strong>{' '}
                {activeProduct.fabric} · {activeProduct.craftDetail}
              </p>
              <p>
                <strong className="text-[#161413] font-semibold">Phom dáng:</strong> {activeProduct.fitNotes}
              </p>
              <p className="text-[#3F3A35] pt-0.5 tabular-nums">
                <strong className="text-[#8F2429] font-semibold">Quyền lợi:</strong> Miễn phí giao toàn quốc · Đổi size
                trong 15 ngày · Miễn phí chỉnh sửa số đo 1 lần
              </p>
            </div>
          </div>

          {/* Quantity + Conversion Purchase Actions (optimized per viewport) */}
          <div className="pt-4 border-t border-[#E5DFD5] flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="grid grid-cols-2 sm:flex items-stretch gap-2.5 shrink-0">
              <div className="inline-flex items-center justify-between border border-[#D5CCC0] bg-white rounded-md overflow-hidden min-h-[46px] sm:min-h-[44px] shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Giảm số lượng"
                  className="w-11 sm:w-10 h-11 flex items-center justify-center text-[#161413] hover:bg-[#F1EDE7] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 sm:w-9 text-center text-sm font-medium tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Tăng số lượng"
                  className="w-11 sm:w-10 h-11 flex items-center justify-center text-[#161413] hover:bg-[#F1EDE7] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddOnly}
                className="inline-flex items-center justify-center gap-1.5 min-h-[46px] sm:min-h-[44px] px-4 py-2.5 bg-white text-[#161413] border border-[#161413] rounded-md text-xs font-semibold hover:bg-[#F1EDE7] transition-colors cursor-pointer whitespace-nowrap"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Đã Thêm</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Thêm Vào Túi</span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyImmediately}
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] sm:min-h-[44px] px-5 py-2.5 bg-[#8F2429] text-white text-sm font-semibold hover:bg-[#731C20] rounded-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429] focus-visible:ring-offset-2"
            >
              <span>
                Đặt Hàng Ngay · <span className="tabular-nums">{formatVND(discountedUnitPrice * quantity)}</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
