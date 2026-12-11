# 03 — Kho Câu Mẫu "Copy Là Dùng" Khi Chat Với AI

Bạn **không cần nhớ tên bất kỳ lệnh nào**. Chỉ cần mở Antigravity trong thư mục sách (hoặc thư mục `book-content-harness-v2`), copy đúng câu mẫu bên dưới, thay phần trong ngoặc `[...]` rồi gửi cho AI.

---

## Nhóm 1: Khởi Động & Tạo Dự Án Sách Mới

1. **Kiểm tra máy lần đầu:**
   > *"Chạy kiểm tra môi trường (`doctor`) của Harness v2 cho tôi xem máy còn thiếu phần mềm, font chữ hay cấu hình nào không."*

2. **Tạo dự án cho một cuốn sách mới:**
   > *"Khởi tạo dự án sách mới bằng Harness v2: tên sách **[Tên Sách]**, mã **[MA_SACH]**, dùng kiểu video **[Track A / Track B / Track C]**, giá combo **[299000]**, giá lẻ **[199000]**, link trang bán hàng **[URL]**."*

3. **Xem tiến độ toàn bộ các tập đang làm:**
   > *"Kiểm tra trạng thái (`status`) và sơ đồ tiến độ (`pipeline --dry-run`) của tập **[EP01]** xem đang đứng ở bước nào và cần làm gì tiếp."*

---

## Nhóm 2: Nghiên Cứu Đối Thủ & Số Liệu Douyin

4. **Lưu danh sách đối thủ cùng chủ đề / cùng vấn đề:**
   > *"Khởi tạo hồ sơ nghiên cứu đối thủ cho sách **[MA_SACH]** với chủ đề **[chủ đề]** và vấn đề **[vấn đề 1 | vấn đề 2]**. Ghi thêm cuốn đối thủ **[Tên sách đối thủ]** dùng hook **[góc mở đầu của họ]**, còn sách mình sẽ khác biệt ở chỗ **[điểm riêng của mình]**."*

5. **Lưu link danh sách content Douyin của sản phẩm:**
   > *"Lưu link danh sách content Douyin cho sản phẩm **[Tên sản phẩm]** tại đường dẫn **[dán link]**."*

6. **Nhập 1 video Douyin kèm đủ 9 chỉ số:**
   > *"Ghi nhận video Douyin mã **[DY01]** (link/file: **[dán link hoặc kéo thả đường dẫn file]**) với 9 số liệu: Thời gian đăng **[...]**, Doanh số SP **[...]**, Chỉ số doanh số SP **[...]**, Doanh số bán hàng **[...]**, Chỉ số doanh thu **[...]**, Lượt hiển thị **[...]**, Like **[...]**, Comment **[...]**, Share **[...]**."*

7. **Nhập cả bảng số liệu Douyin nhiều dòng & xếp hạng:**
   > *"Nhập bảng số liệu Douyin 9 cột từ file **[đường dẫn file .tsv hoặc .csv]** và xếp hạng Top 5 video có điểm chuyển đổi cao nhất cho tôi xem."*

---

## Nhóm 3: Bóc Video Mẫu, Kịch Bản & Duyệt Cổng `G1`

8. **Bóc tách 1 video mẫu tham khảo (0 tốn credit AI):**
   > *"Tạo tập mới tên **[EP01]** (Track **[A/B/C]**, Gen1), rồi chạy Gate 0 bóc tách video tham khảo **[đường dẫn file .mp4]** thành ảnh lưới, danh sách cảnh cắt và file tiếng để tôi phân tích."*

9. **Kiểm tra kịch bản & từ cấm trước khi duyệt:**
   > *"Chạy `validate` kiểm tra kịch bản tập **[EP01]** giúp tôi xem câu lệnh video và nội dung bài đăng Facebook có vi phạm quy tắc nào không."*

10. **Chốt duyệt kịch bản (mở khóa cổng `G1`):**
    > *"Kịch bản tập **[EP01]** ổn rồi, tôi xác nhận duyệt cổng **G1** (người duyệt: **[tên bạn]**)."*

---

## Nhóm 4: Giọng Đọc Vbee, Phụ Đề & Tạo Cảnh Video

11. **Chạy thử ước lượng thời lượng giọng đọc (chưa tốn tiền Vbee):**
    > *"Chạy `tts --dry-run` ước lượng độ dài giọng đọc và thời lượng từng nhịp cho tập **[EP01]**."*

12. **Tạo file giọng đọc thật + file phụ đề khớp tiếng:**
    > *"Tạo file giọng đọc Vbee thật và file phụ đề tự động cho tập **[EP01]** (nếu cần thì bật chuẩn hóa âm lượng cho đều tiếng)."*

13. **Sửa phát âm 1 từ đọc sai mà không phải làm lại cả bài:**
    > *"Giọng đọc ở từ **[từ bị đọc sai, vd: Fermat]** nghe chưa chuẩn, hãy thêm vào từ điển phát âm thành **[cách đọc đúng, vd: Phéc ma]** rồi tạo lại giọng cho tập **[EP01]** (tận dụng cache để giữ nguyên các câu khác)."*

