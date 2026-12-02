import { Destination, RegionInfo, Review } from "@/types/travel";

export const REGIONS: RegionInfo[] = [
  {
    id: "bac",
    name: "Miền Bắc",
    tagline: "Ngàn năm văn hiến & núi non hùng vĩ",
    description:
      "Từ Thủ đô Hà Nội cổ kính, kỳ quan Vịnh Hạ Long đến những thửa ruộng bậc thang Sa Pa và non nước Tràng An.",
    image: "/images/mien-bac.jpg",
    accentColor: "#0f766e",
    badgeClass: "bg-teal-700/90 text-white",
    soundLabel: "Âm hưởng Sáo trúc Tây Bắc",
  },
  {
    id: "trung",
    name: "Miền Trung",
    tagline: "Con đường di sản & biển xanh nắng vàng",
    description:
      "Nơi hội tụ phố cổ Hội An lung linh đèn lồng, Cầu Vàng Đà Nẵng trên mây và thành phố ngàn hoa Đà Lạt mộng mơ.",
    image: "/images/mien-trung.jpg",
    accentColor: "#b45309",
    badgeClass: "bg-amber-700/90 text-white",
    soundLabel: "Âm hưởng Nhã nhạc trầm ấm",
  },
  {
    id: "nam",
    name: "Miền Nam",
    tagline: "Sông nước miệt vườn & đảo ngọc phương Nam",
    description:
      "Khám phá nét bình dị của chợ nổi Cái Răng Cần Thơ và đắm mình giữa làn nước xanh ngọc của đảo Phú Quốc.",
    image: "/images/mien-nam.jpg",
    accentColor: "#047857",
    badgeClass: "bg-emerald-700/90 text-white",
    soundLabel: "Âm hưởng Đờn ca tài tử",
  },
];

