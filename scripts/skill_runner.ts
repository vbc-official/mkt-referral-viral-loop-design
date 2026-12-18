import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
