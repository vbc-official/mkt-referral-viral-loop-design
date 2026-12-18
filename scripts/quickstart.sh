#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="172"
SKILL_SLUG="mkt-referral-viral-loop-design"
REPO_URL="https://github.com/vbc-official/mkt-referral-viral-loop-design.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Sản phẩm, Giá trị đơn & Biên lợi nhuận" "Giá trị đơn hàng trung bình (AOV), biên lợi nhuận gộp và chi phí thu hút 1 khách hàng mới hiện tại (CAC)."
  printf '  - %s: %s\n' "Tệp khách hàng hiện tại" "Số lượng khách hàng đang hoạt động, kênh liên lạc chính (Zalo, App, Email, Tại quầy)."
  printf '  - %s: %s\n' "Cơ chế ghi nhận (Tracking)" "Mã giới thiệu (Referral Code), Link cá nhân hóa, hay đọc SĐT người giới thiệu khi đặt hàng."
  printf '  - %s: %s\n' "Hình thức phần thưởng dự kiến" "Voucher giảm giá, quà tặng vật lý, gia hạn gói dịch vụ hay điểm tích lũy đổi quà."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bản thiết kế Cơ cấu phần thưởng 2 chiều và Bài toán chi phí so với CAC."
  printf '%s\n' "2. [ ] Luồng trải nghiệm người dùng (User Flow) từ lúc thấy lời mời đến lúc nhận thưởng."
  printf '%s\n' "3. [ ] Bộ mẫu thông điệp (Banner thông báo, Tin nhắn soạn sẵn gửi bạn bè, Tin nhắn báo nhận quà)."
  printf '%s\n' "4. [ ] Bộ điều khoản thể lệ (Terms & Conditions) ngắn gọn, chống gian lận và đúng pháp luật."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
