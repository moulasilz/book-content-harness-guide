# 02 — Cầm Tay Chỉ Việc: Làm Video Đầu Tiên Qua 7 Chặng

> **Nguyên tắc vàng:** Bạn chỉ cần mở khung chat với AI trong Antigravity và nhắn tiếng Việt theo hướng dẫn từng chặng dưới đây. AI sẽ tự chạy mọi công cụ giúp bạn.

---

## Chặng 1: Kiểm Tra Máy & Tạo Ngôi Nhà Mới Cho Cuốn Sách

### Mục tiêu
Chuẩn bị sẵn một thư mục làm việc riêng cho cuốn sách sắp bán, đảm bảo máy tính đủ phần mềm và font chữ cần thiết.

### Việc bạn cần làm (nhắn cho AI)
> *"Kiểm tra máy tính xem đã đủ đồ nghề làm video chưa, rồi khởi tạo giúp tôi một dự án sách mới tên là **[Tên sách của bạn]**, mã sách **[VD: DAYCON]**, làm theo kiểu **[Track A / B / C]**, giá combo **[299000]**, giá lẻ **[199000]**, link bán hàng là **[URL trang bán hàng]**."*

### Checklist tự kiểm tra
- Máy báo không thiếu công cụ bắt buộc nào (`required_missing: []`).
- Đã có thư mục riêng cho cuốn sách (ví dụ `Content_DAYCON`) với các thư mục con gọn gàng.

---

## Chặng 2: Nghiên Cứu Đối Thủ & Video Tham Khảo (Không Bị Mò Mẫm)

Bạn có **2 nguồn nghiên cứu** rất thực tế trong Harness v2:

### 2A. Nghiên cứu sách đối thủ cùng chủ đề, cùng vấn đề
- **Mục tiêu:** Xem các cuốn sách khác đang giải quyết cùng nỗi đau của khách hàng dùng câu mở đầu nào hấp dẫn, và sách mình có điểm gì khác biệt hơn.
- **Nhắn cho AI:**
  > *"Khởi tạo phần nghiên cứu đối thủ cho sách **[Mã sách]** với chủ đề **[chủ đề chính]** và các vấn đề **[vấn đề 1 | vấn đề 2]**. Sau đó lưu giúp tôi sách đối thủ **[Tên sách đối thủ]**, họ mở đầu bằng cách **[mô tả hook của họ]**, còn sách mình sẽ làm khác đi bằng cách **[điểm khác biệt của sách mình]**."*

### 2B. Nghiên cứu Content Douyin của sản phẩm (qua Link danh sách, Video trực tiếp hoặc Bảng 9 chỉ số)
- **Mục tiêu:** Sàng lọc xem video nào trên Douyin thực sự bán ra đơn chứ không phải chỉ có lượt xem ảo.
- **Nhắn cho AI** (chọn 1 trong 2 cách):
  - *Cách 1 (có link danh sách hoặc từng video):*
    > *"Lưu link danh sách content Douyin của sản phẩm này: **[dán link danh sách]**. Thêm video mã **DY01** kèm số liệu: Thời gian đăng ..., Doanh số SP ..., Chỉ số doanh số SP ..., Doanh số bán hàng ..., Chỉ số doanh thu ..., Hiển thị ..., Like ..., Comment ..., Share ...."*
  - *Cách 2 (copy bảng Excel/TSV đủ 9 cột tiếng Việt từ công cụ):*
    > *"Nhập bảng số liệu Douyin 9 cột trong file **[đường dẫn file .tsv/.csv]** vào dự án và xếp hạng giúp tôi Top 5 video điểm chuyển đổi cao nhất."*

---

## Chặng 3: Bóc Tách Video Mẫu (`Gate 0`) & Duyệt Kịch Bản (`Gate 1`) — Điểm Dừng #1

### Mục tiêu
Lấy nhịp dựng/cấu trúc hay từ video tham khảo rồi viết kịch bản cho tập đầu tiên (`EP01`), kiểm tra không dính từ cấm trước khi bấm duyệt.

### Việc bạn cần làm
1. Nếu có 1 file video `.mp4` tham khảo muốn học hỏi nhịp:
   > *"Tạo tập **EP01** cho sách **[Mã sách]**, chạy Gate 0 bóc tách video mẫu **[đường dẫn file .mp4]** ra ảnh lưới và audio để phân tích nhịp, không tốn credit AI."*
