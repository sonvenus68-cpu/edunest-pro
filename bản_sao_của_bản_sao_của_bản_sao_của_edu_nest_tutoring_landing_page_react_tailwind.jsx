import React from "react";

export default function EduNestLanding() {
  const address = "SA1+TC1, Vinhomes Smartcity, phường Tây Mỗ, TP Hà Nội";
  const hotline = "0903.255520";
  const logoUrl = "https://i.imgur.com/zRM8bXW.jpg";

  const cards = [
    {
      title: "Tiếng Anh",
      color: "border-sky-500",
      image: "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1200&auto=format&fit=crop",
      bullets: [
        "Giao tiếp – phát âm – phản xạ",
        "Cambridge Starters → Flyers → KET/PET",
        "IELTS Junior nền tảng. Giáo viên bản ngữ",
      ],
    },
    {
      title: "Toán",
      color: "border-sky-500",
      image:
        "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=1200&auto=format&fit=crop",
      bullets: [
        "Bám sát SGK + mở rộng nâng cao (Hệ Cambridge/Chuẩn BGD)",
        "Toán tư duy – giải quyết vấn đề",
        "Toán tiếng Anh (Math in English),",
      ],
    },
    {
      title: "Tiếng Việt",
      color: "border-sky-500",
      image:
        "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop",
      bullets: [
        "Củng cố ngữ pháp – chính tả",
        "Đọc hiểu chuyên sâu theo SGK Bộ GD&ĐT",
        "Viết văn sáng tạo",
      ],
    },
  ];

  const pricing = [
    {
      title: "Gói Cơ Bản",
      price: "1.000.000đ/tháng",
      detail: "2 buổi/tuần (60–75') - Nhóm 10–15 học viên",
      desc: "50% giáo viên bản ngữ. Hệ Cambridge/Hệ chuẩn BGD"
    },
    {
      title: "Gói Nâng Cao",
      price: "1.500.000đ/tháng",
      detail: "(2–3) buổi/tuần (75') - Nhóm 6–9 học viên",
      desc: "100% giáo viên bản ngữ. Hệ Cambridge"
    },
    {
      title: "Gói Kèm Nhóm",
      price: "2.500.000đ/tháng",
      detail: "2 buổi/tuần (75') - 3–5 học viên",
      desc: "Giáo viên bản ngữ hoặc song ngữ. Lộ trình cá nhân hoá"
    },
    {
      title: "Toán – Gói Cơ Bản",
      price: "1.000.000đ/tháng",
      detail: "2 buổi/tuần (60–75') - Nhóm 10–15 học viên",
      desc: "Bám sát SGK + tư duy logic. Hệ Cambridge/Hệ chuẩn BGD"
    },
    {
      title: "Toán – Gói Nâng Cao",
      price: "1.500.000đ/tháng",
      detail: "(2–3) buổi/tuần (75') - Nhóm 6–9 học viên",
      desc: "Toán tư duy nâng cao. Hệ Cambridge/Hệ chuẩn BGD. 100% giáo viên chuyên môn cao"
    },
    {
      title: "Toán – Gói Kèm Nhóm",
      price: "2.500.000đ/tháng",
      detail: "2 buổi/tuần (75') - 3–5 học viên",
      desc: "Chương trình cá nhân hoá. Giáo viên chọn lọc riêng"
    },
    {
      title: "Tiếng Việt – Gói Cơ Bản",
      price: "1.000.000đ/tháng",
      detail: "2 buổi/tuần (60–75') - Nhóm 10–15 học viên",
      desc: "Bám sát SGK. Củng cố chính tả, ngữ pháp, đọc hiểu"
    },
    {
      title: "Tiếng Việt – Gói Nâng Cao",
      price: "1.500.000đ/tháng",
      detail: "(2–3) buổi/tuần (75') - Nhóm 6–9 học viên",
      desc: "Viết văn sáng tạo – Tập trung ôn thi học sinh giỏi"
    },
    {
      title: "Tiếng Việt – Gói Kèm Nhóm",
      price: "2.500.000đ/tháng",
      detail: "2 buổi/tuần (75') - 3–5 học viên",
      desc: "Lộ trình cá nhân hoá theo năng lực từng học sinh"
    },
    {
      title: "Mix Toán – Tiếng Anh",
      price: "1.000.000đ/tháng",
      detail: "2 buổi/tuần (60–75') - Nhóm 8–15 học viên",
      desc: "Hệ Cambridge/Hệ chuẩn BGD"
    },
    {
      title: "Mix Toán – Tiếng Việt",
      price: "1.000.000đ/tháng",
      detail: "2 buổi/tuần (60–75') - Nhóm 8–15 học viên",
      desc: "Hệ Cambridge/Hệ chuẩn BGD"
    },
    {
      title: "Mix Tiếng Anh – Tiếng Việt",
      price: "1.000.000đ/tháng",
      detail: "2 buổi/tuần (60–75') - Nhóm 8–15 học viên",
      desc: "Hệ Cambridge/Hệ chuẩn BGD"
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Top bar with contact */}
      <div className="text-sm bg-sky-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col sm:flex-row gap-1 sm:gap-6 items-center justify-center sm:justify-between">
          <div>📍 {address}</div>
          <div>📞 Hotline: <a className="underline hover:text-yellow-200" href={`tel:${hotline}`}>{hotline}</a></div>
          <div>🌐 www.edunest.pro</div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative h-[60vh] bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1600&auto=format&fit=crop')` }}>
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative text-center text-white z-10 px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Hệ thống giáo dục Edunest.pro</h1>
          <p className="text-xl md:text-2xl mb-6 italic">"Nâng cánh ước mơ" - Lộ trình cá nhân hoá • Báo cáo tiến bộ định kỳ</p>
          <a
            href={`tel:${hotline}`}
            className="inline-block bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-2 px-6 rounded-full transition"
          >
            Đăng ký ngay
          </a>
        </div>
      </div>

      {/* Subject Cards */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`border-l-8 ${card.color} rounded shadow p-6 bg-white`}
          >
            <img src={card.image} alt={card.title} className="rounded mb-4 w-full h-40 object-cover" />
            <h3 className="text-2xl font-semibold mb-2">{card.title}</h3>
            <ul className="list-disc list-inside space-y-1">
              {card.bullets.map((text, i) => (
                <li key={i}>{text}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Pricing Section */}
      <div className="bg-gray-100 py-12">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Học phí tham khảo</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricing.map((plan, index) => (
              <div key={index} className="bg-white p-6 rounded shadow text-center border-t-4 border-sky-500">
                <h3 className="text-xl font-semibold mb-2">{plan.title}</h3>
                <p className="text-2xl font-bold text-sky-600 mb-2">{plan.price}</p>
                <p className="text-sm mb-1">{plan.detail}</p>
                <p className="text-sm text-gray-600 italic">{plan.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Liên hệ</h2>
          <p className="mb-2">Địa chỉ: {address}</p>
          <p className="mb-2">Hotline: <a href={`tel:${hotline}`} className="underline text-sky-600">{hotline}</a></p>
          <p className="mb-2">Email: contact@edunest.pro</p>
          <p className="mb-6">Website: www.edunest.pro</p>
          <div className="flex justify-center gap-6">
            <a href="https://zalo.me/0903255520" target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
              <img src="https://upload.wikimedia.org/wikipedia/commons/9/91/Icon_of_Zalo.svg" alt="Zalo" className="w-10 h-10" />
            </a>
            <a href="https://m.me/edunest" target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/be/Facebook_Messenger_logo_2020.svg" alt="Messenger" className="w-10 h-10" />
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-sky-700 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm">
          <p>© 2025 Edunest.pro - Hệ thống hỗ trợ giáo dục nâng cao</p>
        </div>
      </footer>
    </div>
  );
}
