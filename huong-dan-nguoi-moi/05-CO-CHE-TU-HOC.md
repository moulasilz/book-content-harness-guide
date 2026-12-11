# 05 — Cơ Chế Tự Học Cốt Lõi: "Hãy Học Cách Làm" & "Xem Và Làm Theo"

Từ phiên bản **v2.1.0**, **Tự Học** là bộ não cốt lõi của `book-content-harness-v2`. Bạn càng đưa nhiều video mẫu đẹp, dự án CapCut ưng ý hay số liệu bán hàng thật cho hệ thống, AI càng hiểu đúng gu và làm mượt hơn ở các tập sau.

---

## 1. Khi Nào Hệ Thống Tự Học?

Có **2 thời điểm** hệ thống kích hoạt việc học:

1. **Khi bạn chủ động nhắn câu kích hoạt cho AI**, ví dụ:
   - *"Hãy học cách làm từ video này..."*
   - *"Xem và làm theo gu dựng của project CapCut này..."*
   - *"Rút kinh nghiệm từ bảng Douyin / báo cáo Ads này giúp tôi."*
   - *"Ghi nhớ quy tắc này cho các tập sau..."*
2. **Tự động tại các cột mốc thực chiến (Milestones):**
   - Sau khi xếp hạng Douyin ra video điểm cao (`Tier S / A`).
   - Sau khi một tập vượt qua kiểm định chất lượng cuối (`G5 PASS`) hoặc bị báo lỗi lặp lại ở `QC`.
   - Sau khi ghi nhận bài Ads thắng có đơn (`WIN`) hoặc chạm ngưỡng cắt lỗ `$3 / 0 đơn`.

---

## 2. Hệ Thống Học Cái Gì? (4 Loại Tri Thức Cốt Lõi)

| Nguồn bạn đưa vào | Hệ thống rút ra cái gì? | Tự động dùng ở đâu? |
| :--- | :--- | :--- |
| **1. Video `.mp4` bất kỳ** (`learn-video`) | Đo **DNA nhịp dựng**: tổng độ dài, tốc độ cắt trung bình (bao nhiêu giây đổi cảnh), số lần chuyển cảnh trong **5 giây đầu**, nhịp nhanh/vừa/chậm, âm lượng & khoảng lặng. | Đưa vào tóm tắt `LEARNING_BRIEF.md` để AI chia nhịp Hook khớp chuẩn gu video mẫu. |
| **2. Project CapCut có sẵn** (`learn-capcut`) | Đọc chỉ-đọc **Gu Dựng CapCut (`Style Blueprint`)**: font chữ chính, cỡ chữ, màu sắc, kiểu in đậm, độ to của giọng nói so với nhạc nền (dB), cấu trúc track. | **Tự động áp dụng ngay** khi chạy `capcut-build` cho các tập mới! |
| **3. Dữ liệu Research + Douyin + Ads + QC** (`learn-research`) | Tổng hợp **Playbook thực chiến**: Top câu Hook thắng trên Douyin (`Tier S/A`), điểm khác biệt đối thủ, bài Ads ra đơn và danh sách lỗi từng cắt lỗ/lỗi QC. | AI đọc trước khi viết kịch bản (`G1`) hoặc nhân bản biến thể Hook (`Gen2–Gen4`). |
| **4. Quy tắc riêng của bạn** (`learn-rule`) | Lưu nguyên tắc riêng (ví dụ gu hình ảnh, đối tượng người xem, cách xưng hô của thương hiệu). | Tự động nhắc AI tuân thủ trong mọi tập sau. |

---

## 3. Bộ Lọc "Có Nên Học Nội Dung Này Không?" (3 Mức An Toàn)

Không phải cái gì đưa vào AI cũng nhắm mắt học theo. Để tránh **"học nhầm rác hay lỗi hỏng"**, Harness chấm điểm mọi nguồn qua 3 mức đèn giao thông:

- **Đèn Xanh — `LEARN_NOW` (Nên học ngay):**
  Nguồn sạch, khung dọc chuẩn, âm thanh/phụ đề rõ ràng hoặc số liệu thắng rõ nét → Lưu vào kho tri thức và tự động áp dụng.
- **Đèn Vàng — `LEARN_WITH_CAUTION` (Học có chọn lọc):**
  Nguồn có ý tưởng hay nhưng chưa chuẩn hoàn toàn (ví dụ: video khung ngang 16:9, video câm không có tiếng, hoặc video Douyin mới ở mức trung bình) → Vẫn lưu nhưng gắn sẵn cảnh báo **những phần tuyệt đối không được copy** (ví dụ: *"chỉ học nhịp cắt cảnh, không giữ khung ngang"*).
- **Đèn Đỏ — `SKIP_DO_NOT_LEARN` (Từ chối — Không học):**
  Video lỗi/quá ngắn dưới 2 giây/đen hình hoặc câm hoàn toàn, project CapCut trống rỗng 0 đoạn, chưa có dữ liệu Research/Ads thật, hoặc quy tắc chứa từ khóa nhạy cảm thô dễ khóa tài khoản Ads → **Không lưu vào tri thức**, chỉ ghi lý do từ chối vào `skipped_log` để bạn kiểm tra lại.

---

## 4. Học Cho Riêng Cuốn Sách Hay Cho Toàn Hệ Thống?

- **Kho riêng của từng cuốn sách** (`<Thư mục sách>/learning/`): Dùng khi bạn muốn dạy AI gu riêng của một đầu sách cụ thể (ví dụ sách Toán dùng màu chữ/cỡ chữ khác sách Nuôi dạy con).
- **Kho chung toàn hệ thống** (`<Harness>/knowledge/`): Dùng cho các bí quyết cốt lõi áp dụng chung cho mọi đầu sách sau này. Khi chạy `learn-brief`, AI tự gộp cả 2 kho lại thành 1 bản tóm tắt duy nhất (`LEARNING_BRIEF.md`).

---

## 5. Câu Nói Mẫu Dành Cho Bạn (Copy Dán Cho AI)

- **Khi gửi kèm 1 file video `.mp4` đẹp:**
  > *"Xem và làm theo nhịp dựng của video này giúp tôi: [đường dẫn video .mp4] (hãy chấm xem có nên học không và lưu vào tri thức của sách)."*
- **Khi có 1 project CapCut ưng ý trên máy:**
  > *"Hãy học cách làm và gu chữ/nhạc nền từ project CapCut này: [đường dẫn thư mục draft CapCut] để các tập sau dựng y như vậy."*
- **Khi vừa nạp xong Douyin / Đối thủ / Số liệu Ads:**
  > *"Tổng hợp và rút kinh nghiệm từ toàn bộ Research, Douyin, Ads và QC của sách này vào kho tri thức (`learn-research`), rồi tóm tắt lại cho tôi xem đã học được gì."*
- **Khi muốn xem lại toàn bộ những gì AI đã học:**
  > *"Cho tôi xem bản tóm tắt tri thức tự học (`learn-brief`) hiện tại đang có những gì và đang áp dụng gu CapCut nào."*
