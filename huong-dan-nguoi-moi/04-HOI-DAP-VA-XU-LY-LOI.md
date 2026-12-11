# 04 — Hỏi Đáp (FAQ) & Xử Lý 10 Tình Huống Hay Gặp

Gặp thông báo lạ hoặc sự cố giữa chừng, bạn chỉ cần đối chiếu đúng tình huống bên dưới để xử lý nhẹ nhàng.

---

### 1. Bấm chạy cài đặt hoặc gõ `npm` trên Windows bị báo lỗi đỏ `running scripts is disabled on this system`?
- **Nguyên nhân:** Windows mặc định khóa chạy file đuôi `.ps1` vì lý do bảo mật, nên dùng `install.ps1` trực tiếp hoặc `npm` sẽ bị chặn.
- **Cách xử lý cực đơn giản:** Hãy nhấp đúp chạy file **`install.cmd`** thay thế (file `.cmd` này tự động mở quyền chạy tạm thời đúng 1 lần cho trình cài đặt mà không làm yếu bảo mật máy bạn). Khi chạy các lệnh kiểm tra hay tạo video, cứ nhắn AI dùng `node ...` thay vì `npm`.

---

### 2. Chạy kiểm tra máy (`doctor`) thấy báo vàng `WARN` ở `VBEE_APP_ID` / `VBEE_ACCESS_TOKEN` / `VBEE_BRIDGE_URL`?
- **Có sao không?** Không sao cả nếu bạn mới đang ở bước lên ý tưởng, viết kịch bản hoặc test thử. Báo **`WARN`** (vàng) chỉ là nhắc bạn chưa điền chìa khóa tài khoản Vbee nên chưa tạo file giọng nói thật được (vẫn chạy ước lượng `dry-run` bình thường).
- **Khi nào mới lỗi thật?** Chỉ khi nào xuất hiện chữ **`MISSING`** (đỏ) ở `required_missing` (ví dụ thiếu `ffmpeg`, thiếu `Skill`, thiếu `Node.js >= 20`).
- **Cách xử lý khi cần tạo giọng thật:** Mở file `.env` trong thư mục `book-content-harness-v2` (hoặc thư mục cuốn sách), dán `VBEE_APP_ID` và `VBEE_ACCESS_TOKEN` của bạn vào rồi lưu lại.

---

### 3. Hệ thống báo lỗi `GATE LOCK: Prerequisite G1 is PENDING` hoặc `Prerequisite G5 is ...`?
- **Đây không phải lỗi hỏng!** Đây là **"chốt an toàn"** ngăn không cho AI tự ý tiêu tiền tạo giọng đọc/video khi bạn chưa duyệt kịch bản (`G1`), hoặc ngăn không cho đóng gói quảng cáo khi video chưa qua bước kiểm định chất lượng cuối (`G5`).
- **Cách mở:** Kiểm tra lại kịch bản/video một lượt. Nếu thấy ổn, nhắn AI: *"Tôi đã kiểm tra xong, duyệt cổng G1 giúp tôi"* (hoặc nhờ kiểm định `G5` đủ 2 lớp nghe/xem trực tiếp).

---

### 4. Báo lỗi `CapCut.exe is running! Close CapCut Desktop completely...`?
- **Nguyên nhân:** Phần mềm CapCut trên máy bạn đang mở. Nếu AI ghi đè bản nháp vào lúc CapCut đang mở, CapCut sẽ tự ghi đè ngược lại bộ nhớ cũ và làm mất dự án mới.
- **Cách xử lý:** Bấm dấu `X` tắt CapCut (kiểm tra cả biểu tượng nhỏ ở góc dưới bên phải gần đồng hồ Windows xem còn chạy ngầm không, bấm chuột phải chọn Quit/Exit), rồi bảo AI chạy lại lệnh dựng CapCut.

---

### 5. Giọng đọc Vbee bị đọc sai tên riêng/số/toán học, hoặc bị nuốt chữ?
- **Cách xử lý nhanh & tiết kiệm:**
  1. Nếu câu đọc sai một vài chữ (ví dụ `Fermat`, `60 độ`, tên tiếng Anh): Đừng sửa lại câu hiển thị phụ đề (`display_text`), mà bảo AI thêm cách đọc phiên âm tiếng Việt vào mục **`pronunciation_map`** trong `book.config.json` (ví dụ `"Fermat": "Phéc ma"`).
  2. Chạy lại bước tạo giọng: nhờ có **bộ nhớ Cache SHA-256**, hệ thống tự nhận ra những câu nào không sửa chữ và giữ nguyên file cũ, **chỉ tạo lại đúng câu bạn vừa sửa**.
  3. Nếu máy báo tốc độ vượt ngưỡng `7.6 âm tiết/giây` (dễ nuốt từ): bảo AI thêm dấu phẩy ngắt nhịp hoặc đổi sang từ ngắn/tách câu gọn hơn.

---

