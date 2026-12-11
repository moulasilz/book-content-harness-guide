# 00A — Làm Quen AI Agent Từ Con Số 0 (Dành Cho Người Chỉ Mới Biết Chat AI)

> **Bạn đang ở đúng nơi rồi!** Nếu bạn mới chỉ từng mở ChatGPT hoặc Gemini trên trình duyệt web để hỏi đáp, chưa từng nghe **Antigravity**, **Claude Code**, **Codex**, **GitHub** hay **Terminal** là gì — hãy đọc bài này trong 10 phút trước khi làm bất kỳ bước nào khác.

---

## Phần 1: Chat AI Trên Web Khác Gì Với AI Agent Trên Máy Tính?

Hãy tưởng tượng việc làm video bán sách giống như **xây một căn nhà**:

1. **Chat AI trên web (ChatGPT, Gemini web):**
   Giống như bạn **gọi điện thoại hỏi một người tư vấn rất giỏi**. Họ bày cho bạn cách viết mở đầu hay, viết kịch bản mượt, nhưng họ **không có tay chân trên máy tính của bạn**. Bạn vẫn phải tự copy chữ, tự sang Vbee bấm từng câu, tự cắt ghép trong CapCut, tự lo lỡ dính từ cấm quảng cáo.

2. **AI Agent trên máy tính (Antigravity, Claude Code):**
   Giống như bạn **mời luôn bạn trợ lý đó ngồi vào bàn máy tính của mình**.
   - Bạn **vẫn nhắn tin bằng tiếng Việt bình thường** y như đang chat trên ChatGPT.
   - Khác ở chỗ: trợ lý này được phép (khi bạn đồng ý) tự tạo thư mục sách, tự kiểm tra từ cấm Facebook, tự gọi giọng đọc Vbee, tự xếp sẵn phụ đề và dự án CapCut cho bạn.
   - Và khi kết hợp với bộ **Harness v2**, trợ lý bị khóa cứng 2 nguyên tắc an toàn: **không bao giờ tự ý chạy bước tốn tiền (thu giọng/tạo cảnh) khi bạn chưa duyệt kịch bản (`Gate 1`)**, và **không cho xuất chạy quảng cáo khi chưa kiểm tra kỹ video (`Gate 5`)**.

---

## Phần 2: Giải Mã Antigravity, Claude Code Và Codex (Chỉ Cần Chọn 1!)

Khi nghe mọi người nhắc 3 cái tên này, đừng bị ngợp — bảng dưới đây dịch rõ từng cái để bạn chọn trong 30 giây:

| Tên gọi | Bản chất dễ hiểu là gì? | Dùng để làm video bán sách thế nào? | Khuyên chọn? |
| :--- | :--- | :--- | :---: |
| **Antigravity** *(Google)* | Một **phần mềm riêng** cài lên Windows. Mở lên là thấy ngay ô chat tiếng Việt + danh sách thư mục sách. | Hỗ trợ 100% quy trình, đặc biệt **tự nghe được file giọng `.mp3` và xem được video `.mp4`** ở bước kiểm tra lỗi cuối cùng. | **Khuyên dùng #1** *(Dễ nhất cho người mới)* |
| **Claude Code** *(Anthropic)* | Một **tiện ích AI chạy bên trong phần mềm VS Code** (cùng hãng với Claude). | Rất mạnh về lên kịch bản, chạy tự động hóa với lệnh `/book-content-harness-v2` và trợ lý kiểm tra `@qc-verifier`. Riêng bước cuối AI không tự nghe tiếng được nên sẽ gửi đường dẫn để **bạn tự nghe & xem 1 lượt**. | **Lựa chọn #2** *(Hợp nếu đã quen Claude / VS Code)* |
| **Codex** *(OpenAI)* | Công cụ viết mã nguồn chuyên sâu của nhà ChatGPT dành cho lập trình viên. | Không phải yêu cầu của bộ công cụ làm video bán sách này. | **Không cần dùng** *(Bỏ qua)* |

> **Chốt nhanh:** Nếu chưa cài app nào bao giờ, hãy cài **Antigravity**. Dù bạn chọn Antigravity hay Claude Code, toàn bộ thư mục sách, giọng đọc và quy trình trong Harness v2 đều dùng chung 100% — sau này thích đổi sang app kia cũng không mất gì!

---

## Phần 3: 6 Khái Niệm Máy Tính Dịch Sang Tiếng Việt Bình Dân

Trước khi bấm tải bộ công cụ, bạn chỉ cần hiểu lướt qua 6 từ này (không cần học thuộc):

