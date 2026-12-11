# 01 — Từ Điển "Dịch Sang Tiếng Người Thường"

Khi xem kết quả của trợ lý AI, thỉnh thoảng bạn sẽ thấy vài từ tiếng Anh hoặc ký hiệu kỹ thuật. Đừng lo — bạn **không cần học thuộc**, chỉ cần tra bảng dưới đây khi bắt gặp.

---

## Nhóm 0: Ứng Dụng AI & Khái Niệm Máy Tính (Cho Người Chỉ Mới Biết Chat AI)

| Thuật ngữ hay gặp | Hiểu theo tiếng Việt đời thường là gì? |
| :--- | :--- |
| **Chat AI trên web** | Giống **người tư vấn qua điện thoại** (như ChatGPT, Gemini trên trình duyệt). Họ viết chữ rất giỏi nhưng không tự bấm chuột mở thư mục hay ghép video trên máy tính bạn được. |
| **AI Agent** | **Trợ lý AI có "tay chân"** chạy ngay trên máy tính bạn: bạn vẫn nhắn tiếng Việt bình thường, nhưng AI tự tạo file, chạy công cụ ghép video và xin phép bạn trước khi làm bước quan trọng. |
| **Antigravity (Google)** | **Ứng dụng AI khuyên dùng #1** cho người mới: cài xong là mở ra xài ngay giống app chat, đồng thời tự nghe được giọng `.mp3` và xem được video `.mp4` khi kiểm tra lỗi cuối (`Gate 5`). |
| **Claude Code & VS Code** | **Lựa chọn #2:** `VS Code` là phần mềm làm việc miễn phí, còn `Claude Code` là tiện ích trợ lý AI của hãng Anthropic chạy bên trong nó (dùng tốt với lệnh `/book-content-harness-v2`). |
| **Codex (OpenAI)** | Công cụ viết mã nguồn chuyên sâu của hãng ChatGPT dành cho lập trình viên. Người dùng làm video bán sách **không cần dùng tới**. |
| **GitHub & Download ZIP** | Trang web lưu mã nguồn công cộng (như Google Drive cho phần mềm). Không cần biết lệnh Git — chỉ cần bấm nút xanh `<> Code` → `Download ZIP` rồi giải nén là dùng được. |
| **Thư mục dự án (Workspace)** | Thư mục riêng chứa toàn bộ tài liệu, giọng đọc và video của **1 cuốn sách** (ví dụ `D:\My_Book_Videos`). Mở app AI trỏ đúng vào đây qua `File → Open Folder` là AI tự nhớ hết bối cảnh. |
| **Node.js & FFmpeg** | 2 phần mềm chạy ngầm trên Windows: **Node.js** giúp chạy bộ lệnh tự động; **FFmpeg** cắt ghép video/lọc tiếng. Cài 1 lần lúc đầu, sau đó bạn không cần động vào trực tiếp. |
| **Màn hình đen (Terminal)** | Cửa sổ chữ chạy tiến độ tự động khi nhấp đúp file `.cmd` (không phải lỗi hay virus). Đợi 10–30 giây chạy xong là đóng được. |

---

## Nhóm 1: Công Cụ & Cách AI Vận Hành

| Thuật ngữ hay gặp | Hiểu theo tiếng Việt đời thường là gì? |
| :--- | :--- |
| **Harness** | **Bộ khung quy trình + Trạm gác tự động.** Giống như dây chuyền nhà máy có checklist và còi báo lỗi, giúp AI làm việc đúng khuôn mẫu thay vì làm tùy hứng. |
| **Agent (Producer / Verifier)** | **Nhân viên AI.** Hệ thống chia rõ 2 vai độc lập để không bao giờ vừa đá bóng vừa thổi còi:<br>• **Producer Agent:** Bạn nhân viên chuyên sản xuất (nghiên cứu, viết kịch bản, tạo giọng, ghép video).<br>• **Verifier Agent:** Bạn thanh tra độc lập, chỉ làm nhiệm vụ soi lỗi thành phẩm trước khi cho đăng. |
| **Skill** | **Cuốn cẩm nang chuyên môn** mà AI đọc để biết cách làm đúng chuẩn một công việc (ví dụ: cẩm nang làm video chữ động, cẩm nang chỉnh CapCut, cẩm nang bán sách). |
| **Plugin / MCP** | **Cầu nối phần mềm.** Nhờ có nó mà AI điều khiển được trình duyệt web, đọc/sửa file dự án CapCut, hoặc gọi công cụ dựng video chuyển động. |
| **Terminal / CLI** | **Cửa sổ gõ lệnh của máy tính** (màn hình chữ màu đen/xanh). Bạn không cần tự gõ — chỉ cần nhắn tiếng Việt cho AI, AI sẽ tự gõ vào đây hộ bạn. |
| **Pre-flight (`doctor`)** | **Bước khám sức khỏe máy tính** trước khi làm việc: kiểm tra xem phần mềm ghép video, font chữ, cẩm nang đã có đủ trên máy chưa. |
| **File `.env`** | **Tờ giấy chứa mật khẩu / chìa khóa cá nhân** (như tài khoản tạo giọng nói Vbee). File này luôn nằm riêng trên máy bạn, **không bao giờ bị đẩy lên mạng GitHub**. |
| **JSON / Schema** | **Phiếu điền thông tin có ô cố định** (giống tờ khai hành chính: ô nào ghi tên sách, ô nào ghi lời thoại). Máy tính đọc loại phiếu này cực kỳ chính xác, không bị nhầm lẫn như văn bản tự do. |
| **Cache (SHA-256)** | **Bộ nhớ thông minh tiết kiệm tiền.** Nếu video có 10 câu đọc mà bạn chỉ sửa 1 câu, máy sẽ nhớ 9 câu cũ đã làm và **chỉ tốn tiền tạo lại đúng 1 câu vừa sửa**. |
| **Pipeline / DAG** | **Sơ đồ dây chuyền công việc** từ bước đầu đến bước cuối. Nhìn vào sơ đồ này, bạn biết ngay video đang đứng ở khâu nào và khâu tiếp theo cần làm gì. |