### 6. Viết bài đăng quảng cáo Facebook bị Harness báo lỗi chặn `Meta Ad Copy safety violation`?
- **Nguyên nhân:** Trong phần mô tả bài viết (`primary_text`) có chứa từ khóa nhạy cảm dễ khiến Facebook quét khóa tài khoản quảng cáo (ví dụ: `bao cao su`, `clip nóng`, `que thử thai`, `18+`, `tự tử`, `bạo lực`...).
- **Cách làm đúng chuẩn:** Giữ phần chữ mô tả bên ngoài **100% văn phong giáo dục, chia sẻ nhẹ nhàng**. Nếu cần nhắc khéo để tạo tò mò, chỉ đặt phiên bản có dấu chấm (ví dụ `B.C.S`, `C.L.I.P`) vào **khung chữ trên video (`video_banner`)**, không viết thô vào bài viết chính.

---

### 7. Tạo cảnh video AI bị vẽ méo mặt, thừa tay hoặc bị bộ lọc AI từ chối?
- **Tuyệt đối không** bảo AI bấm "Tạo lại" liên tục 5–10 lần cho một cảnh (hệ thống sẽ khóa cứng sau **2 lần re-roll** để bảo vệ ví của bạn).
- **Cách xử lý chuẩn:**
  - Nếu lỗi do hành động quá phức tạp: đổi sang góc quay đơn giản hơn (chụp trung cảnh/cận biểu cảm), giảm số người nói xuống **chỉ 1 người nói/1 clip**.
  - Nếu bị bộ lọc an toàn chặn (nhất là chủ đề nhạy cảm tuổi học sinh): nâng nhân vật lên **19–20 tuổi**, mặc đồ đời thường kín đáo (bỏ đồng phục/khăn quàng đỏ), tuyệt đối **không** dùng ảnh tĩnh zoom ra vào (Ken Burns) chắp vá vào chỗ bị chặn.

---

### 8. Chạy quảng cáo tiêu hết `$3` vẫn chưa thấy đơn, hoặc nhiều người bấm link mà không mua?
- **Luật cắt lỗ cứng:** Một mẫu quảng cáo chi tới **`$3` mà 0 đơn** → hệ thống tự bật cờ **`CUT_LOSS_OFF_NOW`**, bạn nên tắt ngay mẫu đó để dồn ngân sách thử mẫu Hook khác (`Gen2`, `Gen3`).
- **Nếu nhiều bài cộng lại có `>= 15 người xem trang đích (LPV)` hoặc click siêu rẻ (`<= $0.25`) mà vẫn 0 đơn:** Đừng vội làm thêm video mới! Hệ thống bật cờ **`FUNNEL_5POINT_CHECK_REQUIRED`** nhắc bạn tự mở trang bán hàng trên **điện thoại dùng mạng 4G** kiểm tra 5 điểm:
  1. Bấm đặt hàng thử xem đơn có nhảy về hệ thống quản lý & Facebook Pixel có đếm đúng không.
  2. Chiến dịch đang chọn mục tiêu **Lượt mua (Sales)** hay lỡ chọn nhầm Lưu lượng truy cập (Traffic).
  3. Link trong bài viết có gắn đúng UTM và lời kêu gọi không.
  4. Trang web trên 4G tải có quá 3 giây không, nút chọn Combo & Đặt mua có bị khuất không.
  5. Dưới bình luận bài quảng cáo có bình luận xấu hoặc đối thủ vào phá giá không.

---

### 9. Làm sao cập nhật phiên bản mới hoặc chuyển toàn bộ sang một máy tính khác?
- **Cách 1 (tải qua GitHub):** Trên máy mới, chỉ cần chạy `git clone https://github.com/moulasilz/book-content-harness-v2.git` rồi chạy `install.cmd`.
- **Cách 2 (từ file nén `.zip`):** Tải file `book-content-harness-v2-v2.0.0.zip` ở mục Releases trên GitHub, giải nén vào một thư mục bất kỳ và nhấp đúp `install.cmd`. Nhờ file cấu hình đã được viết linh hoạt, công cụ sẽ chạy ngay mà không kén ổ đĩa `C:` hay `D:`.

---

### 10. Bản Harness v2 này khác gì bản v1 cũ? Dùng chung có bị xung đột không?
- **Hoàn toàn tách biệt và an toàn:** Bản v1 (`book-content-harness`) và bản v2 (`book-content-harness-v2`) nằm ở 2 thư mục riêng, dùng 2 tên lệnh riêng (`book-harness` vs `book-harness-v2`) và 2 bộ cẩm nang Skill riêng — không bao giờ ghi đè lên nhau.
- **Điểm mạnh vượt trội của v2:** Ngoài các bước kiểm soát quy trình giống v1, v2 bổ sung sẵn hệ thống tự động hóa (cache giọng đọc Vbee tiết kiệm tiền, biên dịch kịch bản Flow/Muse, dựng chữ động HyperFrames + GSAP 4 bảng màu, tự dựng file dự án CapCut, tự ghép Master MP4 + ảnh lưới Safe-Zone, nhân bản nhanh biến thể Hook `Gen2–Gen4`, thêm Research đối thủ cùng chủ đề/vấn đề và bảng phân tích 9 chỉ số Douyin).