1. **GitHub & Nút `Download ZIP`:** GitHub giống như **"Google Drive công cộng"** chứa mã nguồn sạch của bộ công cụ. Người mới **không cần biết dùng Git** — chỉ cần vào trang GitHub, bấm nút màu xanh lá **`<> Code`** rồi chọn **`Download ZIP`** là tải nguyên bộ về máy như tải một file nén bình thường.
2. **Thư mục dự án (Workspace):** Là một thư mục riêng bạn tạo cho một cuốn sách (ví dụ `D:\My_Book_Videos\`). Khi bạn mở app Antigravity hoặc VS Code và chọn **Open Folder** vào đúng thư mục này, trợ lý AI tự động hiểu toàn bộ bối cảnh cuốn sách đó.
3. **Node.js & FFmpeg:** Là **2 động cơ chạy ngầm** trên Windows để xử lý tự động hóa (Node.js giúp chạy các nút bấm thông minh; FFmpeg giúp cắt ghép video, chỉnh âm lượng `-14 LUFS`, chụp ảnh kiểm tra). Cài 1 lần lúc đầu, sau đó bạn không cần động vào nữa.
4. **Màn hình đen (Terminal / PowerShell):** Khi bạn nhấp đúp file `.cmd` cài đặt, một ô cửa sổ màu đen có chữ trắng chạy qua chạy lại. Đừng giật mình nghĩ máy bị virus! Đó chỉ là bảng báo tiến độ của chương trình cài đặt — chờ 10–30 giây chữ chạy xong thì đóng lại.
5. **Skill & Harness:** *Skill* là **"cuốn sổ tay nghề"** dạy AI quy chuẩn dựng video bán sách; còn *Harness* là **"dây chuyền + các trạm gác"** chặn AI làm sai hoặc đốt tiền bừa bãi.
6. **File `.env` (Tờ giấy chìa khóa cá nhân):** Là file nằm riêng trên máy tính của bạn để ghi mã tài khoản Vbee hoặc Meta Ads (nếu dùng). Khi mới tập làm quen ở chế độ nháp (`dry-run`), bạn cứ **để trống file này vẫn chạy thử bình thường 0 đồng**.

---

## Phần 4: Cầm Tay Chỉ Việc 5 Bước Bấm Chuột Từ Máy Trắng Đến Câu Chat Đầu Tiên

### Bước 1: Cài 4 phần mềm nền (chỉ bấm Next → Finish)
1. Cài **Antigravity** (hoặc **VS Code** + tiện ích **Claude Code**).
2. Tải và cài **Node.js (bản LTS)** tại `https://nodejs.org/` (mở bộ cài lên cứ bấm *Next → Install → Finish*).
3. Cài **CapCut Desktop** (nếu bạn muốn AI tự dựng bản nháp CapCut).
4. **FFmpeg:** Nếu máy chưa có, bạn cứ để bước cài tự động ở Bước 3 hướng dẫn hoặc nhờ AI kiểm tra/cài giúp.

### Bước 2: Tải bộ `book-content-harness-v2` về máy (không dùng Git)
1. Mở trình duyệt vào: **https://github.com/moulasilz/book-content-harness-v2**
2. Bấm nút màu xanh lá **`<> Code`** → chọn **`Download ZIP`**.
3. Mở file `.zip` vừa tải, bấm chuột phải → **Extract All...** (Giải nén) thẳng vào thư mục gọn, ví dụ **`D:\book-content-harness-v2`**. *(Tránh để sâu trong thư mục OneDrive hoặc Desktop tên quá dài).*

### Bước 3: Nhấp đúp 2 file cài đặt 1 chạm
1. Vào thư mục `D:\book-content-harness-v2`, nhấp đúp vào file **`install.cmd`**.
   - Nếu Windows bật bảng xanh *"Windows protected your PC"*: bấm dòng chữ nhỏ **`More info`** → bấm **`Run anyway`**.
   - Cửa sổ đen sẽ tự cài Skill vào máy cho cả Antigravity và Claude Code, tạo file `.env` và kiểm tra máy.
2. Tiếp tục mở thư mục **`scripts`**, nhấp đúp file **`bootstrap-tools.cmd`** để tải nốt 4 gói công cụ dựng/kiểm video sạch về máy.

### Bước 4: Đọc kết quả kiểu "Đèn 3 Màu"
Khi màn hình kiểm tra (`doctor`) hiện ra, bạn chỉ cần liếc dòng `summary`:
- **Thấy `missing: 0` (Đèn Xanh):** Máy đã đủ đồ nghề bắt buộc!
- **Thấy chữ vàng `WARN` ở `VBEE_APP_ID` / `VBEE_ACCESS_TOKEN` (Đèn Vàng):** Hoàn toàn bình thường nếu bạn chưa nạp API giọng đọc Vbee. Bạn vẫn học, viết kịch bản và chạy thử nháp miễn phí thoải mái.
- **Thấy chữ đỏ `MISSING` (Đèn Đỏ):** Có 1 phần mềm nền (như FFmpeg) chưa cài — lát nữa mở app AI lên copy đúng dòng chữ đỏ gửi cho AI chỉ cách cài trong 1 phút.

### Bước 5: Mở thư mục làm việc & gửi câu chat tiếng Việt đầu tiên
1. Tạo 1 thư mục rỗng mới tên `D:\My_Book_Videos`.
2. Mở **Antigravity** (hoặc **VS Code** → mở khung **Claude Code**).
3. Trên thanh menu bấm **File → Open Folder...** → chọn thư mục **`D:\My_Book_Videos`** (hoặc chính thư mục `D:\book-content-harness-v2`).
4. Nhìn vào ô chat, copy và dán nguyên câu dưới đây rồi bấm **Enter**:

> *"Chào trợ lý! Tôi là người mới hoàn toàn, chưa rành code hay kỹ thuật. Hãy dùng bộ công cụ `book-content-harness-v2` kiểm tra máy giúp tôi, rồi tạo giúp tôi dự án sách đầu tiên tên **[Tên Sách Của Bạn]**, mã **BOOK01** theo **Track B**. Hãy làm từng bước một, giải thích bằng tiếng Việt thật dễ hiểu và luôn hỏi tôi trước khi chạy bước nào tốn tiền nhé!"*

*(Nếu trong lúc làm thấy App hiện khung nhỏ hỏi **`Allow`** / **`Run`** để cho phép AI chạy lệnh kiểm tra hoặc tạo thư mục giúp bạn, bạn cứ bấm **`Allow`** nếu đúng việc mình vừa dặn).*

---

## Phần 5: 3 Thói Quen An Toàn & 4 Câu Nhắn "Cứu Nguy" Cho Người Mới

### 3 Thói quen giữ bạn luôn an toàn:
1. **Không bao giờ sợ hỏng video gốc:** Mọi bước chỉnh sửa, khử nhiễu hay ghép video của Harness v2 đều tạo file mới ở thư mục đầu ra (`02_clips_clean`, `05_master`), **giữ nguyên bản video gốc của bạn**.
2. **Luôn chạy thử nháp (`dry-run`) khi chưa chắc chắn:** Trước khi thu giọng thật hoặc chạy cả chuỗi, cứ bảo AI chạy thử chế độ nháp 0 đồng để kiểm tra trước thời lượng và chữ.
3. **Bí đâu hỏi ngay AI ở đó:** Đừng tự mày mò sửa file cài đặt hoặc tự dịch lỗi tiếng Anh — chụp ảnh hoặc copy nguyên văn dán vào ô chat bảo AI giải thích.

### 4 Câu nhắn mẫu "Cứu Nguy & Hỏi Đường":

1. **Khi quên mình đang làm tới bước nào:**
   > *"Kiểm tra giúp tôi dự án sách hiện tại và tập `EP01` đang dừng ở bước nào, tiếp theo tôi cần duyệt hay gửi tài liệu gì cho bạn?"*
2. **Khi thấy chữ đỏ hoặc thông báo tiếng Anh lạ:**
   > *"Tôi gặp thông báo này [dán dòng lỗi / ảnh chụp màn hình]. Dịch sang tiếng Việt dễ hiểu giúp tôi xem vì sao lỗi và xử lý giúp tôi luôn nhé!"*
3. **Khi muốn chạy thử toàn bộ quy trình miễn phí trước khi làm thật:**
   > *"Chạy thử toàn bộ tập `EP01` ở chế độ nháp `dry-run` (không thu giọng tốn tiền, không tạo cảnh AI) để tôi hình dung từng bước ra sao."*
4. **Khi có 1 video mẫu hoặc bản CapCut ưng ý muốn AI học theo:**
   > *"Hãy học cách làm và gu dựng từ video/project CapCut này: [đường dẫn file]. Chấm xem có đáng học không và lưu lại cho các tập sau nhé!"*

---

## Bước Tiếp Theo Sau Khi Đọc Xong Bài Này

- Xem tiếp **[00 — Bắt Đầu Nhanh (Tổng Quan Harness v2)](./00-BAT-DAU-NHANH.md)** để hiểu cơ chế 6 Cổng (`G0–G5`) và 3 kiểu video (`Track A / B / C`).
- Hoặc mở **[Slideshow Đào Tạo Trực Quan](https://moulasilz.github.io/book-content-harness-v2/)** → bấm **Bộ 2: Quy Trình Sản Xuất Video Bán Sách Từ A–Z** để đi vào thực hành làm tập video đầu tiên!