export const SEED_DESTINATIONS: Destination[] = [
  {
    id: "ha-noi",
    slug: "ha-noi",
    name: "Hà Nội – Phố Cổ & Hồ Gươm",
    province: "Hà Nội",
    region: "bac",
    shortDescription:
      "Thủ đô ngàn năm văn hiến với 36 phố phường, Hồ Hoàn Kiếm thơ mộng và nền ẩm thực đường phố trứ danh.",
    description:
      "Hà Nội mang vẻ đẹp giao thoa tinh tế giữa lịch sử cổ kính và nhịp sống hiện đại. Dạo bước quanh Hồ Gươm buổi sớm, thưởng thức bát phở nóng hổi và nhâm nhi ly cà phê trứng giữa khu Phố Cổ là trải nghiệm khó quên với mọi du khách.",
    image: "/images/mien-bac.jpg",
    gallery: ["/images/mien-bac.jpg", "/images/hero-vietnam.jpg"],
    videoEmbedUrl: "https://www.youtube.com/embed/v1a1vR8Q1sM",
    soundLabel: "Tiếng chuông & gió thu Hồ Gươm",
    bestTime: "Tháng 9 – Tháng 11 (Mùa thu)",
    budgetPerDay: "700.000 – 1.200.000đ",
    rating: 4.9,
    highlights: [
      "Hồ Hoàn Kiếm & Cầu Thê Húc",
      "Văn Miếu – Quốc Tử Giám",
      "Khu Phố Cổ 36 phố phường",
      "Lăng Chủ tịch Hồ Chí Minh",
    ],
    specialties: ["Phở bò Hà Nội", "Bún chả", "Cà phê trứng", "Cốm làng Vòng"],
    itinerary: [
      {
        day: "Ngày 1",
        title: "Dấu ấn ngàn năm văn hiến",
        activities: [
          "Sáng: Tham quan Lăng Bác, Chùa Một Cột và Văn Miếu – Quốc Tử Giám.",
          "Trưa: Thưởng thức bún chả phố cổ.",
          "Chiều: Dạo Hồ Hoàn Kiếm, check-in Cầu Thê Húc & Nhà Thờ Lớn.",
          "Tối: Dạo phố đi bộ và thưởng thức cà phê trứng.",
        ],
      },
      {
        day: "Ngày 2",
        title: "Hồn phố cổ & Hồ Tây lộng gió",
        activities: [
          "Sáng: Ăn phở bò truyền thống, khám phá 36 phố phường và chợ Đồng Xuân.",
          "Chiều: Ngắm hoàng hôn bên Hồ Tây và viếng Chùa Trấn Quốc.",
          "Tối: Thưởng thức chả cá Lã Vọng.",
        ],
      },
    ],
  },
  {
    id: "vinh-ha-long",
    slug: "vinh-ha-long",
    name: "Vịnh Hạ Long",
    province: "Quảng Ninh",
    region: "bac",
    shortDescription:
      "Di sản thiên nhiên thế giới UNESCO với hàng nghìn đảo đá vôi kỳ vĩ nhô lên giữa làn nước xanh ngọc bích.",
    description:
      "Vịnh Hạ Long là biểu tượng du lịch hàng đầu của Việt Nam. Trải nghiệm ngủ đêm trên du thuyền, chèo thuyền kayak xuyên qua hang động kỳ ảo và ngắm bình minh đỏ rực trên vịnh sẽ khiến bạn choáng ngợp trước vẻ đẹp thiên nhiên.",
    image: "/images/hero-vietnam.jpg",
    gallery: ["/images/hero-vietnam.jpg", "/images/mien-bac.jpg"],
    videoEmbedUrl: "https://www.youtube.com/embed/2y_4N-kK9gA",
    soundLabel: "Sóng vỗ mạn thuyền vịnh xanh",
    bestTime: "Tháng 4 – Tháng 6 & Tháng 9 – Tháng 11",
    budgetPerDay: "1.200.000 – 2.500.000đ",
    rating: 4.9,
    highlights: [
      "Hang Sửng Sốt & Động Thiên Cung",
      "Đảo Ti Tốp ngắm toàn cảnh vịnh",
      "Chèo kayak tại Hang Luồn",
      "Du thuyền ngắm hoàng hôn",
    ],
    specialties: ["Chả mực Hạ Long", "Sá sùng nướng", "Sam biển", "Sữa chua trân châu"],
    itinerary: [
      {
        day: "Ngày 1",
        title: "Hành trình giữa kỳ quan đá vôi",
        activities: [
          "Sáng: Lên tàu tại cảng Tuần Châu, thưởng ngoạn hòn Gà Chọi.",
          "Trưa: Dùng bữa trưa hải sản trên tàu.",
          "Chiều: Khám phá Hang Sửng Sốt, chèo kayak tại Hang Luồn và tắm biển đảo Ti Tốp.",
          "Tối: Ngắm sao trên vịnh và câu mực đêm.",
        ],
      },
      {
        day: "Ngày 2",
        title: "Bình minh trên vịnh & Bảo tàng Quảng Ninh",
        activities: [
          "Sáng: Tập dưỡng sinh đón bình minh, thăm làng chài Cửa Vạn.",
          "Chiều: Check-in Bảo tàng Quảng Ninh và mua chả mực làm quà.",
        ],
      },
    ],
  },
  {
    id: "sa-pa",
    slug: "sa-pa",
    name: "Sa Pa – Thành phố trong sương",
    province: "Lào Cai",
    region: "bac",
    shortDescription:
      "Thiên đường săn mây vùng Tây Bắc với ruộng bậc thang vàng óng, đỉnh Fansipan và văn hóa bản làng độc đáo.",
    description:
      "Nằm ở độ cao hơn 1.500m, Sa Pa quyến rũ du khách bởi khí hậu mát mẻ quanh năm, những thửa ruộng bậc thang uốn lượn như dải lụa và nét văn hóa rực rỡ của đồng bào H'Mông, Dao Đỏ.",
    image: "/images/mien-bac.jpg",
    gallery: ["/images/mien-bac.jpg", "/images/hero-vietnam.jpg"],
    videoEmbedUrl: "https://www.youtube.com/embed/kM5hD4n5Q_M",
    soundLabel: "Tiếng sáo trúc giữa mây ngàn",
    bestTime: "Tháng 9 – Tháng 10 (Mùa lúa chín) & Tháng 3 – Tháng 5",
    budgetPerDay: "800.000 – 1.500.000đ",
    rating: 4.8,
    highlights: [
      "Chinh phục nóc nhà Đông Dương – Fansipan",
      "Bản Cát Cát & Thung lũng Mường Hoa",
      "Đèo Ô Quy Hồ săn mây",
      "Nhà thờ Đá cổ Sa Pa",
    ],
    specialties: ["Lẩu cá hồi Sa Pa", "Thắng cố", "Thịt lợn cắp nách", "Đồ nướng đêm"],
    itinerary: [
      {
        day: "Ngày 1",
        title: "Bản làng Tây Bắc & Chợ đêm Sa Pa",
        activities: [
          "Sáng: Dạo chơi Bản Cát Cát, tìm hiểu nghề dệt thổ cẩm truyền thống.",
          "Chiều: Ngắm thung lũng Mường Hoa và check-in Nhà thờ Đá.",
          "Tối: Thưởng thức lẩu cá hồi và đồ nướng giữa tiết trời se lạnh.",
        ],
      },
      {
        day: "Ngày 2",
        title: "Chạm mây trên đỉnh Fansipan",
        activities: [
          "Sáng: Đi cáp treo chinh phục đỉnh Fansipan 3.143m.",
          "Chiều: Ngắm hoàng hôn tại cổng trời đèo Ô Quy Hồ.",
        ],
      },
    ],
  },
  {
    id: "ninh-binh",
    slug: "ninh-binh",
    name: "Ninh Bình – Tràng An & Hang Múa",
    province: "Ninh Bình",
    region: "bac",
    shortDescription:
      "“Vịnh Hạ Long trên cạn” với dòng sông Ngô Đồng uốn lượn qua núi đá vôi và cánh đồng lúa chín Tam Cốc.",
    description:
      "Ninh Bình sở hữu quần thể danh thắng Tràng An – Di sản kép Văn hóa và Thiên nhiên Thế giới. Ngồi thuyền nan lướt nhẹ qua các hang động xuyên thủy và leo 500 bậc đá Hang Múa sẽ mang đến khung cảnh đẹp như tranh thủy mặc.",
    image: "/images/hero-vietnam.jpg",
    gallery: ["/images/hero-vietnam.jpg", "/images/mien-bac.jpg"],
    videoEmbedUrl: "https://www.youtube.com/embed/6S3y4e8W5cE",
    soundLabel: "Nhịp mái chèo êm đềm Tràng An",
    bestTime: "Tháng 5 – Tháng 6 (Mùa lúa chín vàng)",
    budgetPerDay: "650.000 – 1.100.000đ",
    rating: 4.9,
    highlights: [
      "Quần thể danh thắng Tràng An",
      "Đỉnh Ngọa Long – Hang Múa",
      "Tam Cốc – Bích Động",
      "Cố đô Hoa Lư & Chùa Bái Đính",
    ],
    specialties: ["Cơm cháy Ninh Bình", "Thịt dê núi", "Gỏi cá nhệch", "Miến lươn"],
    itinerary: [
      {
        day: "Ngày 1",
        title: "Sông nước Tràng An & Đỉnh Hang Múa",
        activities: [
          "Sáng: Ngồi thuyền tham quan tuyến Tràng An xuyên qua 9 hang động.",
          "Trưa: Thưởng thức đặc sản thịt dê núi và cơm cháy.",
          "Chiều: Leo đỉnh Hang Múa ngắm toàn cảnh cánh đồng Tam Cốc lúc hoàng hôn.",
        ],
      },
      {
        day: "Ngày 2",
        title: "Dấu tích Cố đô Hoa Lư",
        activities: [
          "Sáng: Viếng đền Vua Đinh – Vua Lê tại Cố đô Hoa Lư.",
          "Chiều: Đạp xe qua làng quê yên bình và thăm Chùa Bích Động.",
        ],
      },
    ],
  },
  {
    id: "hoi-an",
    slug: "hoi-an",
    name: "Phố cổ Hội An",
    province: "Quảng Nam",
    region: "trung",
    shortDescription:
      "Đô thị cổ di sản thế giới rực rỡ ánh đèn lồng bên dòng sông Hoài thơ mộng và những mái ngói rêu phong.",
    description:
      "Hội An giữ trọn vẻ đẹp trầm mặc của thương cảng sầm uất thế kỷ XVI–XVII với những ngôi nhà tường vàng, giàn hoa giấy và hàng nghìn chiếc đèn lồng thắp sáng mỗi đêm. Một nơi lý tưởng để sống chậm và tận hưởng văn hóa miền Trung.",
    image: "/images/mien-trung.jpg",
    gallery: ["/images/mien-trung.jpg", "/images/hero-vietnam.jpg"],
    videoEmbedUrl: "https://www.youtube.com/embed/9hQ8gH6d5qE",
    soundLabel: "Đêm đèn lồng êm đềm sông Hoài",
    bestTime: "Tháng 2 – Tháng 8 (Nắng đẹp, ít mưa)",
    budgetPerDay: "700.000 – 1.300.000đ",
    rating: 4.9,
    highlights: [
      "Chùa Cầu – Biểu tượng phố cổ",
      "Thả hoa đăng trên sông Hoài",
      "Rừng dừa Bảy Mẫu",
      "Biển An Bàng & Cù Lao Chàm",
    ],
    specialties: ["Cao lầu Hội An", "Mì Quảng", "Bánh mì Phượng", "Nước Mót thảo mộc"],
    itinerary: [
      {
        day: "Ngày 1",
        title: "Lạc bước giữa phố cổ tường vàng",
        activities: [
          "Sáng: Dạo bộ thăm Chùa Cầu, Hội quán Phúc Kiến và Nhà cổ Tấn Ký.",
          "Trưa: Ăn Cao lầu và uống nước Mót Hội An.",
          "Tối: Đi thuyền thả đèn hoa đăng trên sông Hoài và ngắm chợ đêm đèn lồng.",
        ],
      },
      {
        day: "Ngày 2",
        title: "Rừng dừa Bảy Mẫu & Biển An Bàng",
        activities: [
          "Sáng: Trải nghiệm thuyền thúng tại Rừng dừa Bảy Mẫu.",
          "Chiều: Thư giãn tắm biển An Bàng và thưởng thức hải sản ven biển.",
        ],
      },
    ],
  },
  {
    id: "da-nang",
    slug: "da-nang",
    name: "Đà Nẵng – Thành phố đáng sống",
    province: "Đà Nẵng",
    region: "trung",
    shortDescription:
      "Thành phố biển năng động nổi tiếng với Cầu Vàng Bà Nà Hills, bãi biển Mỹ Khê và những cây cầu rực rỡ.",
    description:
      "Đà Nẵng kết hợp hài hòa giữa biển xanh cát trắng, núi non bán đảo Sơn Trà và kiến trúc hiện đại. Từ Cầu Vàng nằm trên mây đến khoảnh khắc Cầu Rồng phun lửa cuối tuần, Đà Nẵng luôn tràn đầy sức sống.",
    image: "/images/mien-trung.jpg",
    gallery: ["/images/mien-trung.jpg", "/images/hero-vietnam.jpg"],
    videoEmbedUrl: "https://www.youtube.com/embed/g_rW5m7jG9k",
    soundLabel: "Gió biển Mỹ Khê & nắng miền Trung",
    bestTime: "Tháng 3 – Tháng 8",
    budgetPerDay: "900.000 – 1.800.000đ",
    rating: 4.8,
    highlights: [
      "Cầu Vàng – Sun World Bà Nà Hills",
      "Bãi biển Mỹ Khê quyến rũ nhất hành tinh",
      "Bán đảo Sơn Trà & Chùa Linh Ứng",
      "Cầu Rồng & Danh thắng Ngũ Hành Sơn",
    ],
    specialties: ["Bánh tráng cuốn thịt heo", "Mì Quảng ếch", "Bún chả cá", "Hải sản tươi sống"],
    itinerary: [
      {
        day: "Ngày 1",
        title: "Chạm mây Cầu Vàng & Phố biển về đêm",
        activities: [
          "Sáng – Chiều: Đi cáp treo lên Bà Nà Hills, check-in Cầu Vàng và Làng Pháp.",
          "Tối: Dạo bờ sông Hàn, ngắm Cầu Rồng và thưởng thức bánh tráng cuốn thịt heo.",
        ],
      },
      {
        day: "Ngày 2",
        title: "Biển Mỹ Khê & Bán đảo Sơn Trà",
        activities: [
          "Sáng: Đón bình minh và tắm biển Mỹ Khê.",
          "Chiều: Viếng Chùa Linh Ứng Sơn Trà, ngắm toàn cảnh thành phố từ đỉnh Bàn Cờ.",
        ],
      },
    ],
  },
  {
    id: "da-lat",
    slug: "da-lat",
    name: "Đà Lạt – Xứ sở ngàn hoa",
    province: "Lâm Đồng",
    region: "trung",
    shortDescription:
      "Cao nguyên mộng mơ với rừng thông vi vu, khí hậu mát lành quanh năm, những quán cà phê săn mây và sắc hoa rực rỡ.",
    description:
      "Đà Lạt là điểm hẹn lãng mạn bậc nhất Việt Nam. Buổi sáng săn mây Cầu Đất, buổi chiều thong dong bên Hồ Xuân Hương và buổi tối thưởng thức bánh tráng nướng giữa sương mù luôn khiến du khách muốn quay lại nhiều lần.",
    image: "/images/mien-trung.jpg",
    gallery: ["/images/mien-trung.jpg", "/images/mien-bac.jpg"],
    videoEmbedUrl: "https://www.youtube.com/embed/4J4r8Q7k9bY",
    soundLabel: "Rừng thông reo trong sương sớm",
    bestTime: "Tháng 11 – Tháng 4 (Mùa hoa dã quỳ & mai anh đào)",
    budgetPerDay: "750.000 – 1.400.000đ",
    rating: 4.9,
    highlights: [
      "Hồ Xuân Hương & Quảng trường Lâm Viên",
      "Đồi chè Cầu Đất săn mây",
      "Thác Datanla & Hồ Tuyền Lâm",
      "Ga Đà Lạt cổ & Chợ đêm Đà Lạt",
    ],
    specialties: ["Lẩu gà lá é", "Bánh căn Đà Lạt", "Bánh ướt lòng gà", "Sữa đậu nành nóng"],
    itinerary: [
      {
        day: "Ngày 1",
        title: "Săn mây & Chill giữa rừng thông",
        activities: [
          "Sáng sớm: Săn mây tại Đồi chè Cầu Đất và uống cà phê ngắm thung lũng.",
          "Trưa: Ăn lẩu gà lá é nóng hổi.",
          "Chiều: Tham quan Hồ Tuyền Lâm và Thiền viện Trúc Lâm.",
          "Tối: Dạo chợ đêm Đà Lạt, ăn bánh tráng nướng và uống sữa đậu nành.",
        ],
      },
      {
        day: "Ngày 2",
        title: "Kiến trúc cổ & Vườn hoa cao nguyên",
        activities: [
          "Sáng: Check-in Ga Đà Lạt, Dinh Bảo Đại và các quán cà phê view đồi.",
          "Chiều: Dạo quanh Hồ Xuân Hương và mua đặc sản dâu tây, mứt Đà Lạt.",
        ],
      },
    ],
  },
  {
    id: "can-tho",
    slug: "can-tho",
    name: "Cần Thơ – Chợ nổi Cái Răng",
    province: "Cần Thơ",
    region: "nam",
    shortDescription:
      "Trái tim miền Tây sông nước với chợ nổi Cái Răng nhộn nhịp lúc bình minh và những vườn trái cây trĩu quả.",
    description:
      "Đến Cần Thơ, bạn sẽ cảm nhận trọn vẹn sự hào sảng và mến khách của người dân Nam Bộ. Ngồi ghe xuôi dòng sông Hậu từ sáng sớm, thưởng thức tô hủ tiếu bồng bềnh trên sóng nước và ghé thăm vườn trái cây miệt vườn là trải nghiệm đậm chất Việt Nam.",
    image: "/images/mien-nam.jpg",
    gallery: ["/images/mien-nam.jpg", "/images/hero-vietnam.jpg"],
    videoEmbedUrl: "https://www.youtube.com/embed/x5hQ8kR2m9U",
    soundLabel: "Giai điệu Đờn ca tài tử sông Hậu",
    bestTime: "Tháng 5 – Tháng 8 (Mùa trái cây chín rộ) & Tháng 12 – Tháng 4",
    budgetPerDay: "600.000 – 1.000.000đ",
    rating: 4.8,
    highlights: [
      "Chợ nổi Cái Răng lúc bình minh",
      "Bến Ninh Kiều về đêm",
      "Nhà cổ Bình Thủy",
      "Vườn trái cây Phong Điền & Cồn Sơn",
    ],
    specialties: ["Lẩu mắm miền Tây", "Bánh xèo củ hủ dừa", "Hủ tiếu chợ nổi", "Bánh cống"],
    itinerary: [
      {
        day: "Ngày 1",
        title: "Bình minh trên Chợ nổi Cái Răng",
        activities: [
          "5h30 sáng: Lên thuyền tham quan Chợ nổi Cái Răng, ăn sáng hủ tiếu & uống cà phê trên ghe.",
          "Trưa: Thăm lò hủ tiếu truyền thống và vườn trái cây miệt vườn.",
          "Tối: Dạo Bến Ninh Kiều, đi du thuyền nghe Đờn ca tài tử.",
        ],
      },
      {
        day: "Ngày 2",
        title: "Cồn Sơn & Nhà cổ Bình Thủy",
        activities: [
          "Sáng: Tham quan Nhà cổ Bình Thủy hơn 150 năm tuổi.",
          "Chiều: Khám phá du lịch cộng đồng Cồn Sơn và thưởng thức bánh dân gian Nam Bộ.",
        ],
      },
    ],
  },
  {
    id: "phu-quoc",
    slug: "phu-quoc",
    name: "Đảo Ngọc Phú Quốc",
    province: "Kiên Giang",
    region: "nam",
    shortDescription:
      "Thiên đường biển đảo nhiệt đới với bãi cát trắng mịn, làn nước xanh trong vắt và hoàng hôn rực rỡ bậc nhất.",
    description:
      "Phú Quốc chinh phục du khách bằng vẻ đẹp hoang sơ của Bãi Sao, tour lặn ngắm san hô tại quần đảo An Thới, cáp treo vượt biển dài nhất thế giới ra Hòn Thơm và những bữa tiệc hải sản tươi ngon bên bờ biển.",
    image: "/images/mien-nam.jpg",
    gallery: ["/images/mien-nam.jpg", "/images/hero-vietnam.jpg"],
    videoEmbedUrl: "https://www.youtube.com/embed/z3vX2p1kL7w",
    soundLabel: "Sóng biển nhiệt đới & gió dừa đảo Ngọc",
    bestTime: "Tháng 11 – Tháng 4 (Mùa khô, biển êm trong xanh)",
    budgetPerDay: "1.100.000 – 2.200.000đ",
    rating: 4.9,
    highlights: [
      "Cáp treo Hòn Thơm vượt biển",
      "Bãi Sao & Bãi Khem cát trắng mịn",
      "Ngắm hoàng hôn tại Thị trấn Hoàng Hôn",
      "Làng chài Hàm Ninh & Chợ đêm Phú Quốc",
    ],
    specialties: ["Bún quậy Kiến Xây", "Gỏi cá trích", "Ghẹ Hàm Ninh", "Nước mắm Phú Quốc"],
    itinerary: [
      {
        day: "Ngày 1",
        title: "Khám phá Nam Đảo & Hoàng hôn rực rỡ",
        activities: [
          "Sáng: Đi cáp treo vượt biển ra đảo Hòn Thơm và tắm biển.",
          "Trưa: Ăn hải sản tươi sống và gỏi cá trích.",
          "Chiều tối: Check-in Cầu Hôn (Kiss Bridge), ngắm hoàng hôn và dạo chợ đêm.",
        ],
      },
      {
        day: "Ngày 2",
        title: "Bãi Sao cát trắng & Làng chài Hàm Ninh",
        activities: [
          "Sáng: Thư giãn tắm biển tại Bãi Sao và tham quan nhà thùng nước mắm.",
          "Chiều: Ghé Làng chài Hàm Ninh ăn ghẹ hấp và mua tiêu Phú Quốc làm quà.",
        ],
      },
    ],
  },
];

export const SEED_REVIEWS: Review[] = [
  {
    id: "rev-1",
    destinationId: "vinh-ha-long",
    author: "Minh Anh",
    rating: 5,
    comment: "Cảnh vịnh lúc bình minh đẹp ngoài sức tưởng tượng, chèo kayak xuyên Hang Luồn cực kỳ thích!",
    createdAt: "2026-11-18T08:30:00.000Z",
  },
  {
    id: "rev-2",
    destinationId: "hoi-an",
    author: "Quốc Bảo",
    rating: 5,
    comment: "Buổi tối phố cổ lên đèn lung linh lắm, cao lầu và nước Mót nhất định phải thử khi ghé Hội An.",
    createdAt: "2026-11-22T14:15:00.000Z",
  },
  {
    id: "rev-3",
    destinationId: "can-tho",
    author: "Thảo Vy",
    rating: 5,
    comment: "Đi chợ nổi Cái Răng từ 5h30 sáng, ăn tô hủ tiếu nóng hổi trên ghe mà thấy thương miền Tây quá!",
    createdAt: "2026-11-25T06:45:00.000Z",
  },
];