---

## Nhóm 2: Làm Video & Kiểm Định Chất Lượng

| Thuật ngữ hay gặp | Hiểu theo tiếng Việt đời thường là gì? |
| :--- | :--- |
| **Track A / B / C** | **3 phong cách làm video:**<br>• **Track A:** Phim tình huống diễn xuất bằng AI.<br>• **Track B:** Kể chuyện/review bằng video thật + giọng đọc AI.<br>• **Track C:** Video chữ động, minh họa toán học/sơ đồ bằng code + quay sách thật. |
| **Gate (`G0` → `G5`)** | **6 Trạm kiểm soát (Cổng duyệt).** Video đi qua lần lượt từng trạm: `G0` (soi video mẫu) → `G1` (duyệt kịch bản) → `G2` (duyệt ảnh gốc) → `G3` (duyệt cảnh quay) → `G4` (dựng hoàn chỉnh) → `G5` (kiểm định chất lượng cuối cùng). |
| **Beat** | **Một nhịp / một câu ngắn trong kịch bản** (thường dài 2–5 giây), đi kèm với 1 file giọng đọc và 1 đoạn hình ảnh tương ứng. |
| **Keyframe** | **Tấm ảnh chụp màn hình mốc chuẩn** (giống ảnh storyboard vẽ sẵn cảnh nhân vật trông thế nào) để AI dựa vào đó tạo thành đoạn video chuyển động. |
| **Re-roll** | **Bấm tạo lại cảnh video AI** khi AI vẽ bị lỗi (ví dụ thừa ngón tay, sai chữ). Luật chỉ cho phép làm lại tối đa **2 lần/cảnh** để tránh đốt tiền vô ích. |
| **Ken Burns** | Hiệu ứng **lấy tấm ảnh tĩnh rồi phóng to/thu nhỏ giả làm video**. Luật nghiêm cấm tự ý dùng ảnh tĩnh thay cho cảnh video bị lỗi. |
| **TTS (Vbee)** | **Chuyển chữ thành giọng nói** (Text-to-Speech) bằng dịch vụ giọng đọc tiếng Việt Vbee. Hệ thống tự đổi các từ khó đọc (ví dụ `Fermat` → `Phéc ma`) để AI đọc tự nhiên. |
| **SRT (DP SRT)** | **File phụ đề có mốc thời gian** khớp từng chữ với tiếng nói của Vbee, lệch không quá `0.15 giây`. |
| **HyperFrames + GSAP** | **Bộ đôi tạo hiệu ứng chữ nhảy, gạch chân, biểu đồ sắc nét** bằng code web (dùng cho Track C), đảm bảo xuất video dọc `1080×1920` mượt 30 khung hình/giây. |
| **CapCut Draft** | **Thư mục dự án nháp của phần mềm CapCut trên máy tính.** AI tự xếp sẵn hình, tiếng, phụ đề, nhạc nền vào đây để bạn chỉ cần mở CapCut lên là xem/sửa được ngay. |
| **Master MP4** | **File video thành phẩm cuối cùng** định dạng `.mp4`, khung dọc `9:16` (`1080×1920`) sẵn sàng tải lên TikTok / Facebook Reels. |
| **Safe Zone** | **Vùng an toàn trên màn hình điện thoại.** Trên TikTok/Reels, phần trên cùng, đáy dưới (chứa tên shop, mô tả) và mép phải (nút Tim, Bình luận, Chia sẻ) sẽ che mất chữ. Ảnh lưới Safe Zone giúp bạn nhìn ngay xem chữ có bị che không. |
| **QC (Kiểm định 2 lớp)** | **Kiểm tra chất lượng trước khi xuất xưởng:**<br>• **Lớp 1 (Máy chấm):** Kiểm tra khung hình dọc, không có màn hình đen ở giây 0, không bị chớp/nháy sáng, âm lượng chuẩn `-14 LUFS`, phụ đề không lệch.<br>• **Lớp 2 (Nghe & Xem thật):** Người kiểm duyệt (hoặc AI Verifier) mở trực tiếp từng file giọng và video để nghe, xem khẩu hình trước khi cho phép chạy quảng cáo. |
| **Subagent `@qc-verifier`** | **Thanh tra độc lập trên Claude Code:** Trợ lý phụ chỉ làm nhiệm vụ kiểm định video cuối cùng; đọc bộ ảnh kiểm tra rồi gửi link `.mp3`/`.mp4` chờ chính bạn nghe/xem xác nhận trước khi chốt `G5 PASS`. |
| **Raw Inspect & Raw Clean** | **Soi & làm sạch clip quay điện thoại (Track B):** `raw-inspect` tìm đoạn bị xoay `90°`, clip quá tối hoặc tiếng ồn quạt/gió; `raw-clean` tự khử tạp âm và nâng sáng đều không nháy mà vẫn giữ nguyên file gốc. |
| **Karaoke Caption** | Chế độ phụ đề trong Track C (HyperFrames) giúp chữ **đổi màu sáng theo từng từ đúng lúc người đọc phát âm**. |
| **LUFS (`-14 LUFS`)** | Đơn vị đo **độ to âm thanh đồng đều** trên mạng xã hội TikTok/Reels. Harness tự chỉnh video về mức `-14 LUFS` để khách mở điện thoại nghe rõ mà không bị rè loa. |

