import { ArrowRight, Check, Ruler, ShoppingBag } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { SelectedSizingOption } from '../components/ProductModal';
import { SafeImage } from '../components/SafeImage';
import {
  COLLECTION_PRODUCTS,
  CustomMeasurements,
  formatVND,
  MEASUREMENT_GUIDE,
  PageId,
  ProductColorway,
  ProductItem,
  ProductSize,
  SIZE_CHART,
} from '../data/collection';

interface CustomTailoringPageProps {
  discountPercent: number;
  onNavigate: (page: PageId) => void;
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

function recommendSize(heightCm: number, weightKg: number): {
  recommended: ProductSize | 'CUSTOM';
  message: string;
} {
  if (!heightCm || !weightKg || heightCm < 135 || heightCm > 195 || weightKg < 35 || weightKg > 95) {
    return {
      recommended: 'CUSTOM',
      message: 'Vui lòng nhập chiều cao (135–195 cm) và cân nặng (35–95 kg) để ước lượng size.',
    };
  }
  if (weightKg <= 48 && heightCm <= 159) {
    return {
      recommended: 'S',
      message: 'Size S (150–158 cm · 42–48 kg) phù hợp nhất với vóc dáng hiện tại của quý khách.',
    };
  }
  if (weightKg <= 54 && heightCm <= 165) {
    return {
      recommended: 'M',
      message: 'Size M (156–164 cm · 49–54 kg) phù hợp nhất; có thể chọn may đo riêng nếu muốn chỉnh chiều dài tà.',
    };
  }
  if (weightKg <= 61 && heightCm <= 169) {
    return {
      recommended: 'L',
      message: 'Size L (160–168 cm · 55–61 kg) cân đối nhất cho số đo của quý khách.',
    };
  }
  if (weightKg <= 68 && heightCm <= 173) {
    return {
      recommended: 'XL',
      message: 'Size XL (162–172 cm · 62–68 kg) là lựa chọn vừa vặn trong bảng size chuẩn.',
    };
  }
  return {
    recommended: 'CUSTOM',
    message:
      'Số đo vượt khung size chuẩn S–XL — khuyến nghị đặt May Đo Theo Số Đo Riêng bên dưới để tà áo ôm vừa vặn hoàn hảo.',
  };
}

export function CustomTailoringPage({
  discountPercent,
  onNavigate,
  onAddToCart,
  onOrderNow,
}: CustomTailoringPageProps) {
  const [estHeight, setEstHeight] = useState('160');
  const [estWeight, setEstWeight] = useState('51');
  const [highlightedSize, setHighlightedSize] = useState<ProductSize>('M');

  const sizeRecommendation = useMemo(
    () => recommendSize(Number(estHeight), Number(estWeight)),
    [estHeight, estWeight]
  );

  const [selectedProductId, setSelectedProductId] = useState(COLLECTION_PRODUCTS[0].id);
  const selectedProduct = useMemo(
    () => COLLECTION_PRODUCTS.find((p) => p.id === selectedProductId) ?? COLLECTION_PRODUCTS[0],
    [selectedProductId]
  );
  const [selectedColorId, setSelectedColorId] = useState(COLLECTION_PRODUCTS[0].colorways[0].id);
  const activeColorway = useMemo(
    () => selectedProduct.colorways.find((c) => c.id === selectedColorId) ?? selectedProduct.colorways[0],
    [selectedProduct, selectedColorId]
  );

  const [measurements, setMeasurements] = useState<CustomMeasurements>(INITIAL_MEASUREMENTS);
  const [tailorNote, setTailorNote] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof CustomMeasurements, string>>>({});
  const [formError, setFormError] = useState('');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const discountedUnitPrice =
    discountPercent > 0
      ? Math.round(selectedProduct.price * (1 - discountPercent / 100))
      : selectedProduct.price;

  const handleProductChange = (newId: string) => {
    const found = COLLECTION_PRODUCTS.find((p) => p.id === newId);
    if (found) {
      setSelectedProductId(found.id);
      setSelectedColorId(found.colorways[0].id);
    }
  };

  const validateAllMeasurements = (): boolean => {
    const h = Number(measurements.height);
    const b = Number(measurements.bust);
    const w = Number(measurements.waist);
    const hip = Number(measurements.hip);
    const len = Number(measurements.length);
    const nextErrors: Partial<Record<keyof CustomMeasurements, string>> = {};

    if (!measurements.height.trim() || Number.isNaN(h) || h < 135 || h > 190) {
      nextErrors.height = 'Chiều cao hợp lệ từ 135 đến 190 cm.';
    }
    if (!measurements.bust.trim() || Number.isNaN(b) || b < 68 || b > 125) {
      nextErrors.bust = 'Vòng ngực hợp lệ từ 68 đến 125 cm.';
    }
    if (!measurements.waist.trim() || Number.isNaN(w) || w < 52 || w > 110) {
      nextErrors.waist = 'Vòng eo hợp lệ từ 52 đến 110 cm.';
    }
    if (!measurements.hip.trim() || Number.isNaN(hip) || hip < 75 || hip > 130) {
      nextErrors.hip = 'Vòng mông hợp lệ từ 75 đến 130 cm.';
    }
    if (!measurements.length.trim() || Number.isNaN(len) || len < 90 || len > 155) {
      nextErrors.length = 'Chiều dài áo hợp lệ từ 90 đến 155 cm.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setFormError('Vui lòng kiểm tra và nhập đủ 5 thông số đo hợp lệ theo đơn vị cm.');
      return false;
    }

    setFieldErrors({});
    setFormError('');
    return true;
  };

  const handleAddBespokeToBag = () => {
    if (!validateAllMeasurements()) return;
    onAddToCart(
      selectedProduct,
      activeColorway,
      { mode: 'custom', customMeasurements: { ...measurements } },
      quantity
    );
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleOrderBespokeNow = (event: FormEvent) => {
    event.preventDefault();
    if (!validateAllMeasurements()) return;
    onOrderNow(
      selectedProduct,
      activeColorway,
      { mode: 'custom', customMeasurements: { ...measurements } },
      quantity
    );
  };

  return (
    <div>
      {/* Page Intro */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-12 lg:pt-14 lg:pb-14 border-b border-[#E5DFD5]">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
            Trang Chủ · May Đo Theo Yêu Cầu
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#161413] leading-[1.15] text-balance">
            Đặt May Áo Dài Theo Số Đo Riêng &amp; Tra Cứu Size Chuẩn
          </h1>
          <p className="text-base text-[#3F3A35] leading-[1.75]">
            Mỗi tà áo dài may đo riêng được cắt rập raglan thủ công theo 5 thông số cơ thể của riêng quý khách, chừa sẵn
            2–3cm đường sườn dự phòng và hoàn thiện trong 5–7 ngày làm việc.
          </p>
          {discountPercent > 0 && (
            <p className="text-xs font-semibold text-[#8F2429] tabular-nums">
              Ưu đãi Vòng Quay giảm {discountPercent}% áp dụng cho cả đơn May Đo Riêng · Miễn phí vận chuyển toàn quốc
            </p>
          )}
        </div>
      </section>

      {/* Interactive Bespoke Tailoring Studio */}
      <section className="bg-white border-b border-[#E5DFD5] py-12 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Preview Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="aspect-[3/4] bg-[#F1EDE7] overflow-hidden border border-[#E5DFD5] rounded-md">
                <SafeImage
                  src={activeColorway.image}
                  alt={`${selectedProduct.name} — ${activeColorway.name}`}
                  fallbackTitle={selectedProduct.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="p-5 bg-[#FAF8F5] border border-[#E5DFD5] rounded-md space-y-2">
                <p className="text-xs font-medium text-[#5C554E]">
                  {selectedProduct.category} · Mã {selectedProduct.sku}
                </p>
                <h2 className="font-serif text-xl font-semibold text-[#161413]">{selectedProduct.name}</h2>
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="text-lg font-semibold text-[#8F2429] tabular-nums">
                    {formatVND(discountedUnitPrice)}
                  </span>
                  {discountPercent > 0 && (
                    <span className="text-xs text-[#5C554E] line-through tabular-nums">
                      {formatVND(selectedProduct.price)}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#5C554E] leading-relaxed pt-1">
                  {selectedProduct.fabric} · {selectedProduct.craftDetail}
                </p>
              </div>
            </div>

            {/* Right Measurement Form */}
            <form
              onSubmit={handleOrderBespokeNow}
              noValidate
              className="lg:col-span-7 bg-[#FAF8F5] border border-[#E5DFD5] rounded-md p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-1 pb-4 border-b border-[#E5DFD5]">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8F2429]">
                  Xưởng May Đo Dáng Kiều
                </p>
                <h2 className="font-serif text-2xl font-semibold text-[#161413]">
                  Nhập Thông Tin Mẫu Áo &amp; Số Đo Cá Nhân
                </h2>
              </div>

              {formError && (
                <div className="p-3 bg-[#8F2429]/10 border border-[#8F2429]/30 rounded-md text-xs text-[#8F2429]" role="alert">
                  {formError}
                </div>
              )}

              {/* Step 1: Select Design & Silk Color */}
              <div className="space-y-4">
                <div>
                  <label htmlFor="tailor-product" className="block text-xs font-semibold text-[#161413] mb-1.5">
                    1. Chọn mẫu áo dài muốn may đo
                  </label>
                  <select
                    id="tailor-product"
                    value={selectedProduct.id}
                    onChange={(e) => handleProductChange(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-[#D5CCC0] rounded-md text-sm font-medium text-[#161413] focus:outline-none focus:border-[#8F2429] cursor-pointer"
                  >
                    {COLLECTION_PRODUCTS.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} — {formatVND(item.price)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#161413] mb-2">
                    2. Chọn sắc lụa: <span className="font-normal text-[#5C554E]">{activeColorway.name}</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.colorways.map((colorway) => {
                      const active = colorway.id === activeColorway.id;
                      return (
                        <button
                          key={colorway.id}
                          type="button"
                          onClick={() => setSelectedColorId(colorway.id)}
                          aria-pressed={active}
                          className={`inline-flex items-center gap-2 min-h-[44px] sm:min-h-[40px] px-3.5 py-1.5 text-xs border rounded-md transition-colors cursor-pointer ${
                            active
                              ? 'border-[#161413] bg-white text-[#161413] font-semibold'
                              : 'border-[#E5DFD5] bg-white/60 text-[#5C554E] hover:border-[#161413]'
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
              </div>

              {/* Step 2: 5 Body Measurements */}
              <div className="space-y-3 pt-4 border-t border-[#E5DFD5]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#161413]">3. Nhập 5 thông số đo cơ thể (đơn vị: cm)</span>
                  <span className="text-[11px] text-[#5C554E]">Không phụ thu phí may đo</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label htmlFor="tailor-height" className="block text-xs font-medium text-[#3F3A35] mb-1">
                      Chiều cao (cm) <span className="text-[#8F2429]">*</span>
                    </label>
                    <input
                      id="tailor-height"
                      type="number"
                      min={135}
                      max={190}
                      value={measurements.height}
                      onChange={(e) => {
                        setMeasurements({ ...measurements, height: e.target.value });
                        if (fieldErrors.height) setFieldErrors((prev) => ({ ...prev, height: undefined }));
                      }}
                      aria-invalid={Boolean(fieldErrors.height)}
                      className={`w-full min-h-[44px] px-3 py-2 bg-white border rounded-md text-sm tabular-nums focus:outline-none focus:border-[#8F2429] ${
                        fieldErrors.height ? 'border-[#8F2429]' : 'border-[#D5CCC0]'
                      }`}
                    />
                    {fieldErrors.height && (
                      <p className="mt-1 text-[11px] text-[#8F2429]" role="alert">
                        {fieldErrors.height}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="tailor-bust" className="block text-xs font-medium text-[#3F3A35] mb-1">
                      Vòng ngực (cm) <span className="text-[#8F2429]">*</span>
                    </label>
                    <input
                      id="tailor-bust"
                      type="number"
                      min={68}
                      max={125}
                      value={measurements.bust}
                      onChange={(e) => {
                        setMeasurements({ ...measurements, bust: e.target.value });
                        if (fieldErrors.bust) setFieldErrors((prev) => ({ ...prev, bust: undefined }));
                      }}
                      aria-invalid={Boolean(fieldErrors.bust)}
                      className={`w-full min-h-[44px] px-3 py-2 bg-white border rounded-md text-sm tabular-nums focus:outline-none focus:border-[#8F2429] ${
                        fieldErrors.bust ? 'border-[#8F2429]' : 'border-[#D5CCC0]'
                      }`}
                    />
                    {fieldErrors.bust && (
                      <p className="mt-1 text-[11px] text-[#8F2429]" role="alert">
                        {fieldErrors.bust}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="tailor-waist" className="block text-xs font-medium text-[#3F3A35] mb-1">
                      Vòng eo (cm) <span className="text-[#8F2429]">*</span>
                    </label>
                    <input
                      id="tailor-waist"
                      type="number"
                      min={52}
                      max={110}
                      value={measurements.waist}
                      onChange={(e) => {
                        setMeasurements({ ...measurements, waist: e.target.value });
                        if (fieldErrors.waist) setFieldErrors((prev) => ({ ...prev, waist: undefined }));
                      }}
                      aria-invalid={Boolean(fieldErrors.waist)}
                      className={`w-full min-h-[44px] px-3 py-2 bg-white border rounded-md text-sm tabular-nums focus:outline-none focus:border-[#8F2429] ${
                        fieldErrors.waist ? 'border-[#8F2429]' : 'border-[#D5CCC0]'
                      }`}
                    />
                    {fieldErrors.waist && (
                      <p className="mt-1 text-[11px] text-[#8F2429]" role="alert">
                        {fieldErrors.waist}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="tailor-hip" className="block text-xs font-medium text-[#3F3A35] mb-1">
                      Vòng mông (cm) <span className="text-[#8F2429]">*</span>
                    </label>
                    <input
                      id="tailor-hip"
                      type="number"
                      min={75}
                      max={130}
                      value={measurements.hip}
                      onChange={(e) => {
                        setMeasurements({ ...measurements, hip: e.target.value });
                        if (fieldErrors.hip) setFieldErrors((prev) => ({ ...prev, hip: undefined }));
                      }}
                      aria-invalid={Boolean(fieldErrors.hip)}
                      className={`w-full min-h-[44px] px-3 py-2 bg-white border rounded-md text-sm tabular-nums focus:outline-none focus:border-[#8F2429] ${
                        fieldErrors.hip ? 'border-[#8F2429]' : 'border-[#D5CCC0]'
                      }`}
                    />
                    {fieldErrors.hip && (
                      <p className="mt-1 text-[11px] text-[#8F2429]" role="alert">
                        {fieldErrors.hip}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="tailor-length" className="block text-xs font-medium text-[#3F3A35] mb-1">
                      Chiều dài áo dài (cm) <span className="text-[#8F2429]">*</span>
                    </label>
                    <input
                      id="tailor-length"
                      type="number"
                      min={90}
                      max={155}
                      value={measurements.length}
                      onChange={(e) => {
                        setMeasurements({ ...measurements, length: e.target.value });
                        if (fieldErrors.length) setFieldErrors((prev) => ({ ...prev, length: undefined }));
                      }}
                      aria-invalid={Boolean(fieldErrors.length)}
                      className={`w-full min-h-[44px] px-3 py-2 bg-white border rounded-md text-sm tabular-nums focus:outline-none focus:border-[#8F2429] ${
                        fieldErrors.length ? 'border-[#8F2429]' : 'border-[#D5CCC0]'
                      }`}
                    />
                    {fieldErrors.length && (
                      <p className="mt-1 text-[11px] text-[#8F2429]" role="alert">
                        {fieldErrors.length}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="tailor-qty" className="block text-xs font-medium text-[#3F3A35] mb-1">
                      Số lượng đặt may
                    </label>
                    <select
                      id="tailor-qty"
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="w-full min-h-[44px] px-3 py-2 bg-white border border-[#D5CCC0] rounded-md text-sm tabular-nums focus:outline-none focus:border-[#8F2429] cursor-pointer"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n} bộ áo dài
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="tailor-note" className="block text-xs font-medium text-[#3F3A35] mb-1">
                    Ghi chú phom dáng hoặc ngày cần nhận áo (không bắt buộc)
                  </label>
                  <input
                    id="tailor-note"
                    type="text"
                    value={tailorNote}
                    onChange={(e) => setTailorNote(e.target.value)}
                    placeholder="Ví dụ: Cổ trụ 2cm nhẹ, tà dài che gót khi mang guốc 5cm..."
                    className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-[#D5CCC0] rounded-md text-sm text-[#161413] focus:outline-none focus:border-[#8F2429]"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-[#E5DFD5] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={handleAddBespokeToBag}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 bg-[#C59B27] text-[#161413] hover:bg-[#B2891E] rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4 text-[#8F2429]" aria-hidden="true" />
                      <span>Đã Thêm Đơn May Đo Vào Túi</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      <span>Thêm Vào Túi</span>
                    </>
                  )}
                </button>

                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] sm:min-h-[46px] px-6 py-3 bg-[#8F2429] text-white text-sm font-semibold hover:bg-[#731C20] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>
                    Đặt May Ngay · <span className="tabular-nums">{formatVND(discountedUnitPrice * quantity)}</span>
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Interactive Size Estimator + Complete 7-Column Size Chart */}
      <section className="bg-[#FAF8F5] border-b border-[#E5DFD5] py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Smart Estimator */}
            <div className="lg:col-span-5 bg-white border border-[#E5DFD5] rounded-md p-6 sm:p-7 space-y-5">
              <div className="flex items-start gap-3">
                <Ruler className="w-5 h-5 text-[#8F2429] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8F2429]">
                    Ước Lượng Nhanh
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-[#161413] mt-0.5">
                    Gợi Ý Size Chuẩn Theo Vóc Dáng
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="est-height" className="block text-xs font-medium text-[#3F3A35] mb-1">
                    Chiều cao (cm)
                  </label>
                  <input
                    id="est-height"
                    type="number"
                    min={135}
                    max={195}
                    value={estHeight}
                    onChange={(e) => setEstHeight(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 bg-[#FAF8F5] border border-[#D5CCC0] rounded-md text-sm tabular-nums focus:outline-none focus:border-[#8F2429]"
                  />
                </div>
                <div>
                  <label htmlFor="est-weight" className="block text-xs font-medium text-[#3F3A35] mb-1">
                    Cân nặng (kg)
                  </label>
                  <input
                    id="est-weight"
                    type="number"
                    min={35}
                    max={95}
                    value={estWeight}
                    onChange={(e) => setEstWeight(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 bg-[#FAF8F5] border border-[#D5CCC0] rounded-md text-sm tabular-nums focus:outline-none focus:border-[#8F2429]"
                  />
                </div>
              </div>

              <div className="p-4 bg-[#F1EDE7]/80 border border-[#E5DFD5] rounded-md space-y-1.5">
                <p className="text-xs font-semibold text-[#8F2429]">
                  {sizeRecommendation.recommended === 'CUSTOM'
                    ? 'Đề xuất: May Đo Theo Số Đo Riêng'
                    : `Đề xuất: Size ${sizeRecommendation.recommended}`}
                </p>
                <p className="text-xs text-[#3F3A35] leading-relaxed">{sizeRecommendation.message}</p>
              </div>
            </div>

            {/* Complete Size Chart Table */}
            <div className="lg:col-span-7 bg-white border border-[#E5DFD5] rounded-md overflow-hidden">
              <div className="px-5 py-4 bg-[#F1EDE7]/70 border-b border-[#E5DFD5] flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-xl font-semibold text-[#161413]">
                  Bảng Thông Số Size Chuẩn Áo Dài Dáng Kiều
                </h2>
                <span className="text-xs text-[#5C554E]">Đơn vị: cm · Cân nặng: kg</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm text-left">
                  <thead>
                    <tr className="border-b border-[#E5DFD5] text-[#5C554E] bg-[#FAF8F5]">
                      <th className="py-3 pl-5 pr-3 font-semibold">Size</th>
                      <th className="py-3 px-3 font-semibold">Chiều cao</th>
                      <th className="py-3 px-3 font-semibold">Cân nặng</th>
                      <th className="py-3 px-3 font-semibold">Ngực</th>
                      <th className="py-3 px-3 font-semibold">Eo</th>
                      <th className="py-3 px-3 font-semibold">Mông</th>
                      <th className="py-3 pl-3 pr-5 font-semibold">Dài áo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1EDE7] tabular-nums">
                    {SIZE_CHART.map((row) => {
                      const isActive =
                        sizeRecommendation.recommended === row.size ||
                        (sizeRecommendation.recommended === 'CUSTOM' && highlightedSize === row.size);
                      return (
                        <tr
                          key={row.size}
                          onClick={() => setHighlightedSize(row.size)}
                          className={`cursor-pointer transition-colors ${
                            isActive ? 'bg-[#8F2429]/8 text-[#161413] font-semibold' : 'hover:bg-[#FAF8F5] text-[#3F3A35]'
                          }`}
                        >
                          <td className="py-3.5 pl-5 pr-3">
                            <span
                              className={`inline-block w-7 text-center py-0.5 rounded-md ${
                                isActive ? 'bg-[#8F2429] text-white' : 'text-[#161413] font-semibold'
                              }`}
                            >
                              {row.size}
                            </span>
                          </td>
                          <td className="py-3.5 px-3 whitespace-nowrap">{row.height}</td>
                          <td className="py-3.5 px-3 whitespace-nowrap">{row.weight}</td>
                          <td className="py-3.5 px-3 whitespace-nowrap">{row.bust}</td>
                          <td className="py-3.5 px-3 whitespace-nowrap">{row.waist}</td>
                          <td className="py-3.5 px-3 whitespace-nowrap">{row.hip}</td>
                          <td className="py-3.5 pl-3 pr-5 whitespace-nowrap">{row.length}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Self-Measuring Guide */}
      <section className="bg-[#F1EDE7]/65 py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
                Hướng Dẫn Tự Đo Tại Nhà
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#161413]">
                Cách Lấy 4 Điểm Số Đo Chuẩn Xác Với Thước Dây Mềm
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('showroom')}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#C59B27] text-[#161413] hover:bg-[#B2891E] rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer self-start sm:self-auto"
            >
              <span>Đặt Lịch Thợ May Đo Tại Showroom</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MEASUREMENT_GUIDE.map((item, idx) => (
              <div key={item.label} className="p-6 bg-white border border-[#E5DFD5] rounded-md space-y-2">
                <span className="font-serif text-lg font-semibold text-[#8F2429] tabular-nums block">
                  0{idx + 1}.
                </span>
                <h3 className="text-base font-semibold text-[#161413]">{item.label}</h3>
                <p className="text-sm text-[#5C554E] leading-relaxed">{item.instruction}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
