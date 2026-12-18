# Thiết kế cơ chế giới thiệu bạn bè (Referral) và vòng lặp lan truyền

> **Nhóm chuyên môn:** SEO, Nội dung, Social & Thương hiệu | **Kho độc lập:** `vbc-official/mkt-referral-viral-loop-design` | **Giấy phép:** MIT

Xây dựng chương trình Tiếp thị truyền miệng (Referral Program) và Vòng lặp lan truyền (Viral Loop) với cơ cấu phần thưởng hai chiều, thông điệp chia sẻ dễ dàng và cơ chế chống gian lận giúp giảm chi phí thu hút khách hàng mới (CAC).

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Thiết kế cơ chế giới thiệu bạn bè (Referral) và vòng lặp lan truyền** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Chi phí quảng cáo (CPA/CAC) tăng cao, doanh nghiệp muốn biến khách hàng hài lòng thành kênh mang về khách hàng mới.
- Sản phẩm/dịch vụ có mức độ hài lòng tốt (NPS cao) nhưng khách hàng ít tự động giới thiệu vì không có lý do hoặc thiếu công cụ.
- Cần thiết kế chiến dịch 'Giới thiệu bạn bè - Nhận quà đôi' cho ứng dụng, khóa học, spa, phòng khám hoặc cửa hàng bán lẻ.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `mkt-referral-viral-loop-design` để thực hiện: Thiết kế cơ chế giới thiệu bạn bè (Referral) và vòng lặp lan truyền."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Thiết kế cơ chế giới thiệu bạn bè (Referral) và vòng lặp lan truyền."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Thiết kế cơ chế giới thiệu bạn bè (Referral) và vòng lặp lan truyền."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Thương mại 2005 và Nghị định 81/2018/NĐ-CP (sửa đổi bởi NĐ 128/2024/NĐ-CP) về khuyến mại, tặng thưởng và thông báo khuyến mại khi cần thiết.
- Nghị định 40/2018/NĐ-CP về quản lý hoạt động kinh doanh theo phương thức đa cấp (lưu ý thiết kế Referral 1 tầng trực tiếp, thưởng trên đơn hàng thật hoặc giá trị sử dụng, tuyệt đối không trả thưởng nhiều tầng theo tiền đóng đầu vào).
- Luật Bảo vệ dữ liệu cá nhân (khách được giới thiệu tự nguyện nhập thông tin hoặc bấm link chia sẻ).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Sản phẩm, Giá trị đơn & Biên lợi nhuận** | Giá trị đơn hàng trung bình (AOV), biên lợi nhuận gộp và chi phí thu hút 1 khách hàng mới hiện tại (CAC). |
| **Tệp khách hàng hiện tại** | Số lượng khách hàng đang hoạt động, kênh liên lạc chính (Zalo, App, Email, Tại quầy). |
| **Cơ chế ghi nhận (Tracking)** | Mã giới thiệu (Referral Code), Link cá nhân hóa, hay đọc SĐT người giới thiệu khi đặt hàng. |
| **Hình thức phần thưởng dự kiến** | Voucher giảm giá, quà tặng vật lý, gia hạn gói dịch vụ hay điểm tích lũy đổi quà. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Sản phẩm, Giá trị đơn & Biên lợi nhuận": "<Giá trị đơn hàng trung bình (AOV), biên lợi nhuậ>",
  "Tệp khách hàng hiện tại": "<Số lượng khách hàng đang hoạt động, kênh liên lạ>",
  "Cơ chế ghi nhận (Tracking)": "<Mã giới thiệu (Referral Code), Link cá nhân hóa,>",
  "Hình thức phần thưởng dự kiến": "<Voucher giảm giá, quà tặng vật lý, gia hạn gói d>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Tính toán Ngân sách thưởng và Chọn mô hình Phần thưởng 2 chiều
  - Xác định mức thưởng tối đa dựa trên CAC hiện tại (ví dụ: tổng quà cho cả người giới thiệu + người mới <= 50-70% CAC quảng cáo).
  - Thiết kế Phần thưởng 2 chiều (Double-Sided Incentive): Người giới thiệu nhận lợi ích (tiền mặt/voucher/tháng sử dụng) VÀ Người được giới thiệu cũng nhận ưu đãi đặc biệt để không cảm thấy bị 'lợi dụng'.