2. Nhờ AI viết kịch bản `EP01` chia theo từng nhịp ngắn (`hook` → `bridge` → `body` → `cta`) và kiểm tra luật cứng:
   > *"Viết kịch bản tập **EP01** bán sách **[Tên sách]** theo cấu trúc 4 phần, kiểm tra `validate` đảm bảo không có từ cấm Meta và đúng chuẩn câu lệnh video."*
3. **Điểm dừng quan trọng #1 (Bạn duyệt kịch bản):**
   Đọc lại lời thoại & chữ hiển thị trong `episode.spec.json` (hoặc bản tóm tắt AI gửi). Nếu ưng ý, nhắn:
   > *"Tôi đồng ý duyệt kịch bản **EP01** (qua cổng G1) để bắt đầu sản xuất."*

*(Lưu ý: Nếu bạn chưa duyệt `G1`, hệ thống sẽ khóa chặt không cho AI tự ý tạo giọng đọc hay dựng video.)*

---

## Chặng 4: Tạo Giọng Đọc, Phụ Đề & Cảnh Video Theo Track Đã Chọn

Sau khi `G1` được duyệt, AI sẽ thực hiện lần lượt:

1. **Tạo giọng đọc Vbee & file phụ đề khớp từng câu (`tts --srt`):**
   - Nhắn: *"Chạy tạo giọng đọc Vbee và file phụ đề tự khớp cho tập **EP01** (nếu chưa gắn tài khoản Vbee thì chạy thử chế độ nháp `dry-run` để ước lượng thời gian trước)."*
   - *Mẹo tiết kiệm:* Nếu nghe lại thấy có 1 từ nước ngoài hoặc công thức toán đọc hơi ngượng (ví dụ `Fermat`), chỉ cần nhắn AI thêm cách đọc tiếng Việt vào từ điển phát âm (`Phéc ma`) rồi chạy lại — máy tự giữ nguyên các câu không đổi nhờ bộ nhớ cache!
2. **Tạo hình ảnh/cảnh quay theo kiểu video bạn chọn:**
   - **Nếu chọn Track A (Phim tình huống AI):**
     Nhắn AI tổng hợp danh sách câu lệnh chuẩn 1 dòng sạch (`flow-compile`), mở trình duyệt để tạo clip từng cảnh (`tối đa làm lại 2 lần/cảnh`), tải về rồi đồng bộ kế hoạch cắt ghép (`flow-sync`). Nếu một cảnh bị bộ lọc AI chặn, nhắn AI ghi trạng thái `BLOCKED` và đổi góc quay hiền hơn (tuyệt đối không thay bằng ảnh tĩnh phóng to/thu nhỏ).
   - **Nếu chọn Track B (Kể chuyện lồng tiếng):**
     Bỏ các đoạn video quay thật của bạn vào thư mục `02_clips` của tập `EP01`.
   - **Nếu chọn Track C (Chữ động & Minh họa học thuật):**
     Nhắn AI dựng khung chữ chuyển động HyperFrames + GSAP (`hf-build` theo màu `Gen1–Gen4`) rồi xuất ra video phần mở đầu (`hf-render`).

---

## Chặng 5: Tự Động Dựng CapCut Hoặc Ghép Video Thành Phẩm (`Master MP4`)

Bạn có thể chọn **1 trong 2 cách** (hoặc làm cả hai):

- **Cách A — Muốn tự mở CapCut trên máy để chỉnh thêm cho đẹp:**
  1. **Đóng hoàn toàn phần mềm CapCut Desktop** trên máy tính.
  2. Nhắn AI: *"Dựng bản nháp CapCut hoàn chỉnh cho tập **EP01** (tự ghép giọng đọc, phụ đề khớp câu, nhạc nền giảm nhỏ -10dB và khối chốt đơn cuối video) rồi cài vào CapCut cho tôi mở kiểm tra."*
