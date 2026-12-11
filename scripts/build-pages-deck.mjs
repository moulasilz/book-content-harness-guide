import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
  return dirPath;
}

const GOOGLE_FONTS_HEAD = `    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@600;700;800&display=swap"
      rel="stylesheet"
    />`;

const GSAP_ANCHOR = '<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>';

function parseDeckManifest(srcDeckPath, expectedSlides, expectedBranches) {
  if (!fs.existsSync(srcDeckPath)) {
    throw new Error(`Missing canonical slideshow: ${srcDeckPath}`);
  }
  const rawHtml = fs.readFileSync(srcDeckPath, 'utf8');
  const islandRe = /<script\s+type\s*=\s*["']application\/hyperframes-slideshow\+json["'][^>]*>([\s\S]*?)<\/script>/i;
  const match = islandRe.exec(rawHtml);
  if (!match || !match[1]) {
    throw new Error(`Could not locate <script type="application/hyperframes-slideshow+json"> island in ${srcDeckPath}`);
  }

  const parsed = JSON.parse(match[1].trim());
  if (!Array.isArray(parsed.slides) || parsed.slides.length !== expectedSlides) {
    throw new Error(`Expected ${expectedSlides} main slides in ${srcDeckPath}, got ${parsed.slides?.length}`);
  }
  if (!Array.isArray(parsed.slideSequences) || parsed.slideSequences.length !== expectedBranches) {
    throw new Error(`Expected ${expectedBranches} branch slideSequences in ${srcDeckPath}, got ${parsed.slideSequences?.length}`);
  }
  if (!rawHtml.includes(GSAP_ANCHOR)) {
    throw new Error(`Expected GSAP script anchor in ${srcDeckPath}`);
  }

  return { rawHtml, parsed };
}

function buildWrapperHtml({
  title,
  audienceTitle,
  description,
  notesStorageKey,
  playerSrc,
  parsed,
}) {
  const prettyIsland = JSON.stringify(parsed, null, 2)
    .split('\n')
    .map((line) => `        ${line}`)
    .join('\n');

  return `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${description}" />
    <title>${title}</title>
    <script>
      if (new URLSearchParams(location.search).get('mode') === 'audience') {
        document.title = ${JSON.stringify(audienceTitle)};
        document.documentElement.classList.add('is-audience-mode');
      }
    </script>
    <script src="../assets/vendor/hyperframes-player.global.js"></script>
    <script src="../assets/vendor/hyperframes-slideshow.global.js"></script>
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      html,
      body {
        width: 100%;
        height: 100%;
        overflow: hidden;
        background: #0a0a0a;
        font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
      }
      hyperframes-slideshow {
        display: block;
        position: relative;
        width: 100vw;
        height: 100vh;
        outline: none;
      }
      hyperframes-player {
        position: absolute;
        inset: 0;
      }
      #deck-hub-back {
        position: fixed;
        top: 10px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 9999;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 8px 20px;
        border-radius: 999px;
        background: rgba(17, 24, 39, 0.86);
        color: #f8fafc;
        border: 1px solid rgba(148, 163, 184, 0.45);
        font-size: 19px;
        font-weight: 700;
        text-decoration: none;
        backdrop-filter: blur(8px);
        transition: background 0.15s ease, border-color 0.15s ease;
      }
      #deck-hub-back:hover {
        background: #0f766e;
        border-color: #5eead4;
      }
      .is-audience-mode #deck-hub-back {
        display: none;
      }
    </style>
  </head>
  <body>
    <a id="deck-hub-back" href="../" title="Quay về trang chọn bộ slideshow">← Chọn giáo trình khác</a>
    <hyperframes-slideshow
      tabindex="0"
      notes-storage-key="${notesStorageKey}"
    >
      <hyperframes-player
        interactive
        src="${playerSrc}"
      ></hyperframes-player>
      <script type="application/hyperframes-slideshow+json">
${prettyIsland}
      </script>
    </hyperframes-slideshow>
    <script>
      window.addEventListener('load', function () {
        var ss = document.querySelector('hyperframes-slideshow');
        if (ss && typeof ss.focus === 'function') {
          ss.focus();
        }
      });
    </script>
  </body>
</html>
`;
}

function buildSelectorHubHtml() {
  return `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="Cổng chọn giáo trình đào tạo Book Content Agent Harness v2: Bộ Nhập Môn Từ Con Số 0 (chỉ mới biết chat AI) và Bộ Thực Chiến A–Z 16 slide đầy đủ."
    />
    <title>Chọn Giáo Trình Đào Tạo — Book Content Agent Harness v2</title>
    ${GOOGLE_FONTS_HEAD}
    <style>
      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }

      body {
        min-height: 100vh;
        background: #fbf8f3;
        color: #141821;
        font-family: 'Inter', system-ui, -apple-system, sans-serif;
        line-height: 1.5;
        display: flex;
        flex-direction: column;
      }

      .hero {
        background: #111827;
        color: #f8fafc;
        padding: 48px 28px 44px;
        border-bottom: 5px solid #c83e2b;
      }

      .container {
        width: 100%;
        max-width: 1420px;
        margin: 0 auto;
      }

      .eyebrow {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 19px;
        font-weight: 700;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: #f59e0b;
        margin-bottom: 12px;
      }

      h1 {
        font-size: clamp(38px, 4.8vw, 62px);
        font-weight: 900;
        line-height: 1.12;
        letter-spacing: -0.025em;
        margin-bottom: 16px;
      }

      .hero-sub {
        font-size: clamp(22px, 2.3vw, 27px);
        color: #cbd5e1;
        max-width: 1080px;
      }

      main {
        flex: 1;
        padding: 36px 24px 48px;
      }

      .deck-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(460px, 1fr));
        gap: 30px;
        margin-bottom: 30px;
      }

      @media (max-width: 560px) {
        .deck-grid {
          grid-template-columns: 1fr;
        }
      }

      .deck-card {
        background: #ffffff;
        border: 2px solid #e5dfd3;
        border-radius: 22px;
        padding: 32px;
        display: flex;
        flex-direction: column;
        gap: 18px;
        box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
        transition: transform 0.16s ease, box-shadow 0.16s ease;
      }

      .deck-card:hover {
        transform: translateY(-3px);
        box-shadow: 0 16px 36px rgba(15, 23, 42, 0.09);
      }

      .deck-card.beginner {
        border-top: 8px solid #0f766e;
      }

      .deck-card.standard {
        border-top: 8px solid #c83e2b;
      }

      .badge {
        display: inline-flex;
        align-self: flex-start;
        padding: 8px 16px;
        border-radius: 999px;
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 18px;
        font-weight: 800;
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }

      .badge-teal {
        background: #ccfbf1;
        color: #0f766e;
      }

      .badge-red {
        background: #fee2e2;
        color: #b91c1c;
      }

      .deck-title {
        font-size: 36px;
        font-weight: 900;
        line-height: 1.2;
        color: #141821;
      }

      .deck-desc {
        font-size: 23px;
        color: #334155;
      }

      .deck-points {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 11px;
        margin: 4px 0 6px;
      }

      .deck-points li {
        font-size: 22px;
        color: #1e293b;
        padding-left: 28px;
        position: relative;
      }

      .deck-points li::before {
        content: '▸';
        position: absolute;
        left: 0;
        top: 0;
        font-weight: 900;
        color: #0f766e;
      }

      .deck-card.standard .deck-points li::before {
        color: #c83e2b;
      }

      .meta-row {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin-top: auto;
        padding-top: 6px;
      }

      .meta-pill {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 18px;
        font-weight: 700;
        padding: 6px 14px;
        border-radius: 999px;
        background: #f5f0e6;
        color: #334155;
        border: 1px solid #e5dfd3;
      }

      .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        width: 100%;
        padding: 18px 24px;
        border-radius: 16px;
        font-size: 24px;
        font-weight: 800;
        text-decoration: none;
        color: #ffffff;
        transition: opacity 0.15s ease, transform 0.15s ease;
      }

      .btn:hover {
        opacity: 0.94;
      }

      .btn-teal {
        background: #0f766e;
      }

      .btn-navy {
        background: #111827;
      }

      .roadmap-strip {
        background: #111827;
        color: #f8fafc;
        border-radius: 22px;
        padding: 26px 30px;
        margin-bottom: 24px;
      }

      .roadmap-title {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 19px;
        font-weight: 800;
        color: #f59e0b;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        margin-bottom: 14px;
      }

      .steps-row {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 16px;
      }

      .step-chip {
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 16px;
        padding: 16px 20px;
        font-size: 20px;
        color: #e2e8f0;
      }

      .step-chip strong {
        display: block;
        color: #ffffff;
        font-size: 22px;
        margin-bottom: 4px;
      }

      .footer-bar {
        background: #ede7dc;
        border: 1px solid #d6cfc2;
        border-radius: 18px;
        padding: 20px 26px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        font-size: 20px;
        color: #334155;
      }

      .kbd {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 18px;
        font-weight: 800;
        padding: 3px 9px;
        border-radius: 8px;
        background: #ffffff;
        border: 1px solid #cbd5e1;
        color: #111827;
      }

      .doc-links {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
      }

      .doc-links a {
        color: #0f766e;
        font-weight: 700;
        text-decoration: none;
      }

      .doc-links a:hover {
        text-decoration: underline;
      }
    </style>
  </head>
  <body>
    <header class="hero">
      <div class="container">
        <div class="eyebrow">GIÁO TRÌNH ĐÀO TẠO TỪ A–Z • BOOK CONTENT AGENT HARNESS V2</div>
        <h1>Chọn Bộ Slideshow Phù Hợp Với Mức Độ Của Bạn</h1>
        <p class="hero-sub">
          Không cần biết lập trình hay gõ code. Nếu bạn mới chỉ từng chat với ChatGPT / Gemini trên trình duyệt, hãy đi qua <strong>Bộ Nhập Môn Từ Con Số 0</strong> trước, rồi chuyển sang <strong>Bộ Thực Chiến A–Z</strong> để làm ra video bán sách 9:16 hoàn chỉnh.
        </p>
      </div>
    </header>

    <main>
      <div class="container">
        <section class="deck-grid" aria-label="Danh sách bộ slideshow">
          <article class="deck-card beginner">
            <span class="badge badge-teal">Bắt đầu từ đây • Người mới 100%</span>
            <h2 class="deck-title">Bộ 1: Nhập Môn Từ Con Số 0 (Làm Quen AI Agent)</h2>
            <p class="deck-desc">
              Dành cho người <strong>chưa biết Antigravity, Claude Code hay Codex là gì</strong>, trước giờ chỉ từng dùng AI ở mức cơ bản nhất là chat hỏi đáp trên web.
            </p>
            <ul class="deck-points">
              <li>Phân biệt Chat AI trên web vs. Trợ lý AI có “tay chân” trên máy tính.</li>
              <li>Giải mã đơn giản Antigravity, Claude Code &amp; Codex (nên chọn cái nào?).</li>
              <li>Bản đồ 3 vùng giao diện + 6 từ máy tính dịch sang tiếng Việt bình dân.</li>
              <li>Cài đặt bằng chuột trái (tải ZIP, nhấp đúp <span class="mono-inline">.cmd</span>) &amp; giải ngố màn hình đen.</li>
              <li>Câu chat tiếng Việt đầu tiên &amp; 3 thói quen an toàn không lo mất tiền oan.</li>
            </ul>
            <div class="meta-row">
              <span class="meta-pill">10 Slide chính + 3 Nhánh đào sâu</span>
              <span class="meta-pill">~10 phút</span>
              <span class="meta-pill">0 dòng code</span>
            </div>
            <a class="btn btn-teal" href="./zero-to-ai/">▶ Mở Bộ Nhập Môn Từ Số 0</a>
          </article>

          <article class="deck-card standard">
            <span class="badge badge-red">Bản chuẩn giữ nguyên • Thực chiến A–Z</span>
            <h2 class="deck-title">Bộ 2: Quy Trình Sản Xuất Video Bán Sách Từ A–Z</h2>
            <p class="deck-desc">
              Giữ nguyên trọn bộ <strong>16 slide + 3 nhánh gốc</strong> của Harness v2: từ tư duy dây chuyền tự động đến lúc xuất Master MP4 / CapCut &amp; đóng gói chạy Ads.
            </p>
            <ul class="deck-points">
              <li>Tư duy Harness, phân vai Chủ shop vs AI và chọn 1 trong 3 Track A / B / C.</li>
              <li>Cơ chế 6 Cổng G0–G5, 2 chốt duyệt khóa ví (G1, G5) &amp; Lõi Tự Học 3 đèn.</li>
              <li>Bảo mật chuỗi cung ứng <span class="mono-inline">tools.lock.json</span> &amp; bảng 9 chỉ số Douyin.</li>
              <li>Lộ trình 8 chặng: Vbee TTS cache SHA-256, CapCut Draft, Master MP4, QC 2 lớp.</li>
              <li>Đóng gói Ads sạch từ cấm, nhân bản Hook Gen2–Gen4 &amp; kỷ luật cắt lỗ $3.</li>
            </ul>
            <div class="meta-row">
              <span class="meta-pill">16 Slide chính + 3 Nhánh gốc</span>
              <span class="meta-pill">~25 phút</span>
              <span class="meta-pill">Bản gốc v2.2 đầy đủ</span>
            </div>
            <a class="btn btn-navy" href="./standard/">▶ Mở Bộ Thực Chiến A–Z (Bản Chuẩn)</a>
          </article>
        </section>

        <section class="roadmap-strip" aria-label="Lộ trình học khuyến nghị">
          <div class="roadmap-title">Lộ Trình Học Khuyến Nghị Cho Người Mới</div>
          <div class="steps-row">
            <div class="step-chip">
              <strong>Bước 1 · Nhập môn (10 phút)</strong>
              Xem xong Bộ 1 để biết chọn app AI, hiểu 3 khu vực màn hình và không sợ màn hình đen.
            </div>
            <div class="step-chip">
              <strong>Bước 2 · Thực chiến A–Z (25 phút)</strong>
              Chuyển sang Bộ 2 để nắm trọn quy trình 8 chặng làm video, QC 2 lớp &amp; chạy Ads.
            </div>
            <div class="step-chip">
              <strong>Bước 3 · Thực hành tập đầu tiên</strong>
              Mở tài liệu chữ từ <span class="mono-inline">00A</span> đến <span class="mono-inline">07</span> và chạy thử <span class="mono-inline">EP01</span> ở chế độ nháp miễn phí.
            </div>
          </div>
        </section>

        <footer class="footer-bar">
          <div>
            Phím điều khiển trong slideshow: <span class="kbd">→</span> / <span class="kbd">←</span> mở từng ý &amp; chuyển slide · <span class="kbd">P</span> tách tab Audience · <span class="kbd">Backspace</span> quay lại từ nhánh Hotspot.
          </div>
          <div class="doc-links">
            <a href="https://github.com/moulasilz/book-content-harness-guide/blob/main/huong-dan-nguoi-moi/00A-LAM-QUEN-AI-AGENT-TU-SO-0.md" target="_blank" rel="noopener">Bài 00A: Nhập môn chữ</a>
            <a href="https://github.com/moulasilz/book-content-harness-guide/blob/main/huong-dan-nguoi-moi/00-BAT-DAU-NHANH.md" target="_blank" rel="noopener">Bài 00: Bắt đầu nhanh</a>
            <a href="https://github.com/moulasilz/book-content-harness-guide/blob/main/huong-dan-nguoi-moi/07-LAM-VOICE-THAI-LAN-OPENSPEAKER.md" target="_blank" rel="noopener">Bài 07: Voice Thái Lan</a>
            <a href="https://github.com/moulasilz/book-content-harness-guide" target="_blank" rel="noopener">GitHub Repo</a>
          </div>
        </footer>
      </div>
    </main>
  </body>
</html>
`;
}

function main() {
  const docsDir = REPO_ROOT;
  const vendorPlayer = path.join(docsDir, 'assets', 'vendor', 'hyperframes-player.global.js');
  const vendorSlideshow = path.join(docsDir, 'assets', 'vendor', 'hyperframes-slideshow.global.js');
  if (!fs.existsSync(vendorPlayer) || !fs.existsSync(vendorSlideshow)) {
    throw new Error('Missing HyperFrames vendor bundles under assets/vendor/.');
  }

  // 1. Always emit .nojekyll so GitHub Pages serves folders cleanly
  fs.writeFileSync(path.join(docsDir, '.nojekyll'), '', 'utf8');

  // 2. Standard (original) 16-slide + 3-branch A-Z deck (source untouched)
  const stdDeck = parseDeckManifest(path.join(docsDir, 'training-slideshow', 'index.html'), 16, 3);
  const stdWebDeckDir = ensureDir(path.join(docsDir, 'web-deck'));
  const stdWebDeckHtml = stdDeck.rawHtml.replace(GSAP_ANCHOR, `${GOOGLE_FONTS_HEAD}\n    ${GSAP_ANCHOR}`);
  fs.writeFileSync(path.join(stdWebDeckDir, 'index.html'), stdWebDeckHtml, 'utf8');

  const stdWrapperDir = ensureDir(path.join(docsDir, 'standard'));
  const stdWrapperHtml = buildWrapperHtml({
    title: 'Đào Tạo Từ A–Z — Book Content Agent Harness v2 (Bản Chuẩn)',
    audienceTitle: 'Book Content Agent Harness v2 — Audience',
    description: 'Slideshow đào tạo từ A-Z Book Content Agent Harness v2 — quy trình làm video bán sách 9:16, tự học và bảo mật công cụ.',
    notesStorageKey: 'bch-v2-training-deck',
    playerSrc: '../web-deck/index.html',
    parsed: stdDeck.parsed,
  });
  fs.writeFileSync(path.join(stdWrapperDir, 'index.html'), stdWrapperHtml, 'utf8');

  // 3. Zero-to-AI 10-slide + 3-branch beginner deck
  const zeroDeck = parseDeckManifest(path.join(docsDir, 'training-slideshow-zero', 'index.html'), 10, 3);
  const zeroWebDeckDir = ensureDir(path.join(docsDir, 'web-deck-zero'));
  const zeroWebDeckHtml = zeroDeck.rawHtml.replace(GSAP_ANCHOR, `${GOOGLE_FONTS_HEAD}\n    ${GSAP_ANCHOR}`);
  fs.writeFileSync(path.join(zeroWebDeckDir, 'index.html'), zeroWebDeckHtml, 'utf8');

  const zeroWrapperDir = ensureDir(path.join(docsDir, 'zero-to-ai'));
  const zeroWrapperHtml = buildWrapperHtml({
    title: 'Nhập Môn Từ Con Số 0 — Book Content Agent Harness v2',
    audienceTitle: 'Nhập Môn Từ Con Số 0 — Audience',
    description: 'Giáo trình nhập môn từ con số 0 dành cho người chỉ mới biết chat AI: hiểu Antigravity, Claude Code, Codex, cài đặt bằng chuột và câu chat đầu tiên.',
    notesStorageKey: 'bch-v2-zero-to-ai-deck',
    playerSrc: '../web-deck-zero/index.html',
    parsed: zeroDeck.parsed,
  });
  fs.writeFileSync(path.join(zeroWrapperDir, 'index.html'), zeroWrapperHtml, 'utf8');

  // 4. Slideshow Selector Portal at index.html
  fs.writeFileSync(path.join(docsDir, 'index.html'), buildSelectorHubHtml(), 'utf8');

  console.log(
    JSON.stringify(
      {
        ok: true,
        standard: {
          slides: stdDeck.parsed.slides.length,
          branches: stdDeck.parsed.slideSequences.length,
        },
        zero_to_ai: {
          slides: zeroDeck.parsed.slides.length,
          branches: zeroDeck.parsed.slideSequences.length,
        },
        outputs: [
          path.join(docsDir, '.nojekyll'),
          path.join(docsDir, 'index.html'),
          path.join(stdWrapperDir, 'index.html'),
          path.join(stdWebDeckDir, 'index.html'),
          path.join(zeroWrapperDir, 'index.html'),
          path.join(zeroWebDeckDir, 'index.html'),
        ],
      },
      null,
      2
    )
  );
}

main();