14. **Sản xuất cảnh quay theo Track A hoặc Track C:**
    - *Với Track A (AI Drama):*
      > *"Biên dịch các cảnh trong tập **[EP01]** thành danh sách prompt 1 dòng sạch (`flow-compile`) để chạy tạo clip. Sau khi tôi tải clip về thư mục `02_clips`, hãy đối chiếu và tính mốc cắt L-cut (`flow-sync`)."*
    - *Với Track C (Chữ động GSAP):*
      > *"Dựng dự án chữ động HyperFrames + GSAP cho tập **[EP01]** theo bộ màu **[Gen1/Gen2/Gen3/Gen4]** và render ra file video."*

---

## Nhóm 5: Dựng CapCut, Ghép Master & Kiểm Định QC (`G5`)

15. **Đẩy toàn bộ vào phần mềm CapCut Desktop (nhớ tắt CapCut trước):**
    > *"Tôi đã đóng hoàn toàn phần mềm CapCut trên máy. Hãy tự động dựng bản nháp CapCut 9:16 cho tập **[EP01]** kèm phụ đề, nhạc nền -10dB và cài thẳng vào kho dự án CapCut cho tôi."*

16. **Xuất thẳng file Video Master `.mp4` + Ảnh Safe-Zone:**
    > *"Ghép thành file video Master `.mp4` dọc `1080×1920` cho tập **[EP01]**, lồng nhạc nền nhẹ và xuất thêm ảnh lưới Safe-Zone để tôi kiểm tra chữ có bị nút TikTok che không."*

17. **Kiểm định QC độc lập 2 lớp (`G5`):**
    - *Bước chạy kiểm tra:*
      > *"Đóng vai người kiểm định độc lập (Verifier): chạy kiểm tra kỹ thuật file Master & bản nháp CapCut của tập **[EP01]**, mở nghe trực tiếp toàn bộ file giọng `beat_*.mp3`, xem trực tiếp file `.mp4` và ảnh Safe-Zone rồi báo cáo lại mọi lỗi bạn thấy."*
    - *Bước chốt qua cổng sau khi đã nghe/xem đạt:*
      > *"Mọi thứ đã đạt cả kiểm tra máy lẫn nghe xem trực tiếp, hãy xác nhận `G5 PASS` cho tập **[EP01]**."*

---

## Nhóm 6: Đóng Gói Quảng Cáo, Nhân Bản Mở Đầu & Sổ Cắt Lỗ

18. **Đóng gói bộ chạy Ads + 3 biến thể mở đầu mới:**
    > *"Đóng gói bài viết quảng cáo và 5 bình luận mồi cho tập **[EP01]**. Đồng thời nhân bản tập **[EP01]** ra thêm **Gen2, Gen3, Gen4** giữ nguyên thân giới thiệu sách, chỉ thay đổi câu mở đầu và màu sắc để chạy thay phiên."*

19. **Ghi sổ & rà soát cắt lỗ `$3 / 0 đơn`:**
    > *"Ghi sổ Ads bài **[CR_01]** của tập **[EP01]**: tiêu **[$...]**, hiển thị **[...]**, click **[...]**, LPV **[...]**, đơn **[...]**. Kiểm tra xem có bài nào cần tắt cắt lỗ hoặc lỗi phễu bán hàng không."*

---

## Nhóm 7: Kích Hoạt Tự Học ("Hãy Học Cách Làm" / "Xem Và Làm Theo")

20. **Học từ một video `.mp4` mẫu:**
    > *"Xem và làm theo nhịp dựng của video **[đường dẫn .mp4]** giúp tôi: chấm xem có nên học không và lưu DNA nhịp cắt cảnh vào tri thức."*

21. **Học gu từ một project CapCut có sẵn:**
    > *"Hãy học cách làm, font/cỡ chữ và mức nhạc nền từ project CapCut **[đường dẫn draft CapCut]** để lần sau tự dựng giống như vậy."*

22. **Rút kinh nghiệm tổng hợp & Xem lại tri thức đang dùng:**
    > *"Tổng hợp bài học từ Research, Douyin, Ads và QC (`learn-research`), rồi in bản tóm tắt tri thức (`learn-brief`) cho tôi xem."*

---

## Nhóm 8: Xử Lý Clip Quay Điện Thoại (Track B) & Phụ Đề Karaoke (Track C)

23. **Soi và làm sạch clip quay điện thoại trước khi dựng (`raw-inspect` + `raw-clean`):**
    > *"Soi toàn bộ clip quay tay trong `02_clips/` của tập **[EP01]** (`raw-inspect`) xem có clip nào tối, bị xoay hay lẫn tạp âm quạt/gió không; nếu có hãy chạy `raw-clean` làm sạch và nâng sáng đều mà vẫn giữ nguyên file gốc."*

24. **Dựng HyperFrames kèm phụ đề karaoke đổi màu từng chữ & kiểm chớp/LUFS:**
    > *"Dựng HyperFrames tập **[EP01]** với `--caption-mode karaoke --punch-zoom` và khi render nhớ chuẩn hóa `-14 LUFS`, sau đó kiểm tra QC không chớp, không đen giây 0."*
*(Xem giải thích chi tiết cơ chế 3 mức Đèn Xanh / Vàng / Đỏ tại [05 — Cơ Chế Tự Học Cốt Lõi](./05-CO-CHE-TU-HOC.md).)*