- **Cách B — Muốn hệ thống xuất thẳng ra file `.mp4` hoàn chỉnh + ảnh kiểm tra Safe Zone:**
  Nhắn AI: *"Ghép thành file video Master `.mp4` chuẩn dọc `1080×1920` cho tập **EP01** (chuẩn âm lượng `-14 LUFS`, chuyển cảnh mờ mượt 0.35s nếu hợp lý), kèm nhạc nền nhẹ và xuất ảnh kiểm tra vùng an toàn Safe-Zone."*
- **Mẹo riêng cho clip quay điện thoại (Track B) & phụ đề Karaoke (Track C):**
  - Nếu dùng clip tự quay bằng điện thoại (bị tối, có tiếng quạt/gió hoặc xoay ngang), bảo AI chạy `raw-inspect` rồi `raw-clean` trước khi ghép để khử tạp âm và nâng sáng đều không nháy.
  - Nếu dựng đồ họa HyperFrames (Track C) muốn chạy phụ đề đổi màu từng chữ kiểu karaoke, dặn AI thêm `--caption-mode karaoke` khi `hf-build`.

---

## Chặng 6: Kiểm Định Chất Lượng 2 Lớp (`Gate 5`) — Điểm Dừng #2

Đây là bước giúp bạn **không bao giờ đăng nhầm video lỗi tiếng, lệch chữ, chớp khung hay che mặt**.

1. **Lớp 1 (Máy tự soi):** AI chạy kiểm tra thông số kỹ thuật (đúng khung dọc, không chớp/nháy sáng, khung hình giây 0 rõ ngay không đen, chuẩn độ to ≥ `-18 LUFS` / mục tiêu `-14 LUFS`, phụ đề lệch `<= 0.15s`, xuất bộ ảnh `review_sheets`).
2. **Lớp 2 (Kiểm tra thật bằng tai & mắt):**
   - Mở ảnh `*_safezone_grid.png` xem chữ và nhân vật có nằm trọn trong khung xanh lá (tránh vùng đỏ/cam bị nút TikTok/Reels che) không.
   - Nghe 100% các file giọng `beat_*.mp3` đối chiếu từng chữ xem có bị nuốt âm hay sai dấu không.
   - Xem & nghe trực tiếp toàn bộ file video Master `.mp4` từ đầu tới cuối.
3. Chỉ khi cả 2 lớp đạt 100%, nhắn AI (hoặc giao cho Agent kiểm duyệt độc lập):
   > *"Tôi đã nghe đủ giọng đọc, xem hết video Master và ảnh Safe-Zone thấy đạt rồi, hãy chốt qua cổng kiểm định QC (`G5 PASS`) cho tập **EP01**."*

---

## Chặng 7: Đóng Gói Bài Quảng Cáo, Nhân Bản Mở Đầu & Sổ Cắt Lỗ `$3`

1. **Đóng gói bài đăng chạy Ads (`package-ads`):**
   Nhắn: *"Đóng gói bộ tài liệu chạy quảng cáo cho tập **EP01** gồm bài viết chính sạch từ cấm, tiêu đề, checklist ảnh bìa và 5 bình luận mồi."*
2. **Làm thêm nhiều phiên bản mở đầu để chạy thay phiên (`spawn-variants`):**
   Khi 1 video chạy hiệu quả, để tránh khách nhìn mãi bị nhàm, bạn chỉ cần giữ nguyên 70–80% thân video giới thiệu sách và đổi 3 kiểu mở đầu mới:
   > *"Nhân bản tập **EP01** thành các biến thể **Gen2, Gen3, Gen4** giữ nguyên phần thân và chốt đơn, chỉ thay phần mở đầu + bảng màu mới cho tôi."*
3. **Ghi sổ theo dõi chi tiêu & cắt lỗ (`ads-log` & `ads-audit`):**
   Mỗi ngày chạy quảng cáo xong, chỉ cần báo số liệu cho AI:
   > *"Ghi sổ quảng cáo cho bài **CR_01** của tập **EP01**: đã tiêu **3.2 USD**, hiển thị **580**, click **12**, vào trang đích **9**, đơn hàng **0**. Rà soát sổ Ads xem có bài nào cần tắt cắt lỗ hoặc kiểm tra phễu không."*
   Hệ thống sẽ tự động báo **`CUT_LOSS_OFF_NOW`** nếu chạm ngưỡng `$3` không ra đơn!
