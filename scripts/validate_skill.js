#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "172",
  "slug": "mkt-referral-viral-loop-design",
  "title": "Thiết kế cơ chế giới thiệu bạn bè (Referral) và vòng lặp lan truyền",
  "description": "Xây dựng chương trình Tiếp thị truyền miệng (Referral Program) và Vòng lặp lan truyền (Viral Loop) với cơ cấu phần thưởng hai chiều, thông điệp chia sẻ dễ dàng và cơ chế chống gian lận giúp giảm chi phí thu hút khách hàng mới (CAC).",
  "category": "SEO, Nội dung, Social & Thương hiệu",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Sản phẩm, Giá trị đơn & Biên lợi nhuận",
      "detail": "Giá trị đơn hàng trung bình (AOV), biên lợi nhuận gộp và chi phí thu hút 1 khách hàng mới hiện tại (CAC)."
    },
    {
      "field": "Tệp khách hàng hiện tại",
      "detail": "Số lượng khách hàng đang hoạt động, kênh liên lạc chính (Zalo, App, Email, Tại quầy)."
    },
    {
      "field": "Cơ chế ghi nhận (Tracking)",
      "detail": "Mã giới thiệu (Referral Code), Link cá nhân hóa, hay đọc SĐT người giới thiệu khi đặt hàng."
    },
    {
      "field": "Hình thức phần thưởng dự kiến",
      "detail": "Voucher giảm giá, quà tặng vật lý, gia hạn gói dịch vụ hay điểm tích lũy đổi quà."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Tính toán Ngân sách thưởng và Chọn mô hình Phần thưởng 2 chiều",
      "actions": [
        "Xác định mức thưởng tối đa dựa trên CAC hiện tại (ví dụ: tổng quà cho cả người giới thiệu + người mới <= 50-70% CAC quảng cáo).",
        "Thiết kế Phần thưởng 2 chiều (Double-Sided Incentive): Người giới thiệu nhận lợi ích (tiền mặt/voucher/tháng sử dụng) VÀ Người được giới thiệu cũng nhận ưu đãi đặc biệt để không cảm thấy bị 'lợi dụng'."
      ]
    },
    {
      "stepTitle": "Chọn Thời điểm vàng kích hoạt lời mời (Aha! Moment)",
      "actions": [
        "Đặt lời mời giới thiệu ngay sau khoảnh khắc khách hàng hài lòng nhất: vừa nhận hàng ưng ý, vừa đánh giá 5 sao, hoặc vừa hoàn thành một cột mốc kết quả.",
        "Tránh mời giới thiệu khi khách mới đăng ký chưa trải nghiệm sản phẩm."
      ]
    },
    {
      "stepTitle": "Thiết kế Luồng chia sẻ 1-Chạm và Bộ tin nhắn soạn sẵn",
      "actions": [
        "Giảm tối đa thao tác: 1 nút bấm sao chép link/mã hoặc chia sẻ thẳng qua Zalo/Messenger.",
        "Soạn sẵn mẫu tin nhắn tự nhiên dưới góc nhìn người chia sẻ (không giống văn quảng cáo của hãng) để khách chỉ việc bấm gửi cho bạn."
      ]
    },
    {
      "stepTitle": "Thiết lập Cơ chế chống gian lận và Tuân thủ pháp lý",
      "actions": [
        "Quy định điều kiện nhận thưởng rõ ràng: Chỉ trả thưởng cho người giới thiệu sau khi người mới hoàn tất thanh toán đơn hàng đầu tiên (không hủy/hoàn) và khác thiết bị/SĐT/địa chỉ giao hàng.",
        "Giới hạn 1 tầng trực tiếp (A giới thiệu B) để minh bạch, tuyệt đối không biến tướng thành mô hình đa cấp trái phép."
      ]
    },
    {
      "stepTitle": "Truyền thông chương trình và Đo lường Hệ số K (Viral Coefficient)",
      "actions": [
        "Truyền thông đồng bộ qua Email, Zalo, Thiệp trong hộp hàng và Banner trên website.",
        "Theo dõi: Tỷ lệ khách tham gia mời, Tỷ lệ bạn bè chuyển đổi và Hệ số lan truyền K."
      ]
    }
  ],
  "rules": [
    "Công thức Hệ số Lan truyền (Viral Coefficient K): K = (Số lời mời trung bình mỗi khách gửi đi) x (Tỷ lệ chuyển đổi thành công của lời mời).",
    "Quy tắc An toàn Tài chính Referral: Tổng chi phí quà tặng (Người mời + Người mới) < CAC mục tiêu và chỉ giải ngân sau khi đơn hàng mới đã giao thành công/hết thời hạn hoàn trả.",
    "Quy tắc Pháp lý 1 Tầng: Chương trình Referral hợp pháp chỉ thưởng 1 cấp trực tiếp trên giao dịch hàng hóa/dịch vụ thực tế, không thưởng theo cấp bậc hệ thống."
  ],
  "pitfalls": [
    "Chỉ thưởng cho người giới thiệu mà không có quà cho người được giới thiệu khiến người giới thiệu ngại ngùng không dám gửi link.",
    "Trả thưởng ngay khi bạn bè mới chỉ tạo tài khoản miễn phí dẫn đến bị đội ngũ săn thưởng (Cheaters) tạo hàng loạt nick ảo trục lợi.",
    "Thủ tục nhận thưởng rườm rà bắt điền nhiều biểu mẫu khiến khách hàng bỏ cuộc giữa chừng."
  ],
  "checklist": [
    "Bản thiết kế Cơ cấu phần thưởng 2 chiều và Bài toán chi phí so với CAC.",
    "Luồng trải nghiệm người dùng (User Flow) từ lúc thấy lời mời đến lúc nhận thưởng.",
    "Bộ mẫu thông điệp (Banner thông báo, Tin nhắn soạn sẵn gửi bạn bè, Tin nhắn báo nhận quà).",
    "Bộ điều khoản thể lệ (Terms & Conditions) ngắn gọn, chống gian lận và đúng pháp luật."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
