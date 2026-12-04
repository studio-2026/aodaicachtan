import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  CustomMeasurements,
  formatVND,
  ProductColorway,
  ProductItem,
  ProductSize,
  SHIPPING_OPTIONS,
  SIZE_CHART,
} from '../data/collection';
import { SafeImage } from './SafeImage';

export interface CartEntry {
  key: string;
  product: ProductItem;
  colorway: ProductColorway;
  sizingMode: 'standard' | 'custom';
  size?: ProductSize;
  customMeasurements?: CustomMeasurements;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  startAtCheckout?: boolean;
  discountPercent?: number;
  items: CartEntry[];
  onClose: () => void;
  onExploreCollection?: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  startAtCheckout = false,
  discountPercent = 0,
  items,
  onClose,
  onExploreCollection,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutMode, setCheckoutMode] = useState(startAtCheckout);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [shippingSpeed, setShippingSpeed] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bank'>('cod');
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    phone?: string;
    address?: string;
  }>({});
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderCode: string;
    total: number;
    discountPercent: number;
    discountAmount: number;
    customerName: string;
    shippingLabel: string;
    paymentLabel: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setCheckoutMode(startAtCheckout && items.length > 0);
      setFormError('');
      setFieldErrors({});
    }
  }, [isOpen, startAtCheckout, items.length]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  const discountAmount = discountPercent > 0 ? Math.round((subtotal * discountPercent) / 100) : 0;
  const shippingFee = 0;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee);
  const selectedShippingOption =
    SHIPPING_OPTIONS.find((opt) => opt.id === shippingSpeed) ?? SHIPPING_OPTIONS[0];

  const handleCheckoutSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = customerName.trim();
    const cleanedPhone = customerPhone.replace(/\s+/g, '');
    const trimmedAddress = customerAddress.trim();
    const nextErrors: { name?: string; phone?: string; address?: string } = {};

    if (!trimmedName) {
      nextErrors.name = 'Vui lòng nhập họ và tên người nhận.';
    }
    if (!cleanedPhone) {
      nextErrors.phone = 'Vui lòng nhập số điện thoại liên hệ.';
    } else if (!/^0\d{9,10}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Số điện thoại cần có 10–11 chữ số và bắt đầu bằng số 0.';
    }
    if (!trimmedAddress) {
      nextErrors.address = 'Vui lòng nhập địa chỉ nhận hàng.';
    } else if (trimmedAddress.length < 10) {
      nextErrors.address = 'Vui lòng ghi rõ số nhà, tên đường, phường/xã và tỉnh/thành phố.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setFormError('Vui lòng kiểm tra và điền đầy đủ thông tin nhận hàng bên dưới.');
      const firstInvalidId = nextErrors.name
        ? 'checkout-name'
        : nextErrors.phone
          ? 'checkout-phone'
          : 'checkout-address';
      window.requestAnimationFrame(() => {
        const el = document.getElementById(firstInvalidId);
        el?.focus();
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      return;
    }

    setFieldErrors({});
    setFormError('');
    const orderCode = `DK-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedOrder({
      orderCode,
      total: grandTotal,
      discountPercent,
      discountAmount,
      customerName: trimmedName,
      shippingLabel: `${selectedShippingOption.label} (${selectedShippingOption.timeframe})`,
      paymentLabel:
        paymentMethod === 'cod'
          ? 'Thanh toán khi nhận hàng (COD) — Kiểm tra chất lụa và đường thêu trước khi thanh toán'
          : 'Chuyển khoản ngân hàng (Tặng kèm hộp quà lụa và túi vải bảo quản)',
    });
    onClearCart();
    setCheckoutMode(false);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng và đặt hàng Dáng Kiều"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-[#FAF8F5] h-full flex flex-col border-l border-[#E5DFD5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E5DFD5] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#8F2429]" aria-hidden="true" />
            <h2 className="font-serif text-xl font-semibold text-[#161413]">
              {checkoutMode
                ? 'Đặt Hàng Áo Dài'
                : `Túi Mua Sắm (${items.reduce((s, i) => s + i.quantity, 0)})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng giỏ hàng"
            className="w-10 h-10 inline-flex items-center justify-center text-[#161413] hover:bg-[#F1EDE7] rounded-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Unconditional Free Shipping, Wheel Discount & Alteration Assurance Notice */}
        {!confirmedOrder && (items.length > 0 || discountPercent > 0) && (
          <div className="px-6 py-2.5 bg-[#F1EDE7] border-b border-[#E5DFD5] text-xs text-[#3F3A35] leading-relaxed">
            <span>
              {discountPercent > 0 && (
                <>
                  <strong className="text-[#8F2429] font-semibold tabular-nums">
                    Ưu đãi Vòng Quay -{discountPercent}% đang tự động áp dụng
                  </strong>
                  <span aria-hidden="true"> · </span>
                </>
              )}
              <strong className="text-[#161413] font-semibold">Miễn phí giao toàn quốc mọi đơn áo dài</strong>
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">Đổi size 15 ngày</span>
            </span>
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedOrder ? (
            <div className="py-8 space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#8F2429] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#5C554E]">Đặt hàng thành công</p>
                  <h3 className="font-serif text-2xl font-semibold text-[#161413] mt-1">
                    Đơn Hàng #{confirmedOrder.orderCode} Đã Được Ghi Nhận
                  </h3>
                </div>
              </div>

              <div className="p-4 bg-white border border-[#E5DFD5] rounded-md space-y-2.5 text-sm text-[#3F3A35]">
                <div className="flex justify-between gap-4">
                  <span className="text-[#5C554E]">Khách hàng</span>
                  <span className="font-medium text-[#161413] text-right">{confirmedOrder.customerName}</span>
                </div>
                {confirmedOrder.discountAmount > 0 && (
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C554E]">Ưu đãi Vòng Quay (-{confirmedOrder.discountPercent}%)</span>
                    <span className="font-medium text-[#8F2429] tabular-nums">
                      -{formatVND(confirmedOrder.discountAmount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <span className="text-[#5C554E]">Tổng thanh toán</span>
                  <span className="font-semibold text-[#8F2429] tabular-nums">
                    {formatVND(confirmedOrder.total)}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#5C554E] shrink-0">Hình thức giao</span>
                  <span className="font-medium text-[#161413] text-right tabular-nums">
                    {confirmedOrder.shippingLabel}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#E5DFD5] text-xs text-[#5C554E]">
                  {confirmedOrder.paymentLabel}
                </div>
              </div>

              <p className="text-xs text-[#5C554E] leading-relaxed">
                Tư vấn viên Dáng Kiều sẽ liên hệ xác nhận số đo áo dài và lịch giao hàng trong vòng 30 phút làm việc.
              </p>

              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  onClose();
                  if (onExploreCollection) {
                    onExploreCollection();
                  } else {
                    window.requestAnimationFrame(() => {
                      document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    });
                  }
                }}
                className="w-full min-h-[44px] px-4 py-2.5 bg-[#C59B27] text-[#161413] text-xs font-semibold hover:bg-[#B2891E] rounded-md transition-colors cursor-pointer"
              >
                Tiếp Tục Xem Bộ Sưu Tập
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              {discountPercent > 0 && (
                <div className="w-full p-4 bg-white border border-[#8F2429]/30 rounded-md space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8F2429] tabular-nums">
                    Ưu Đãi Giảm {discountPercent}% Đã Sẵn Sàng
                  </p>
                  <p className="text-xs text-[#3F3A35] leading-relaxed">
                    Hệ thống sẽ tự động trừ thẳng <strong className="text-[#8F2429] tabular-nums">{discountPercent}%</strong> vào
                    giá trị đơn hàng ngay khi quý khách chọn áo dài vào túi.
                  </p>
                </div>
              )}
              <p className="font-serif text-2xl text-[#161413]">Túi mua sắm đang trống</p>
              <p className="text-sm text-[#5C554E] max-w-xs">
                Hãy chọn thiết kế áo dài lụa tơ tằm thêu tay yêu thích cùng bảng size chuẩn từ Dáng Kiều.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  if (onExploreCollection) {
                    onExploreCollection();
                  } else {
                    window.requestAnimationFrame(() => {
                      document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    });
                  }
                }}
                className="min-h-[44px] px-6 py-2.5 bg-[#8F2429] text-white text-xs font-semibold hover:bg-[#731C20] rounded-md transition-colors cursor-pointer"
              >
                {discountPercent > 0 ? `Chọn Áo Dài Giảm ${discountPercent}% Ngay` : 'Khám Phá Áo Dài'}
              </button>
            </div>
          ) : checkoutMode ? (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} noValidate className="space-y-4">
              {/* Compact Order Summary at top of Checkout for clarity & trust */}
              <div className="p-3 bg-white border border-[#E5DFD5] rounded-md space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#161413]">
                    Sản phẩm đặt mua (<span className="tabular-nums">{items.reduce((s, i) => s + i.quantity, 0)}</span>)
                  </span>
                  <button
                    type="button"
                    onClick={() => setCheckoutMode(false)}
                    className="min-h-[36px] px-2 -mr-2 text-[#8F2429] underline hover:text-[#161413] cursor-pointer"
                  >
                    Chỉnh sửa giỏ
                  </button>
                </div>
                <ul className="divide-y divide-[#F1EDE7] text-xs text-[#3F3A35]">
                  {items.map((entry) => (
                    <li key={entry.key} className="py-1.5 flex justify-between gap-2">
                      <span className="truncate">
                        {entry.quantity}× {entry.product.name} ({entry.colorway.name} ·{' '}
                        {entry.sizingMode === 'custom' ? 'May đo riêng' : `Size ${entry.size}`})
                      </span>
                      <span className="font-medium tabular-nums shrink-0">
                        {formatVND(entry.product.price * entry.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {formError && (
                <div className="p-3 bg-[#8F2429]/10 border border-[#8F2429]/30 rounded-md text-xs text-[#8F2429]" role="alert">
                  {formError}
                </div>
              )}

              <div>
                <label htmlFor="checkout-name" className="block text-xs font-medium text-[#161413] mb-1.5">
                  Họ và tên người nhận <span className="text-[#8F2429]">*</span>
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-required="true"
                  aria-invalid={Boolean(fieldErrors.name)}
                  placeholder="Ví dụ: Nguyễn Minh Khuê"
                  className={`w-full min-h-[44px] px-3.5 py-2 bg-white border rounded-md text-sm text-[#161413] focus:outline-none focus:border-[#8F2429] ${
                    fieldErrors.name ? 'border-[#8F2429]' : 'border-[#D5CCC0]'
                  }`}
                />
                {fieldErrors.name && (
                  <p className="mt-1 text-xs text-[#8F2429]" role="alert">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-xs font-medium text-[#161413] mb-1.5">
                  Số điện thoại liên hệ <span className="text-[#8F2429]">*</span>
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  inputMode="tel"
                  value={customerPhone}
                  onChange={(e) => {
                    setCustomerPhone(e.target.value);
                    if (fieldErrors.phone) setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  aria-required="true"
                  aria-invalid={Boolean(fieldErrors.phone)}
                  placeholder="0912345678"
                  className={`w-full min-h-[44px] px-3.5 py-2 bg-white border rounded-md text-sm text-[#161413] tabular-nums focus:outline-none focus:border-[#8F2429] ${
                    fieldErrors.phone ? 'border-[#8F2429]' : 'border-[#D5CCC0]'
                  }`}
                />
                {fieldErrors.phone && (
                  <p className="mt-1 text-xs text-[#8F2429]" role="alert">
                    {fieldErrors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-xs font-medium text-[#161413] mb-1.5">
                  Địa chỉ nhận hàng <span className="text-[#8F2429]">*</span>
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  value={customerAddress}
                  onChange={(e) => {
                    setCustomerAddress(e.target.value);
                    if (fieldErrors.address) setFieldErrors((prev) => ({ ...prev, address: undefined }));
                  }}
                  aria-required="true"
                  aria-invalid={Boolean(fieldErrors.address)}
                  placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành phố"
                  className={`w-full px-3.5 py-2 bg-white border rounded-md text-sm text-[#161413] focus:outline-none focus:border-[#8F2429] ${
                    fieldErrors.address ? 'border-[#8F2429]' : 'border-[#D5CCC0]'
                  }`}
                />
                {fieldErrors.address && (
                  <p className="mt-1 text-xs text-[#8F2429]" role="alert">
                    {fieldErrors.address}
                  </p>
                )}
              </div>

              <div className="space-y-2 pt-1">
                <span className="block text-xs font-medium text-[#161413]">Hình thức giao hàng</span>
                {SHIPPING_OPTIONS.map((opt) => (
                  <label
                    key={opt.id}
                    className="flex items-start gap-2.5 p-3 bg-white border border-[#E5DFD5] rounded-md cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="shippingSpeed"
                      checked={shippingSpeed === opt.id}
                      onChange={() => setShippingSpeed(opt.id)}
                      className="mt-0.5 accent-[#8F2429]"
                    />
                    <span className="text-xs text-[#161413] leading-relaxed">
                      <strong>{opt.label}</strong>{' '}
                      <span className="text-[#8F2429] font-medium tabular-nums">({opt.timeframe})</span> —{' '}
                      {opt.description}
                    </span>
                  </label>
                ))}
              </div>

              <div className="space-y-2 pt-1">
                <span className="block text-xs font-medium text-[#161413]">Phương thức thanh toán</span>
                <label className="flex items-start gap-2.5 p-3 bg-white border border-[#E5DFD5] rounded-md cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="mt-0.5 accent-[#8F2429]"
                  />
                  <span className="text-xs text-[#161413] leading-relaxed">
                    <strong>Thanh toán khi nhận hàng (COD)</strong> — Kiểm tra chất lụa và đường thêu trước khi thanh
                    toán.
                  </span>
                </label>
                <label className="flex items-start gap-2.5 p-3 bg-white border border-[#E5DFD5] rounded-md cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'bank'}
                    onChange={() => setPaymentMethod('bank')}
                    className="mt-0.5 accent-[#8F2429]"
                  />
                  <span className="text-xs text-[#161413] leading-relaxed">
                    <strong>Chuyển khoản ngân hàng</strong> — Tặng kèm hộp quà sơn mài và túi vải bảo quản áo dài.
                  </span>
                </label>
              </div>
            </form>
          ) : (
            <ul className="divide-y divide-[#E5DFD5]">
              {items.map((entry) => {
                const matchedSizeRow =
                  entry.sizingMode === 'standard' && entry.size
                    ? SIZE_CHART.find((r) => r.size === entry.size)
                    : null;

                return (
                  <li key={entry.key} className="py-4 first:pt-0 flex gap-4">
                    <div className="w-20 aspect-[3/4] bg-[#F1EDE7] rounded-md shrink-0 overflow-hidden">
                      <SafeImage
                        src={entry.colorway.image}
                        alt={`${entry.product.name} — ${entry.colorway.name}`}
                        fallbackTitle={entry.product.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-base font-semibold text-[#161413] leading-snug">
                            {entry.product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(entry.key)}
                            aria-label={`Xóa ${entry.product.name}`}
                            className="w-9 h-9 -mr-1.5 -mt-1 inline-flex items-center justify-center text-[#5C554E] hover:text-[#8F2429] hover:bg-[#F1EDE7] rounded-md transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#5C554E] mt-1 leading-relaxed">
                          {entry.colorway.name} ·{' '}
                          {entry.sizingMode === 'custom' && entry.customMeasurements ? (
                            <span className="text-[#8F2429] font-medium tabular-nums">
                              May đo riêng (Cao {entry.customMeasurements.height}cm ·{' '}
                              {entry.customMeasurements.bust}-{entry.customMeasurements.waist}-
                              {entry.customMeasurements.hip} · Dài {entry.customMeasurements.length}cm)
                            </span>
                          ) : matchedSizeRow ? (
                            <span className="tabular-nums">
                              Size {matchedSizeRow.size} ({matchedSizeRow.weight} · Ngực {matchedSizeRow.bust})
                            </span>
                          ) : (
                            <span>Size {entry.size}</span>
                          )}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-3">
                        <div className="inline-flex items-center border border-[#D5CCC0] bg-white rounded-md overflow-hidden">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(entry.key, -1)}
                            aria-label="Giảm số lượng"
                            className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center text-[#161413] hover:bg-[#F1EDE7] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium tabular-nums">{entry.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(entry.key, 1)}
                            aria-label="Tăng số lượng"
                            className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center text-[#161413] hover:bg-[#F1EDE7] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          {discountPercent > 0 ? (
                            <div className="flex flex-col items-end">
                              <span className="text-sm font-semibold text-[#8F2429] tabular-nums">
                                {formatVND(
                                  Math.round(entry.product.price * entry.quantity * (1 - discountPercent / 100))
                                )}
                              </span>
                              <span className="text-[11px] text-[#5C554E] line-through tabular-nums">
                                {formatVND(entry.product.price * entry.quantity)}
                              </span>
                            </div>
                          ) : (
                            <span className="text-sm font-semibold text-[#161413] tabular-nums">
                              {formatVND(entry.product.price * entry.quantity)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {!confirmedOrder && items.length > 0 && (
          <div className="px-6 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] bg-white border-t border-[#E5DFD5] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5C554E]">
                <span>Tạm tính</span>
                <span className="tabular-nums">{formatVND(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#8F2429] font-medium">
                  <span>Ưu đãi Vòng Quay (-{discountPercent}%)</span>
                  <span className="tabular-nums">-{formatVND(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5C554E]">
                <span>Phí vận chuyển</span>
                <span className="font-medium text-[#161413] tabular-nums">Miễn phí toàn quốc (0 ₫)</span>
              </div>
              <div className="flex justify-between font-semibold text-[#161413] text-base pt-2 border-t border-[#E5DFD5]">
                <span>Tổng cộng</span>
                <span className="tabular-nums text-[#8F2429]">{formatVND(grandTotal)}</span>
              </div>
            </div>

            {checkoutMode ? (
              <button
                type="submit"
                form="checkout-form"
                className="w-full min-h-[48px] sm:min-h-[44px] px-6 py-3 bg-[#8F2429] text-white text-sm font-semibold hover:bg-[#731C20] rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429] focus-visible:ring-offset-2"
              >
                Xác Nhận Đặt Hàng Ngay
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setCheckoutMode(true)}
                className="w-full min-h-[48px] sm:min-h-[44px] px-6 py-3 bg-[#8F2429] text-white text-sm font-semibold hover:bg-[#731C20] rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429] focus-visible:ring-offset-2"
              >
                Tiến Hành Đặt Hàng
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
