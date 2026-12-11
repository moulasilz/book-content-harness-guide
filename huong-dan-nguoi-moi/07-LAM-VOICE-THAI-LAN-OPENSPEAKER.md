# 07 — Hướng Dẫn Làm Voice Tiếng Thái Lan Bằng OpenSpeaker (`ai33.pro`)

> **Tài liệu dành cho người không rành kỹ thuật:** Bạn không cần nhớ code hay cấu trúc API. Chỉ cần điền khóa tài khoản OpenSpeaker và nhắn tiếng Việt theo các mẫu bên dưới để AI tự kiểm tra lỗi kịch bản, chọn giọng nữ Thái, tạo file đọc sạch khoảng lặng và canh phụ đề chuẩn tiếng Thái.

---

## 1. Khi nào dùng OpenSpeaker thay cho Vbee?

- **Thị trường Việt Nam:** Dùng **Vbee TTS** (tiếng Việt, tốc độ 255–280 WPM).
- **Thị trường Thái Lan:** Dùng **OpenSpeaker (`api.ai33.pro`)** với lệnh `thai-lint`, `thai-voice`, `thai-sub-align` (hoặc khởi tạo sách bằng `--lang th` để lệnh `tts` tự động gọi OpenSpeaker).

---

## 2. Chuẩn bị 1 lần duy nhất (`AI33_API_KEY`)

1. Lấy API Key tại trang quản trị OpenSpeaker (`https://api.ai33.pro`).
2. Mở file `.env` trong thư mục dự án sách (nếu chưa có thì copy từ `.env.example`) và dán khóa vào dòng:
   ```env
   AI33_API_KEY=khoa_cua_ban_o_day
   AI33_BASE_URL=https://api.ai33.pro
   AI33_THAI_SPEED=1.05
   ```
3. Kiểm tra kết nối và tìm danh sách giọng nữ tiếng Thái:
   > **Nhắn AI:** *"Kiểm tra kết nối OpenSpeaker (`thai-voice status`) và quét danh sách giọng nữ tiếng Thái (`thai-voice voices --thai`) giúp tôi."*
4. Sau khi nghe thử và chọn được 1 mã giọng ưng ý (luôn có tiền tố như `elevenlabs_...` hoặc `minimax_...`), nhắn:
   > **Nhắn AI:** *"Lưu giọng `<voice_id>` làm giọng tiếng Thái mặc định (`thai-voice set-voice`) cho dự án này."*

---

## 3. Quy trình 4 bước ra Voice + Phụ đề Thái chuẩn sạch

### Bước 1 — Tạo dự án sách tiếng Thái (chỉ 1 lần cho mỗi đầu sách)
> **Nhắn AI:** *"Khởi tạo dự án sách tiếng Thái tên `[Tên sách]`, mã `[MA_SACH]`, theo `[Track A / B / C]`."*  
*(Bên dưới AI sẽ chạy `init-book <MA_SACH> --lang th`, tự bật OpenSpeaker và font chữ `Kanit-Bold.ttf`.)*

### Bước 2 — Kiểm tra kịch bản Thái (`0` tốn credit)
Trước khi bấm tạo giọng, luôn nhờ AI soi lỗi ngữ pháp/giọng AI trước để không mất credit oan:
> **Nhắn AI:** *"Kiểm tra giúp tôi kịch bản tiếng Thái trong `[file.txt hoặc EP01]` bằng `thai-lint --strict`."*

Công cụ tự động bắt các lỗi phổ biến:
- Lẫn tiếng Việt có dấu, chữ Hán, hoặc từ nam `ครับ` trong giọng nữ (`ค่ะ / นะคะ`).
- Phân biệt chuẩn `ค่ะ/คะ` với từ bình thường như `คะแนน` (điểm số), không báo nhầm.
- Nhắc trước các từ giọng AI hay đọc ngọng (`กตัญญู`, `ปรารถนา`, `ลูกชาย`, `เรียงความ` bị tách khoảng trắng).
- Nhắc câu văn dịch cứng (`ควบคุมบังคับ`, `ไม่ใช่หรือ`, `ล้วน`, `ปิดโทรศัพท์เสีย`) và nhắc nếu tất cả đoạn đều gắn `ค่ะ/นะคะ` cuối câu gây nặng giọng dẫn chuyện.

### Bước 3 — Nạp từ điển phát âm & Tạo giọng đọc sạch khoảng lặng
- Để AI đọc chuẩn chữ viết tắt (`QR`, `COD`, `Ebook`, `PDF`) và từ khó (`กตัญญู`, `ปรารถนา`), nhắn:
  > **Nhắn AI:** *"Tạo từ điển phát âm trên OpenSpeaker từ `config/thai-pronunciation.json` và gắn vào dự án."*
- Sau khi duyệt kịch bản (`G1`), nhắn để tạo file giọng:
  > **Nhắn AI:** *"Tạo voice tiếng Thái cho `[file.txt hoặc tập EP01]` tốc độ 1.05, kèm cắt khoảng lặng `--trim-silence` và xuất `.srt`."*

### Bước 4 — Tách phụ đề chuẩn khớp âm (`_clean_stt` → `thai-sub-align`)
Tiếng Thái **không có dấu cách giữa các từ**, nếu ngắt dòng bừa bãi sẽ bị rách chữ. Bạn chỉ cần nhắn:
> **Nhắn AI:** *"Chạy `stt` trên file `_clean.mp3`, rồi dùng `thai-sub-align` canh lại kịch bản gốc khớp từng từ cho CapCut."*

Hệ thống sẽ dùng bộ tách từ chuẩn tiếng Thái (`Intl.Segmenter`) kết hợp thuật toán so khớp ký tự Needleman-Wunsch để xuất file `.json` và `.srt` gọn gàng (tối đa 2 dòng/khung, không xé đôi từ ghép).

---

## 4. Lưu ý an toàn & chất lượng trước khi xuất video
- **Không lộ API Key:** Tuyệt đối không gửi file `.env` hay chuỗi `AI33_API_KEY` lên GitHub hoặc nhóm chat.
- **Nghe lại bằng tai (`Gate 5`):** Luôn nghe lại 100% file `.mp3` xem các từ rủi ro (`aiRiskWords`) có bị đọc ngọng hay không, và mở CapCut bằng font `Kanit-Bold.ttf` để không lỗi dấu thanh.
