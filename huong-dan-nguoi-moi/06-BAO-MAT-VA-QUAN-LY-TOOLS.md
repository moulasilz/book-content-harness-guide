# 06 — Bảo Mật Chuỗi Cung Ứng & Quản Lý Tools (Không Sợ Mã Độc Từ Bên Thứ 3)

## 1. Vấn đề bảo mật là gì? Nói dễ hiểu cho người mới

Khi cài một công cụ trên mạng (GitHub / npm), nếu bạn để máy trỏ thẳng vào kho của một **tác giả lạ trên Internet**, có rủi ro trong tương lai:
- Tác giả đó tự động cập nhật mã mới, hoặc tài khoản của họ bị chiếm quyền.
- Phiên bản mới vô tình (hoặc cố ý) chèn mã độc, đánh cắp file `.env`, token, hoặc dữ liệu trên máy bạn.

Để chống rủi ro đó mà **vẫn gọn nhẹ và không tự phát minh lại những thứ đã chuẩn**, Harness v2 áp dụng chính sách **2 nhóm rõ ràng** (lưu trong file [`tools.lock.json`](../../tools.lock.json)):

---

## 2. Hai Nhóm Công Cụ Trong Harness v2

### Nhóm A — Giữ nguyên bản gốc từ Nhà Cung Cấp Uy Tín Cao (`TRUSTED_UPSTREAM`)
Các ông lớn / đơn vị phát triển chính thức có kiểm soát bảo mật nghiêm ngặt, nên giữ nguyên từ nguồn chính hãng và ghim rõ phiên bản:

| Công cụ | Nhà cung cấp uy tín | Vai trò trong Harness | Bản ghi nhận |
| --- | --- | --- | --- |
| **Node.js** | OpenJS Foundation | Chạy toàn bộ lệnh Harness v2 | `>= 20.0.0` |
| **FFmpeg / FFprobe** | FFmpeg / Gyan.dev | Cắt ghép video, đo âm lượng, kiểm tra QC | Gyan.FFmpeg |
| **CapCut Desktop** | ByteDance | Mở draft chỉnh tay & xuất video | Official Desktop |
| **@playwright/mcp** | **Microsoft Corporation** | Điều khiển Edge Profile 2 cho Track A (Flow / Muse) | `0.0.85` |
| **HyperFrames Plugin** (gồm 5 skill con) | **HeyGen** | Dựng video HTML + timeline Track C | `0.9.70` |
| **GSAP Skills** (`gsap-core`, `gsap-timeline`, `gsap-plugins`, `gsap-utils`, `gsap-performance`, `gsap-react`) | **Webflow / GSAP** | Bộ hướng dẫn chuyển động chuẩn (chỉ là tài liệu `.md`, không chứa script lạ) | MIT |
| **Google Sheets (`gsheets`)** *(tùy chọn)* | **Google / Antigravity Official** | Đọc ghi Google Sheet thống kê | `0.0.9` |
| **Adspirer Analytics** *(tùy chọn)* | **Adspirer Inc. (Antigravity Partner)** | Báo cáo Ads & Tracking read-only | `1.0.0` |

### Nhóm B — Đóng băng vào Repo Tự Quản Lý (`PRIVATE_MIRROR`) của `moulasilz`
Các công cụ viết bởi tác giả cá nhân, cộng đồng nhỏ, hoặc có script chỉnh sửa nội bộ được **clone sạch (bỏ `node_modules`, `.github/workflows`, và không mang mật khẩu/token)** sang các repo độc lập dưới tài khoản `moulasilz` (**Public để ai cũng tải/cài được, nhưng chỉ chủ sở hữu `moulasilz` có quyền ghi/sửa**) và khóa cứng đúng mã commit (`commit_sha`):

| Tên gói mirror | Nguồn gốc đã đóng băng | Repo tự quản lý của bạn |
| --- | --- | --- |
| **`bch-tool-capcut-cli`** | `renezander030/capcut-cli` (`v0.32.0`) + `mcp-server.mjs` nội bộ | `https://github.com/moulasilz/bch-tool-capcut-cli` *(Public — read-only với người ngoài)* |
| **`bch-tool-video-shotcraft`** | `Vincentwei1021/video-shotcraft` (150 shot cards + scripts) | `https://github.com/moulasilz/bch-tool-video-shotcraft` *(Public — read-only với người ngoài)* |
| **`bch-skills-pack`** | 4 skill (`capcut-edit`, `clone-video-flow`, `video-prompt-flow`, `verify-and-stop`) + bản sạch `playwright-chromium-launcher.mjs` | `https://github.com/moulasilz/bch-skills-pack` *(Public — read-only với người ngoài)* |
| **`bch-tool-awesome-opus-videos`** *(tùy chọn)* | Thư viện cộng đồng 703 prompt animation | `https://github.com/moulasilz/bch-tool-awesome-opus-videos` *(Public — read-only với người ngoài)* |

> **An toàn tuyệt đối:** Bộ file cài của 4 repo này đều đã được lọc sạch trước khi công khai — **không chứa `.env` thật, không chứa `playwright-browsers.json`, không chứa token đăng nhập hay đường dẫn máy cá nhân**.

---

## 3. Lệnh Kiểm Tra Chuỗi Cung Ứng (`tools-audit`)

Bất cứ lúc nào muốn kiểm tra xem:
1. Có ai lén sửa link cài tool về kho bên thứ 3 lạ không,
2. Đã khóa đúng mã commit (`commit_sha`) chưa,
3. Trên máy hiện tại đã cài đủ tool chưa,

bạn chỉ cần chạy (hoặc nhắn AI chạy hộ):

```powershell
node bin/book-harness-v2.mjs tools-audit
```

Nếu thấy `policy_violations: []`, toàn bộ nguồn cung cấp đang chuẩn theo danh sách an toàn.

---

## 4. Cài Công Cụ Khi Sang Máy Mới (`bootstrap-tools`)

1. Xem trước kế hoạch cài mà chưa thay đổi gì trên máy:
   ```cmd
   scripts\bootstrap-tools.cmd -DryRun
   ```
2. Kéo 4 gói repo riêng tư về thư mục `%USERPROFILE%\bch-tools`, checkout đúng `commit_sha` đã kiểm định, build `capcut-cli` và cài bộ skill sạch:
   ```cmd
   scripts\bootstrap-tools.cmd
   ```
   *(Thêm `-IncludeOptional` nếu muốn cài thêm gói 703 prompt tham khảo `bch-tool-awesome-opus-videos`).*

---

## 5. Chia Sẻ Cho Người Khác (Public Read-Only An Toàn)

Cả `book-content-harness-v2` lẫn 4 repo `moulasilz/bch-*` đều đã đặt ở chế độ **Public**:
- Người ngoài hoặc thành viên mới chỉ cần clone `book-content-harness-v2` và chạy `scripts\bootstrap-tools.cmd` là tự động tải toàn bộ công cụ **không cần mời Collaborator hay đăng nhập GitHub phức tạp**.
- Chỉ tài khoản chủ sở hữu `moulasilz` mới có quyền chỉnh sửa code trên 4 repo `bch-*`, nên nguồn cài vẫn đóng băng an toàn trước mọi thay đổi từ tác giả bên thứ 3 bên ngoài.