---

## Nhóm 3: Nghiên cứu & Chạy Quảng Cáo

| Thuật ngữ hay gặp | Hiểu theo tiếng Việt đời thường là gì? |
| :--- | :--- |
| **Research đối thủ cùng chủ đề/vấn đề** | Tìm hiểu **các cuốn sách của đối thủ khác** nhưng cùng giải quyết nỗi đau/chủ đề với sách mình, để học cách họ mở đầu câu chuyện và làm sách của mình khác biệt hơn. |
| **9 chỉ số Douyin** | 9 cột số liệu đánh giá một video Douyin có thực sự bán ra đơn hay chỉ nhiều view ảo:<br>1. **Thời gian đăng video** *(video mới đăng gần đây hay đã cũ)*<br>2. **Doanh số bán hàng của sản phẩm** *(ước tính số cuốn bán ra từ video đó)*<br>3. **Chỉ số doanh số sản phẩm** *(mức độ bán chạy theo thang điểm của nền tảng)*<br>4. **Doanh số bán hàng** *(doanh thu ước tính của video, có thể ghi `2.5w` = 25,000 tệ)*<br>5. **Chỉ số doanh thu bán hàng** *(điểm sức mạnh doanh thu)*<br>6. **Lượt hiển thị ước tính** *(số người nhìn thấy video)*<br>7. **Số like**, 8. **Số comment**, 9. **Số share** *(lượt chia sẻ càng cao so với like chứng tỏ người xem thấy rất đồng cảm/hữu ích)*. |
| **ER% / Tier (`S`, `A`, `B`, `C`)** | • **ER%:** Tỷ lệ người tương tác (like + comment + share) trên tổng lượt xem.<br>• **Tier `S_TOP_WINNER` → `C_LOW_SIGNAL`:** Bảng xếp hạng tự động của Harness giúp bạn nhận ra ngay video nào đáng học hỏi nhất. |
| **Primary Text vs Video Banner** | • **Primary Text:** Đoạn chữ mô tả phía trên bài đăng quảng cáo Facebook (phải giữ 100% lịch sự, mang tính giáo dục để không bị khóa bài).<br>• **Video Banner:** Dòng tiêu đề ngắn hiện trên khung hình video (cho phép viết tách dấu chấm như `B.C.S` khi nói về chủ đề nhạy cảm). |
| **Seeding Comments** | **5 bình luận mồi** đặt sẵn dưới bài quảng cáo (khen thật, giải đáp thắc mắc, ảnh quà tặng, link đặt hàng) để khách bấm vào xem là tin tưởng mua ngay. |
| **UTM (`utm_source`)** | **Mã đuôi gắn vào link bán hàng của chính bạn** (ví dụ `?utm_source=EP01`) để biết đơn hàng này đến từ đúng video nào. |
| **LPV / CPC / CPA** | • **LPV (Landing Page View):** Số người bấm vào quảng cáo và **đợi trang web bán hàng tải xong hiện ra**.<br>• **CPC:** Chi phí trung bình cho 1 lần khách bấm vào link.<br>• **CPA:** Chi phí quảng cáo bỏ ra để thu về 1 đơn hàng. |
| **Cắt lỗ `$3 / 0 đơn` & Phễu 5 điểm** | Nguyên tắc kỷ luật: một bài quảng cáo tiêu tới **$3 mà vẫn 0 đơn** → hệ thống báo tắt ngay (`CUT_LOSS_OFF_NOW`). Nếu nhiều bài cộng lại có từ **15 người xem trang trở lên (`LPV >= 15`) mà vẫn 0 đơn** → hệ thống báo bạn dừng lại kiểm tra trang web bán hàng theo 5 bước (đặt hàng có lỗi không, trang tải trên 4G có chậm không, gắn Pixel đúng chưa...). |
