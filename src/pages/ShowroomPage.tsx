import { CheckCircle2, Clock, MapPin, Phone } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { COLLECTION_PRODUCTS, SHOWROOMS } from '../data/collection';

const APPOINTMENT_SERVICES = [
  'Thử mẫu áo dài có sẵn (Size S – XL)',
  'Lấy số đo riêng & đặt may theo yêu cầu',
  'Chỉnh sửa phom áo hoặc đổi size trực tiếp',
];

export function ShowroomPage() {
  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingShowroom, setBookingShowroom] = useState(SHOWROOMS[0].id);
  const [bookingService, setBookingService] = useState(APPOINTMENT_SERVICES[0]);
  const [bookingProduct, setBookingProduct] = useState('Chưa chọn mẫu cụ thể — cần tư vấn trực tiếp');
  const [bookingDate, setBookingDate] = useState('2026-11-22');
  const [bookingSlot, setBookingSlot] = useState('14:00 – 16:00');
  const [bookingError, setBookingError] = useState('');
  const [bookingFieldErrors, setBookingFieldErrors] = useState<{
    name?: string;
    phone?: string;
    date?: string;
  }>({});
  const [bookingConfirmed, setBookingConfirmed] = useState<{
    code: string;
    name: string;
    showroomName: string;
    service: string;
    productNote: string;
    date: string;
    slot: string;
  } | null>(null);

  const handleSelectShowroom = (roomId: string) => {
    setBookingShowroom(roomId);
    setBookingConfirmed(null);
    window.requestAnimationFrame(() => {
      document.getElementById('showroom-booking-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const handleBookingSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = bookingName.trim();
    const cleanedPhone = bookingPhone.replace(/\s+/g, '');
    const nextErrors: { name?: string; phone?: string; date?: string } = {};

    if (!trimmedName) {
      nextErrors.name = 'Vui lòng nhập họ và tên quý khách.';
    }
    if (!cleanedPhone) {
      nextErrors.phone = 'Vui lòng nhập số điện thoại liên hệ.';
    } else if (!/^0\d{9,10}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Số điện thoại cần có 10–11 chữ số, bắt đầu bằng số 0.';
    }
    if (!bookingDate) {
      nextErrors.date = 'Vui lòng chọn ngày dự kiến ghé showroom.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setBookingFieldErrors(nextErrors);
      setBookingError('Vui lòng kiểm tra và điền đầy đủ thông tin đặt lịch bên dưới.');
      const firstId = nextErrors.name
        ? 'showroom-booking-name'
        : nextErrors.phone
          ? 'showroom-booking-phone'
          : 'showroom-booking-date';
      window.requestAnimationFrame(() => {
        document.getElementById(firstId)?.focus();
      });
      return;
    }

    const showroomObj = SHOWROOMS.find((s) => s.id === bookingShowroom) ?? SHOWROOMS[0];
    setBookingFieldErrors({});
    setBookingError('');
    setBookingConfirmed({
      code: `DK-LH${Math.floor(1000 + Math.random() * 9000)}`,
      name: trimmedName,
      showroomName: showroomObj.name,
      service: bookingService,
      productNote: bookingProduct,
      date: bookingDate,
      slot: bookingSlot,
    });
  };

  return (
    <div>
      {/* Page Intro */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-12 lg:pt-14 lg:pb-14 border-b border-[#E5DFD5]">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
            Trang Chủ · Hệ Thống Showroom
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#161413] leading-[1.15] text-balance">
            Showroom Dáng Kiều — Không Gian Thử Áo Dài &amp; Lấy Số Đo Riêng Tư
          </h1>
          <p className="text-base text-[#3F3A35] leading-[1.75]">
            Hệ thống showroom Dáng Kiều tại Hà Nội, TP. Hồ Chí Minh và Đà Nẵng luôn có sẵn thợ may trực tiếp tư vấn
            màu lụa hợp sắc da, thử phom và chỉnh sửa số đo lấy ngay.
          </p>
        </div>
      </section>

      {/* Three Flagship Showrooms Grid */}
      <section className="bg-[#F1EDE7]/65 border-b border-[#E5DFD5] py-12 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SHOWROOMS.map((room) => {
            const isSelected = room.id === bookingShowroom;
            return (
              <article
                key={room.id}
                className={`p-6 sm:p-7 bg-white border rounded-md flex flex-col justify-between gap-6 transition-colors ${
                  isSelected ? 'border-[#8F2429]' : 'border-[#E5DFD5]'
                }`}
              >
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8F2429]">{room.city}</p>
                    <h2 className="font-serif text-2xl font-semibold text-[#161413] leading-snug">{room.name}</h2>
                  </div>

                  <div className="space-y-2 text-xs text-[#3F3A35] pt-2 border-t border-[#F1EDE7]">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#8F2429] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{room.address}</span>
                    </p>
                    <p className="flex items-center gap-2 tabular-nums">
                      <Clock className="w-4 h-4 text-[#8F2429] shrink-0" aria-hidden="true" />
                      <span>{room.hours}</span>
                    </p>
                    <p className="flex items-center gap-2 tabular-nums">
                      <Phone className="w-4 h-4 text-[#8F2429] shrink-0" aria-hidden="true" />
                      <span>Hotline chi nhánh: {room.phone}</span>
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-[#F1EDE7]">
                    <p className="text-xs font-semibold text-[#161413]">Dịch vụ tại showroom:</p>
                    <div className="divide-y divide-[#F1EDE7] text-xs text-[#5C554E]">
                      {room.services.map((srv) => (
                        <p key={srv} className="py-1.5 leading-relaxed">
                          {srv}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-[#E5DFD5]">
                  <p className="text-[11px] text-[#5C554E]">{room.highlightNote}</p>
                  <button
                    type="button"
                    onClick={() => handleSelectShowroom(room.id)}
                    className={`w-full min-h-[44px] px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#8F2429] text-white'
                        : 'bg-[#C59B27]/15 border border-[#C59B27] text-[#161413] hover:bg-[#C59B27]'
                    }`}
                  >
                    {isSelected ? 'Đang Chọn Đặt Lịch Tại Đây' : `Đặt Lịch Tại ${room.city}`}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Appointment Form */}
      <section className="bg-[#FAF8F5] py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
              Đặt Hẹn Trước Khi Ghé
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#161413] leading-snug text-balance">
              Chuẩn Bị Sẵn Mẫu Áo &amp; Phòng Thử Riêng Theo Khung Giờ Của Quý Khách
            </h2>
            <p className="text-sm text-[#5C554E] leading-relaxed">
              Khi đặt hẹn trước, đội ngũ showroom sẽ ủi hơi sẵn các thiết kế quý khách quan tâm đủ size S–XL và sắp xếp
              thợ may riêng để hỗ trợ lấy số đo hoặc chỉnh sửa phom áo ngay trong buổi hẹn.
            </p>
          </div>

          <div
            id="showroom-booking-form"
            className="lg:col-span-7 bg-white border border-[#E5DFD5] rounded-md p-6 sm:p-8 lg:p-10 space-y-6"
          >
            {bookingConfirmed ? (
              <div className="py-4 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#8F2429] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#5C554E]">Lịch hẹn đã xác nhận</p>
                    <h3 className="font-serif text-2xl font-semibold text-[#161413] mt-1">
                      Mã Đặt Lịch #{bookingConfirmed.code}
                    </h3>
                  </div>
                </div>

                <div className="p-4 bg-[#FAF8F5] border border-[#E5DFD5] rounded-md space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C554E]">Quý khách</span>
                    <span className="font-medium text-[#161413]">{bookingConfirmed.name}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C554E]">Showroom</span>
                    <span className="font-medium text-[#161413] text-right">{bookingConfirmed.showroomName}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C554E]">Dịch vụ</span>
                    <span className="font-medium text-[#161413] text-right">{bookingConfirmed.service}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C554E]">Mẫu quan tâm</span>
                    <span className="font-medium text-[#161413] text-right">{bookingConfirmed.productNote}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C554E]">Thời gian</span>
                    <span className="font-medium text-[#161413] tabular-nums">
                      {bookingConfirmed.date} · {bookingConfirmed.slot}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setBookingConfirmed(null);
                    setBookingName('');
                    setBookingPhone('');
                  }}
                  className="min-h-[44px] px-5 py-2.5 bg-[#C59B27] text-[#161413] hover:bg-[#B2891E] rounded-md text-xs font-semibold transition-colors cursor-pointer"
                >
                  Đặt Thêm Lịch Hẹn Khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} noValidate className="space-y-4">
                {bookingError && (
                  <div className="p-3 bg-[#8F2429]/10 border border-[#8F2429]/30 rounded-md text-xs text-[#8F2429]" role="alert">
                    {bookingError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="showroom-booking-name" className="block text-xs font-medium text-[#161413] mb-1.5">
                      Họ và tên <span className="text-[#8F2429]">*</span>
                    </label>
                    <input
                      id="showroom-booking-name"
                      type="text"
                      value={bookingName}
                      onChange={(e) => {
                        setBookingName(e.target.value);
                        if (bookingFieldErrors.name) {
                          setBookingFieldErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      aria-required="true"
                      aria-invalid={Boolean(bookingFieldErrors.name)}
                      placeholder="Ví dụ: Trần Thảo Vy"
                      className={`w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border rounded-md text-sm text-[#161413] focus:outline-none focus:border-[#8F2429] ${
                        bookingFieldErrors.name ? 'border-[#8F2429]' : 'border-[#D5CCC0]'
                      }`}
                    />
                    {bookingFieldErrors.name && (
                      <p className="mt-1 text-xs text-[#8F2429]" role="alert">
                        {bookingFieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="showroom-booking-phone"
                      className="block text-xs font-medium text-[#161413] mb-1.5"
                    >
                      Số điện thoại <span className="text-[#8F2429]">*</span>
                    </label>
                    <input
                      id="showroom-booking-phone"
                      type="tel"
                      inputMode="tel"
                      value={bookingPhone}
                      onChange={(e) => {
                        setBookingPhone(e.target.value);
                        if (bookingFieldErrors.phone) {
                          setBookingFieldErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      aria-required="true"
                      aria-invalid={Boolean(bookingFieldErrors.phone)}
                      placeholder="0901234567"
                      className={`w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border rounded-md text-sm text-[#161413] tabular-nums focus:outline-none focus:border-[#8F2429] ${
                        bookingFieldErrors.phone ? 'border-[#8F2429]' : 'border-[#D5CCC0]'
                      }`}
                    />
                    {bookingFieldErrors.phone && (
                      <p className="mt-1 text-xs text-[#8F2429]" role="alert">
                        {bookingFieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="showroom-select" className="block text-xs font-medium text-[#161413] mb-1.5">
                    Chọn Showroom Dáng Kiều
                  </label>
                  <select
                    id="showroom-select"
                    value={bookingShowroom}
                    onChange={(e) => setBookingShowroom(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border border-[#D5CCC0] rounded-md text-sm text-[#161413] focus:outline-none focus:border-[#8F2429] cursor-pointer"
                  >
                    {SHOWROOMS.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.name} ({room.hours})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="showroom-service" className="block text-xs font-medium text-[#161413] mb-1.5">
                      Dịch vụ mong muốn
                    </label>
                    <select
                      id="showroom-service"
                      value={bookingService}
                      onChange={(e) => setBookingService(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border border-[#D5CCC0] rounded-md text-sm text-[#161413] focus:outline-none focus:border-[#8F2429] cursor-pointer"
                    >
                      {APPOINTMENT_SERVICES.map((srv) => (
                        <option key={srv} value={srv}>
                          {srv}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="showroom-product" className="block text-xs font-medium text-[#161413] mb-1.5">
                      Mẫu áo dài muốn chuẩn bị sẵn
                    </label>
                    <select
                      id="showroom-product"
                      value={bookingProduct}
                      onChange={(e) => setBookingProduct(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border border-[#D5CCC0] rounded-md text-sm text-[#161413] focus:outline-none focus:border-[#8F2429] cursor-pointer"
                    >
                      <option value="Chưa chọn mẫu cụ thể — cần tư vấn trực tiếp">
                        Chưa chọn mẫu cụ thể — cần tư vấn trực tiếp
                      </option>
                      {COLLECTION_PRODUCTS.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="showroom-booking-date" className="block text-xs font-medium text-[#161413] mb-1.5">
                      Ngày dự kiến <span className="text-[#8F2429]">*</span>
                    </label>
                    <input
                      id="showroom-booking-date"
                      type="date"
                      value={bookingDate}
                      onChange={(e) => {
                        setBookingDate(e.target.value);
                        if (bookingFieldErrors.date) {
                          setBookingFieldErrors((prev) => ({ ...prev, date: undefined }));
                        }
                      }}
                      aria-required="true"
                      aria-invalid={Boolean(bookingFieldErrors.date)}
                      className={`w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border rounded-md text-sm text-[#161413] tabular-nums focus:outline-none focus:border-[#8F2429] ${
                        bookingFieldErrors.date ? 'border-[#8F2429]' : 'border-[#D5CCC0]'
                      }`}
                    />
                    {bookingFieldErrors.date && (
                      <p className="mt-1 text-xs text-[#8F2429]" role="alert">
                        {bookingFieldErrors.date}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="showroom-booking-slot" className="block text-xs font-medium text-[#161413] mb-1.5">
                      Khung giờ đón tiếp
                    </label>
                    <select
                      id="showroom-booking-slot"
                      value={bookingSlot}
                      onChange={(e) => setBookingSlot(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAF8F5] border border-[#D5CCC0] rounded-md text-sm text-[#161413] tabular-nums focus:outline-none focus:border-[#8F2429] cursor-pointer"
                    >
                      <option value="10:00 – 12:00">10:00 – 12:00</option>
                      <option value="14:00 – 16:00">14:00 – 16:00</option>
                      <option value="18:00 – 20:00">18:00 – 20:00</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] sm:min-h-[46px] px-6 py-3 bg-[#C59B27] text-[#161413] text-sm font-semibold tracking-wide hover:bg-[#B2891E] rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429] focus-visible:ring-offset-2"
                >
                  Xác Nhận Lịch Hẹn Thử Áo Dài
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
