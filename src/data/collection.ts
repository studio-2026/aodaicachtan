export type ProductCategory = 'Tất Cả' | 'Áo Dài Truyền Thống' | 'Áo Dài Cách Tân';
export type ToneGroup = 'Tất Cả' | 'Sắc Cổ Điển' | 'Pastel Xu Hướng';
export type ProductSize = 'S' | 'M' | 'L' | 'XL';

export interface CustomMeasurements {
  height: string;
  bust: string;
  waist: string;
  hip: string;
  length: string;
}

export interface ProductColorway {
  id: string;
  name: string;
  hex: string;
  tone: 'Cổ Điển' | 'Pastel';
  image: string;
}

export interface ProductItem {
  id: string;
  sku: string;
  name: string;
  category: Exclude<ProductCategory, 'Tất Cả'>;
  toneTag: 'Sắc Cổ Điển' | 'Pastel Xu Hướng';
  price: number;
  fabric: string;
  craftDetail: string;
  description: string;
  fitNotes: string;
  careInstruction: string;
  sizes: ProductSize[];
  colorways: ProductColorway[];
  availabilityNote?: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_aodai_dang_kieu_1795102463324.jpg';
export const STORY_IMAGE = '/src/assets/images/story_aodai_silk_craft_1795102463063.jpg';

export const COLLECTION_PRODUCTS: ProductItem[] = [
  {
    id: 'dk-01',
    sku: 'DK-01',
    name: 'Áo Dài Truyền Thống Đỏ Son Liên Hoa',
    category: 'Áo Dài Truyền Thống',
    toneTag: 'Sắc Cổ Điển',
    price: 3850000,
    fabric: '100% Lụa Tơ Tằm Bảo Lộc 19 Momme',
    craftDetail: 'Thêu tay hoa sen chỉ tơ ánh kim · Cổ trụ 3cm truyền thống',
    description:
      'Phom áo dài truyền thống cổ điển cắt rập raglan ôm nhẹ đường vai và eo. Điểm nhấn đắt giá là đóa sen thêu tay bằng chỉ tơ ánh kim chạy dọc tà áo đỏ son sơn mài, đi kèm quần lụa trắng ngà ống rộng.',
    fitNotes: 'Phom truyền thống tà dài qua bắp chân, khóa kéo giấu sau lưng và nút bấm bọc lụa.',
    careInstruction: 'Khuyến nghị giặt khô hoặc giặt tay nhẹ bằng nước lạnh dưới 30°C, phơi trong bóng râm.',
    sizes: ['S', 'M', 'L', 'XL'],
    availabilityNote: 'Thêu tay độc bản',
    colorways: [
      {
        id: 'lacquer-red',
        name: 'Đỏ Son Sơn Mài',
        hex: '#8F2429',
        tone: 'Cổ Điển',
        image: '/src/assets/images/hero_aodai_dang_kieu_1795102463324.jpg',
      },
      {
        id: 'jade-phoenix',
        name: 'Xanh Bích Ngọc',
        hex: '#A9C4B8',
        tone: 'Cổ Điển',
        image: '/src/assets/images/aodai_jade_phoenix_embroidery_1795102903056.jpg',
      },
    ],
  },
  {
    id: 'dk-02',
    sku: 'DK-02',
    name: 'Áo Dài Truyền Thống Bích Ngọc Phượng Hoàng',
    category: 'Áo Dài Truyền Thống',
    toneTag: 'Sắc Cổ Điển',
    price: 4250000,
    fabric: '100% Lụa Tơ Tằm Bảo Lộc 19 Momme',
    craftDetail: 'Thêu chim phượng hoàng & hoa mẫu đơn chỉ tơ vàng kim · Đính ngọc trai',
    description:
      'Tuyệt tác áo dài truyền thống mang họa tiết phượng hoàng và hoa mẫu đơn thêu tay tỉ mỉ hơn 24 giờ, kết hợp đính kết ngọc trai tự nhiên và cườm đá nhỏ bắt sáng dịu nhẹ trên nền lụa xanh bích ngọc cổ điển.',
    fitNotes: 'Cổ trụ truyền thống ôm nhẹ, tay dài raglan, tà áo dài thướt tha kèm quần lụa kem ngọc trai.',
    careInstruction: 'Giặt khô chuyên nghiệp để bảo toàn đường chỉ thêu tơ và hạt ngọc trai đính tay.',
    sizes: ['S', 'M', 'L', 'XL'],
    availabilityNote: 'Chế tác cao cấp',
    colorways: [
      {
        id: 'jade-phoenix',
        name: 'Xanh Bích Ngọc Phượng Hoàng',
        hex: '#9EB8AB',
        tone: 'Cổ Điển',
        image: '/src/assets/images/aodai_jade_phoenix_embroidery_1795102903056.jpg',
      },
      {
        id: 'lacquer-red',
        name: 'Đỏ Son Sơn Mài',
        hex: '#8F2429',
        tone: 'Cổ Điển',
        image: '/src/assets/images/hero_aodai_dang_kieu_1795102463324.jpg',
      },
    ],
  },
  {
    id: 'dk-03',
    sku: 'DK-03',
    name: 'Áo Dài Truyền Thống Hồng Phấn Mộc Lan',
    category: 'Áo Dài Truyền Thống',
    toneTag: 'Pastel Xu Hướng',
    price: 3350000,
    fabric: '100% Lụa Tơ Tằm Dệt Satin Mềm',
    craftDetail: 'Thêu tay hoa mộc lan chuyển sắc đồng điệu · Chỉ tơ mịn',
    description:
      'Giữ trọn chuẩn mực áo dài truyền thống cổ cao thanh lịch trên nền lụa hồng phấn hoa sen pastel. Từng cánh hoa mộc lan được thêu chuyển sắc thủ công mềm mại chạy dọc ngực và tà trước.',
    fitNotes: 'Cổ cao 2,5cm ôm vừa vặn, tay dài truyền thống, tôn dáng thanh thoát cho lễ ăn hỏi và du xuân.',
    careInstruction: 'Giặt tay riêng bằng nước mát với dung dịch giặt lụa trung tính, không vắt xoắn.',
    sizes: ['S', 'M', 'L', 'XL'],
    availabilityNote: 'Pastel thêu tay',
    colorways: [
      {
        id: 'lotus-pink',
        name: 'Hồng Phấn Hoa Sen',
        hex: '#ECCCD3',
        tone: 'Pastel',
        image: '/src/assets/images/aodai_pastel_lotus_pink_1795102462596.jpg',
      },
      {
        id: 'sky-crane',
        name: 'Xanh Thiên Thanh',
        hex: '#BCD2E2',
        tone: 'Pastel',
        image: '/src/assets/images/aodai_sky_crane_lotus_1795102905662.jpg',
      },
    ],
  },
  {
    id: 'dk-04',
    sku: 'DK-04',
    name: 'Áo Dài Truyền Thống Thiên Thanh Hạc Sen',
    category: 'Áo Dài Truyền Thống',
    toneTag: 'Pastel Xu Hướng',
    price: 3950000,
    fabric: '100% Lụa Tơ Tằm Bảo Lộc Cao Cấp',
    craftDetail: 'Thêu chim hạc & hoa sen chỉ tơ bạc · Đính cườm đá tinh xảo',
    description:
      'Phom áo dài truyền thống cổ điển không xếp ly phá cách, nổi bật với hình tượng đôi chim hạc vươn cánh cùng đóa sen thêu tay bằng chỉ tơ bạc và đính cườm đá li ti trên cổ tay và tà áo xanh thiên thanh.',
    fitNotes: 'Thắt eo nhẹ chuẩn phom truyền thống, tà áo thẳng rủ tự nhiên, kèm quần lụa trắng ngà.',
    careInstruction: 'Giặt khô hoặc giặt tay nhẹ nhàng trong túi giặt lụa, treo móc bản rộng.',
    sizes: ['S', 'M', 'L', 'XL'],
    availabilityNote: 'Chế tác thủ công',
    colorways: [
      {
        id: 'sky-crane',
        name: 'Xanh Thiên Thanh Pastel',
        hex: '#BCD2E2',
        tone: 'Pastel',
        image: '/src/assets/images/aodai_sky_crane_lotus_1795102905662.jpg',
      },
      {
        id: 'lotus-pink',
        name: 'Hồng Phấn Hoa Sen',
        hex: '#ECCCD3',
        tone: 'Pastel',
        image: '/src/assets/images/aodai_pastel_lotus_pink_1795102462596.jpg',
      },
    ],
  },
  {
    id: 'dk-05',
    sku: 'DK-05',
    name: 'Áo Dài Cách Tân Vàng Bơ Mẫu Đơn',
    category: 'Áo Dài Cách Tân',
    toneTag: 'Pastel Xu Hướng',
    price: 3450000,
    fabric: '100% Lụa Tơ Tằm Ánh Ngọc Trai',
    craftDetail: 'Thêu hoa mẫu đơn chỉ vàng kim · Viền ngọc trai cổ và tay lỡ',
    description:
      'Thiết kế cách tân chừng mực giữ nguyên nét đài các Á Đông với cổ trụ thấp 2cm và tay lỡ thanh lịch. Thân áo vàng bơ pastel được điểm xuyết hoa mẫu đơn thêu chỉ vàng kim cùng hàng ngọc trai kết tay dọc tà.',
    fitNotes: 'Phom cách tân nhẹ nhàng ôm vừa vặn, tà dài qua gối lịch sự, dễ cử động khi tiếp khách.',
    careInstruction: 'Giặt tay nhẹ với nước lạnh dưới 30°C, tránh chà xát vào phần hoa thêu và ngọc trai.',
    sizes: ['S', 'M', 'L', 'XL'],
    availabilityNote: 'Pastel thêu tay',
    colorways: [
      {
        id: 'butter-peony',
        name: 'Vàng Bơ & Kem Ngọc Trai',
        hex: '#F3E4B8',
        tone: 'Pastel',
        image: '/src/assets/images/aodai_butter_peony_gold_1795102905267.jpg',
      },
      {
        id: 'lavender-plum',
        name: 'Tím Oải Hương',
        hex: '#D4C4DF',
        tone: 'Pastel',
        image: '/src/assets/images/aodai_lavender_plum_pearls_1795102904715.jpg',
      },
    ],
  },
  {
    id: 'dk-06',
    sku: 'DK-06',
    name: 'Áo Dài Cách Tân Tím Oải Hương Thêu Mai',
    category: 'Áo Dài Cách Tân',
    toneTag: 'Pastel Xu Hướng',
    price: 3550000,
    fabric: '100% Lụa Tơ Tằm Dệt Đan Hai Lớp',
    craftDetail: 'Thêu cành mai chỉ tơ · Đính ngọc trai viền cổ tròn & dọc tà',
    description:
      'Sự kết hợp trang nhã giữa cổ tròn kín đáo và tay lỡ vừa vặn không phá cách thái quá. Cành mai thêu tay nổi khối cùng hàng ngọc trai, cườm đá chạy viền cổ và tà áo tạo nên diện mạo sang trọng, quý phái.',
    fitNotes: 'Phom suông ôm nhẹ chuẩn dáng Á Đông, tà áo rủ thẳng phối quần lụa kem ngọc trai.',
    careInstruction: 'Khuyến nghị giặt khô hoặc giặt tay nhẹ, là hơi ở nhiệt độ lụa mặt trái.',
    sizes: ['S', 'M', 'L', 'XL'],
    availabilityNote: 'Màu Pastel mới',
    colorways: [
      {
        id: 'lavender-plum',
        name: 'Tím Oải Hương Nhạt',
        hex: '#D4C4DF',
        tone: 'Pastel',
        image: '/src/assets/images/aodai_lavender_plum_pearls_1795102904715.jpg',
      },
      {
        id: 'butter-peony',
        name: 'Vàng Bơ & Kem Ngọc Trai',
        hex: '#F3E4B8',
        tone: 'Pastel',
        image: '/src/assets/images/aodai_butter_peony_gold_1795102905267.jpg',
      },
    ],
  },
];

export type PageId = 'home' | 'about' | 'collection' | 'tailoring' | 'showroom' | 'policies';

export interface ShowroomInfo {
  id: string;
  city: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
  services: string[];
  highlightNote: string;
}

export const SHOWROOMS: ShowroomInfo[] = [
  {
    id: 'hn',
    city: 'Hà Nội',
    name: 'Hà Nội — 24 Tràng Tiền, Hoàn Kiếm',
    address: '24 Tràng Tiền, Phường Tràng Tiền, Quận Hoàn Kiếm, Hà Nội',
    hours: '09:00 – 21:30 hàng ngày',
    phone: '024 3826 8889',
    services: [
      'Thử đầy đủ mẫu truyền thống & cách tân size S–XL',
      'Thợ may trực tiếp lấy số đo & tư vấn sắc lụa theo màu da',
      'Đổi size tại chỗ & chỉnh sửa đường sườn lấy trong 24 giờ',
    ],
    highlightNote: 'Cách Hồ Hoàn Kiếm 200m · Có chỗ đỗ ô tô thuận tiện',
  },
  {
    id: 'hcm',
    city: 'TP. Hồ Chí Minh',
    name: 'TP. Hồ Chí Minh — 112 Đồng Khởi, Quận 1',
    address: '112 Đồng Khởi, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh',
    hours: '09:30 – 22:00 hàng ngày',
    phone: '028 3829 6688',
    services: [
      'Không gian thử đồ riêng tư cho cô dâu & gia đình lễ gia tiên',
      'Trưng bày trọn bộ sắc cổ điển và pastel xu hướng mới nhất',
      'Hỗ trợ giao hỏa tốc nội thành 2–4 giờ & sửa số đo miễn phí',
    ],
    highlightNote: 'Trung tâm Quận 1 · Phòng thử ánh sáng tự nhiên chuẩn màu lụa',
  },
  {
    id: 'dn',
    city: 'Đà Nẵng',
    name: 'Đà Nẵng — 68 Bạch Đằng, Hải Châu',
    address: '68 Bạch Đằng, Phường Hải Châu 1, Quận Hải Châu, Đà Nẵng',
    hours: '09:00 – 21:00 hàng ngày',
    phone: '0236 3889 668',
    services: [
      'Tư vấn chọn áo dài lụa tơ tằm Bảo Lộc thoáng mát khí hậu miền Trung',
      'Đo may theo số đo riêng & gửi chuyển phát nhanh toàn quốc',
      'Nhận bảo quản, là hơi lụa và chỉnh sửa phom dáng định kỳ',
    ],
    highlightNote: 'Mặt tiền đường ven sông Hàn · Đón tiếp từ 09:00 mỗi ngày',
  },
];

export interface SizeChartRow {
  size: ProductSize;
  height: string;
  weight: string;
  bust: string;
  waist: string;
  hip: string;
  length: string;
}

export const SIZE_CHART: SizeChartRow[] = [
  { size: 'S', height: '150 – 158 cm', weight: '42 – 48 kg', bust: '80 – 84 cm', waist: '62 – 66 cm', hip: '86 – 90 cm', length: '126 cm' },
  { size: 'M', height: '156 – 164 cm', weight: '49 – 54 kg', bust: '85 – 89 cm', waist: '67 – 71 cm', hip: '91 – 95 cm', length: '130 cm' },
  { size: 'L', height: '160 – 168 cm', weight: '55 – 61 kg', bust: '90 – 94 cm', waist: '72 – 76 cm', hip: '96 – 100 cm', length: '134 cm' },
  { size: 'XL', height: '162 – 172 cm', weight: '62 – 68 kg', bust: '95 – 99 cm', waist: '77 – 82 cm', hip: '101 – 106 cm', length: '136 cm' },
];

export const TESTIMONIALS = [
  {
    name: 'Nguyễn Minh Khuê',
    role: 'Kiến trúc sư · Hà Nội',
    quote:
      'Tôi chọn Áo Dài Bích Ngọc Phượng Hoàng cho lễ gia tiên. Phần chim phượng hoàng thêu chỉ tơ vàng kim kết ngọc trai tinh xảo hơn hẳn hàng in, lên phom cổ điển đứng dáng mà lụa tơ tằm mặc rất mát.',
  },
  {
    name: 'Trần Thảo Vy',
    role: 'Biên tập viên Nghệ thuật · TP. Hồ Chí Minh',
    quote:
      'Rất thích cách Dáng Kiều tiết chế mẫu cách tân vừa đủ nhã nhặn chứ không rườm rà. Bảng số đo S/M/L/XL hiển thị rõ cân nặng và 3 vòng ngay khi chọn mua nên tôi đặt size M vừa khít.',
  },
  {
    name: 'Lê Hoàng Lan Anh',
    role: 'Giảng viên Đại học · Đà Nẵng',
    quote:
      'Tôi đặt may theo số đo riêng mẫu Thiên Thanh Hạc Sen để dự lễ tốt nghiệp. Thợ may cân đường eo rất vừa, bên sườn còn chừa sẵn đường may dự phòng và giao hàng hộp cứng phẳng phiu.',
  },
];

export const CRAFT_PROCESS = [
  {
    step: '01.',
    title: 'Tuyển Lụa Tơ Tằm Bảo Lộc 19 Momme',
    detail:
      'Sợi tơ tự nhiên được xử lý ngâm ủ chống co rút trước khi cắt rập, giúp bề mặt lụa có độ rủ mềm, thoáng khí và giữ màu bền bỉ dưới ánh sáng.',
  },
  {
    step: '02.',
    title: 'Cắt Rập Raglan Chuẩn Phom Á Đông',
    detail:
      'Đường cắt vai raglan truyền thống ôm gọn bờ vai và tạo độ thon cho vòng eo mà không gây gò bó, chừa sẵn 2–3cm đường sườn để chỉnh sửa khi cần.',
  },
  {
    step: '03.',
    title: 'Thêu Tay Chỉ Tơ Ánh Kim & Đính Ngọc Trai',
    detail:
      'Nghệ nhân thêu nổi thủ công trên khung gỗ từ 24 giờ trở lên cho từng họa tiết hoa sen, mẫu đơn, cành mai, chim hạc và phượng hoàng.',
  },
  {
    step: '04.',
    title: 'Hoàn Thiện Giấu Chỉ & Kiểm Định Xuất Xưởng',
    detail:
      'Viền cổ 2–3cm dựng form đứng êm, khóa kéo ẩn đồng màu và nút bấm bọc lụa được kiểm tra kỹ dưới ánh sáng tự nhiên trước khi đóng hộp giao khách.',
  },
];

export const MEASUREMENT_GUIDE = [
  {
    label: 'Vòng ngực',
    instruction: 'Đo vòng qua điểm nở nhất của ngực, thước dây đặt ngang bằng với lưng và không siết chặt.',
  },
  {
    label: 'Vòng eo',
    instruction: 'Đo tại vị trí nhỏ nhất của eo (trên rốn khoảng 2–3cm) trong tư thế đứng thẳng tự nhiên.',
  },
  {
    label: 'Vòng mông',
    instruction: 'Đo ngang qua phần nở nhất của hông để bảo đảm hai tà áo trước sau khép phẳng đẹp khi bước đi.',
  },
  {
    label: 'Chiều dài áo',
    instruction: 'Đo từ đốt sống cổ sau gáy thẳng dọc sống lưng xuống đến vị trí mong muốn (thường qua bắp chân hoặc cách mắt cá 8–10cm).',
  },
];

export const SILK_CARE_RULES = [
  {
    title: 'Giặt khô hoặc giặt tay nước mát',
    detail: 'Giặt khô với mẫu đính ngọc trai, cườm đá; các mẫu thêu chỉ tơ có thể giặt tay nhẹ bằng nước lạnh dưới 30°C với dung dịch giặt lụa trung tính.',
  },
  {
    title: 'Không vắt xoắn, phơi trong bóng râm',
    detail: 'Dùng khăn bông thấm nhẹ nước thay vì vắt xoắn; treo lên móc bản rộng ở nơi thoáng gió, tránh ánh nắng trực tiếp làm bạc màu tơ tằm.',
  },
  {
    title: 'Là hơi mặt trái ở nhiệt độ lụa',
    detail: 'Ưu tiên bàn là hơi nước cầm tay hoặc ủi mặt trái ở chế độ Silk/Lụa, tránh áp mặt bàn ủi nóng trực tiếp lên chỉ tơ ánh kim và ngọc trai.',
  },
];

export const POLICY_FAQS = [
  {
    question: 'Tôi đặt mua online có được mở hộp kiểm tra áo trước khi thanh toán không?',
    answer:
      'Có. 100% đơn hàng Dáng Kiều đều hỗ trợ đồng kiểm khi nhận hàng COD. Quý khách được mở hộp kiểm tra chất liệu lụa tơ tằm, màu sắc thực tế và đường thêu tay trước khi thanh toán cho đơn vị vận chuyển.',
  },
  {
    question: 'Nếu mặc thử không vừa size đã chọn thì đổi như thế nào?',
    answer:
      'Trong vòng 15 ngày kể từ khi nhận áo, quý khách được đổi size hoặc đổi màu hoàn toàn miễn phí với điều kiện áo còn nguyên tem mác và chưa qua giặt ủi. Dáng Kiều hỗ trợ đổi trực tiếp tại showroom hoặc điều phối thu hồi tận nhà trên toàn quốc.',
  },
  {
    question: 'Áo dài may theo số đo riêng mất bao lâu và có được chỉnh sửa không?',
    answer:
      'Đơn hàng may theo số đo riêng hoàn thiện trong 5–7 ngày làm việc. Mọi đơn may đo riêng đều được bảo hành phom dáng và chỉnh sửa miễn phí (nới/bóp đường sườn dự phòng 2–3cm, lên gấu tà hoặc quần lụa) cho đến khi vừa vặn hoàn toàn.',
  },
  {
    question: 'Ưu đãi giảm 20% từ Vòng Quay có áp dụng cho đơn May Đo Riêng và giao miễn phí không?',
    answer:
      'Có. Mức giảm 20% khi quay trúng được tự động trừ trực tiếp vào toàn bộ sản phẩm trong giỏ hàng (cả size chuẩn S–XL lẫn may đo theo số đo riêng) và vẫn được áp dụng đồng thời chính sách miễn phí giao hàng toàn quốc.',
  },
];

export interface PolicyItem {
  title: string;
  highlight: string;
  detail: string;
}

export const EXCHANGE_ALTERATION_POLICY: PolicyItem[] = [
  {
    title: 'Đổi size hoặc đổi màu miễn phí',
    highlight: 'Trong 15 ngày',
    detail:
      'Áp dụng cho áo dài size chuẩn S / M / L / XL còn nguyên tem mác, chưa qua giặt ủi. Hỗ trợ thu hồi tận nơi hoặc đổi trực tiếp tại showroom Dáng Kiều.',
  },
  {
    title: 'Miễn phí chỉnh sửa số đo 1 lần',
    highlight: 'Trong 30 ngày',
    detail:
      'Mỗi tà áo dài đều chừa sẵn 2–3cm đường may dự phòng bên sườn để thợ may nới/bóp vừa vặn vóc dáng, lên gấu tà hoặc ống quần miễn phí tại showroom hay gửi bưu điện.',
  },
  {
    title: 'Bảo hành phom đơn May Đo Riêng',
    highlight: 'Chỉnh sửa tới khi vừa ý',
    detail:
      'Đơn hàng may theo số đo cá nhân được thợ may hỗ trợ cân chỉnh đường eo, ngực và chiều dài tà áo hoàn toàn miễn phí trước và sau khi nhận áo.',
  },
];

export const SHIPPING_POLICY: PolicyItem[] = [
  {
    title: 'Miễn phí vận chuyển toàn quốc',
    highlight: '0 ₫ mọi đơn áo dài',
    detail:
      'Áp dụng cho 100% đơn hàng áo dài Dáng Kiều trên toàn quốc, không yêu cầu giá trị đơn tối thiểu hay số lượng sản phẩm.',
  },
  {
    title: 'Giao hỏa tốc nội thành & Giao toàn quốc',
    highlight: 'Hỏa tốc 2–4 giờ',
    detail:
      'Giao hỏa tốc trong 2–4 giờ với mẫu có sẵn tại Hà Nội, TP.HCM, Đà Nẵng. Giao tiêu chuẩn toàn quốc 2–4 ngày làm việc; đơn may đo riêng hoàn thiện trong 5–7 ngày.',
  },
  {
    title: 'Hộp bảo quản lụa & Quyền đồng kiểm',
    highlight: 'Kiểm tra trước thanh toán',
    detail:
      'Áo dài được đóng trong hộp cứng chống ẩm kèm túi vải bảo quản lụa chống nhăn. Quý khách được kiểm tra chất lụa, màu sắc và đường thêu trước khi thanh toán COD.',
  },
];

export interface ShippingOption {
  id: 'standard' | 'express';
  label: string;
  timeframe: string;
  description: string;
}

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'standard',
    label: 'Giao tiêu chuẩn toàn quốc',
    timeframe: 'Miễn phí · 2–4 ngày làm việc',
    description: 'Vận chuyển bảo đảm toàn quốc bằng hộp cứng chống nhăn, đồng kiểm khi nhận.',
  },
  {
    id: 'express',
    label: 'Giao hỏa tốc nội thành',
    timeframe: 'Miễn phí · 2–4 giờ',
    description: 'Áp dụng cho đơn có sẵn size tại nội thành Hà Nội, TP. Hồ Chí Minh và Đà Nẵng.',
  },
];

export function formatVND(amount: number): string {
  return `${new Intl.NumberFormat('vi-VN').format(amount)} ₫`;
}

export function normalizeVietnamese(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export function matchesProductSearch(product: ProductItem, query: string): boolean {
  const normalizedQuery = normalizeVietnamese(query);
  if (!normalizedQuery) return true;

  const haystack = normalizeVietnamese(
    [
      product.sku,
      product.name,
      product.category,
      product.toneTag,
      product.fabric,
      product.craftDetail,
      product.description,
      ...product.colorways.map((c) => c.name),
    ].join(' ')
  );

  return normalizedQuery.split(/\s+/).every((term) => haystack.includes(term));
}

