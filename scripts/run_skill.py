#!/usr/bin/env python3
"""Python runner and input validator for mkt-referral-viral-loop-design."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