### Bước 2: Chọn Thời điểm vàng kích hoạt lời mời (Aha! Moment)
  - Đặt lời mời giới thiệu ngay sau khoảnh khắc khách hàng hài lòng nhất: vừa nhận hàng ưng ý, vừa đánh giá 5 sao, hoặc vừa hoàn thành một cột mốc kết quả.
  - Tránh mời giới thiệu khi khách mới đăng ký chưa trải nghiệm sản phẩm.

### Bước 3: Thiết kế Luồng chia sẻ 1-Chạm và Bộ tin nhắn soạn sẵn
  - Giảm tối đa thao tác: 1 nút bấm sao chép link/mã hoặc chia sẻ thẳng qua Zalo/Messenger.
  - Soạn sẵn mẫu tin nhắn tự nhiên dưới góc nhìn người chia sẻ (không giống văn quảng cáo của hãng) để khách chỉ việc bấm gửi cho bạn.

### Bước 4: Thiết lập Cơ chế chống gian lận và Tuân thủ pháp lý
  - Quy định điều kiện nhận thưởng rõ ràng: Chỉ trả thưởng cho người giới thiệu sau khi người mới hoàn tất thanh toán đơn hàng đầu tiên (không hủy/hoàn) và khác thiết bị/SĐT/địa chỉ giao hàng.
  - Giới hạn 1 tầng trực tiếp (A giới thiệu B) để minh bạch, tuyệt đối không biến tướng thành mô hình đa cấp trái phép.

### Bước 5: Truyền thông chương trình và Đo lường Hệ số K (Viral Coefficient)
  - Truyền thông đồng bộ qua Email, Zalo, Thiệp trong hộp hàng và Banner trên website.
  - Theo dõi: Tỷ lệ khách tham gia mời, Tỷ lệ bạn bè chuyển đổi và Hệ số lan truyền K.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Công thức Hệ số Lan truyền (Viral Coefficient K): K = (Số lời mời trung bình mỗi khách gửi đi) x (Tỷ lệ chuyển đổi thành công của lời mời).
- Quy tắc An toàn Tài chính Referral: Tổng chi phí quà tặng (Người mời + Người mới) < CAC mục tiêu và chỉ giải ngân sau khi đơn hàng mới đã giao thành công/hết thời hạn hoàn trả.
- Quy tắc Pháp lý 1 Tầng: Chương trình Referral hợp pháp chỉ thưởng 1 cấp trực tiếp trên giao dịch hàng hóa/dịch vụ thực tế, không thưởng theo cấp bậc hệ thống.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Chỉ thưởng cho người giới thiệu mà không có quà cho người được giới thiệu khiến người giới thiệu ngại ngùng không dám gửi link.
- [!] Trả thưởng ngay khi bạn bè mới chỉ tạo tài khoản miễn phí dẫn đến bị đội ngũ săn thưởng (Cheaters) tạo hàng loạt nick ảo trục lợi.
- [!] Thủ tục nhận thưởng rườm rà bắt điền nhiều biểu mẫu khiến khách hàng bỏ cuộc giữa chừng.

### Checklist đầu ra bắt buộc
- [ ] Bản thiết kế Cơ cấu phần thưởng 2 chiều và Bài toán chi phí so với CAC.
- [ ] Luồng trải nghiệm người dùng (User Flow) từ lúc thấy lời mời đến lúc nhận thưởng.
- [ ] Bộ mẫu thông điệp (Banner thông báo, Tin nhắn soạn sẵn gửi bạn bè, Tin nhắn báo nhận quà).
- [ ] Bộ điều khoản thể lệ (Terms & Conditions) ngắn gọn, chống gian lận và đúng pháp luật.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/mkt-referral-viral-loop-design.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\mkt-referral-viral-loop-design` (Windows) hoặc `~/.gemini/config/plugins/mkt-referral-viral-loop-design` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/mkt-referral-viral-loop-design/` vào `.agents/skills/mkt-referral-viral-loop-design` hoặc `.claude/skills/mkt-referral-viral-loop-design`.

### Cấu trúc tệp trong Repository
```text
mkt-referral-viral-loop-design/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/mkt-referral-viral-loop-design/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
