/* ============================================================
   common.js — โค้ดที่ใช้ร่วมกันทั้ง index.html และ about.html
   โหลดหลัง data.js เสมอ (ทั้งสองหน้า) ก่อน script เฉพาะหน้า (portfolio.js / about.js)
   ============================================================ */

let currentLang = "th";
const isHoverCapable = window.matchMedia("(hover: hover)").matches;

/* ---------------- ภาษา ---------------- */
function applyLanguage() {
  document.querySelectorAll("[data-th][data-en]").forEach((el) => {
    const val = el.getAttribute(`data-${currentLang}`);
    if (val) el.textContent = val;
  });
  document.querySelectorAll("[data-placeholder-th][data-placeholder-en]").forEach((el) => {
    const val = el.getAttribute(`data-placeholder-${currentLang}`);
    if (val) el.placeholder = val;
  });
  document.querySelectorAll(".lang-opt").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.lang === currentLang);
  });
  document.documentElement.lang = currentLang;
}

document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "th" ? "en" : "th";
  applyLanguage();
});

/* ---------------- คัดลอกลิงก์เว็บแบบไว ---------------- */
document.getElementById("copyLinkBtn").addEventListener("click", async () => {
  const icon = document.getElementById("copyLinkIcon");
  try {
    await navigator.clipboard.writeText(window.location.href);
    icon.textContent = "✅";
  } catch (err) {
    // เบราว์เซอร์บางตัว/บาง context (เช่นเปิดไฟล์ตรงๆ แบบ file://) อาจใช้ clipboard API ไม่ได้
    icon.textContent = "⚠️";
  }
  setTimeout(() => { icon.textContent = "🔗"; }, 1600);
});

/* ---------------- NAV: พื้นหลังทึบตอนเลื่อน (ปุ่ม CTA โชว์ตลอดเวลาแล้ว ไม่ fade-in ตามสกอลล์อีกต่อไป) ---------------- */
const nav = document.getElementById("nav");
function onNavScroll() {
  nav.classList.toggle("is-scrolled", window.scrollY > 20);
}
window.addEventListener("scroll", onNavScroll, { passive: true });
onNavScroll();

/* ---------------- ตรวจว่าชิ้นงานมีลิงก์จริงหรือยัง (โชว์ "เร็วๆ นี้" แทนลิงก์เสีย) ---------------- */
function itemHasContent(item) {
  if (item.type === "image") {
    return !!(item.driveLink && item.driveLink !== "#");
  }
  return !!item.youtubeId || !!(item.driveLink && item.driveLink !== "#");
}

/* ---------------- รวมผลงานทุกชิ้นเป็น map ตาม id (ใช้ทั้ง Editor's Pick และรีวิวลูกค้า) ---------------- */
function collectAllItemsById() {
  const map = {};
  VIDEO_DATA.zones.forEach((zone) =>
    zone.subcategories.forEach((sub) => sub.items.forEach((it) => (map[it.id] = it)))
  );
  MOTION_GRAPHICS_DATA.items.forEach((it) => (map[it.id] = it));
  GRAPHIC_DESIGN_DATA.items.forEach((it) => (map[it.id] = it));
  THREE_D_DATA.items.forEach((it) => (map[it.id] = it));
  PHOTO_STYLE_DATA.items.forEach((it) => (map[it.id] = it));
  return map;
}

function tagGradient(tag) {
  const palette = {
    comedy:    "linear-gradient(150deg,#1b2a2a,#14171C)",
    education: "linear-gradient(150deg,#1b2230,#14171C)",
    ads:       "linear-gradient(150deg,#2a1b1b,#14171C)",
    highlight: "linear-gradient(150deg,#2a221b,#14171C)",
    motion:    "linear-gradient(150deg,#221b2a,#14171C)",
    graphic:   "linear-gradient(150deg,#1b2422,#14171C)",
    "3d":      "linear-gradient(150deg,#231b2a,#14171C)",
    photo:     "linear-gradient(150deg,#1b1e2a,#14171C)"
  };
  return palette[tag] || "linear-gradient(150deg,#1B1F26,#14171C)";
}

/* ---------------- Lightbox (ใช้ร่วมกัน: ดูผลงานเต็มจากหน้าแรก + คลิปสัมภาษณ์/รีวิวจากหน้า about) ---------------- */
const lightbox = document.getElementById("lightbox");
const lightboxInner = document.getElementById("lightboxInner");
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

function openLightboxVideo(youtubeId, title, item) {
  lightboxInner.innerHTML = `<iframe src="https://www.youtube.com/embed/${youtubeId}?autoplay=1" title="${title || ""}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
  lightbox.classList.add("is-open");
  renderLightboxActions(item);
}
function openLightboxImage(item) {
  lightboxInner.innerHTML = "";
  const box = document.createElement("div");
  box.style.cssText = `width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:${tagGradient(item.tag)};color:#8B92A2;font-family:var(--font-mono);font-size:13px;text-align:center;padding:20px;`;
  box.textContent = (currentLang === "th" ? item.title_th : item.title_en) + " — วางไฟล์ภาพจริงแทนตรงนี้ได้";
  lightboxInner.appendChild(box);
  lightbox.classList.add("is-open");
  renderLightboxActions(item);
}
function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightboxInner.innerHTML = "";
  document.getElementById("lightboxActions").innerHTML = "";
}

/* ปุ่ม "จ้างงานสไตล์นี้" ในไลท์บ็อกซ์:
   - ถ้าอยู่หน้า about.html (มี openHireModal ในสโคปแล้ว) เปิด modal ตรงๆ
   - ถ้าอยู่หน้า index.html (ไม่มี modal ในหน้านี้) ลิงก์ข้ามไป about.html พร้อมพารามิเตอร์อ้างอิงผลงาน */
function renderLightboxActions(item) {
  const wrap = document.getElementById("lightboxActions");
  wrap.innerHTML = "";
  if (!item) return;

  const btn = document.createElement(typeof openHireModal === "function" ? "button" : "a");
  btn.className = "btn btn-solid lightbox-hire-btn";
  btn.innerHTML = `<span class="btn-icon">💬</span><span></span>`;
  btn.querySelector("span:last-child").setAttribute("data-th", "จ้างงานสไตล์นี้");
  btn.querySelector("span:last-child").setAttribute("data-en", "Hire this style");

  if (typeof openHireModal === "function") {
    btn.addEventListener("click", () => {
      closeLightbox();
      openHireModal(item);
    });
  } else {
    btn.href = `about.html?ref=${encodeURIComponent(item.id)}#hire`;
  }

  wrap.appendChild(btn);
  applyLanguage();
}

/* ---------------- สถานะความเร็วในการตอบกลับ (ใช้เวลาไทย Asia/Bangkok เสมอ) ---------------- */
function getBangkokHour() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Bangkok",
    hour: "numeric",
    hour12: false
  }).formatToParts(new Date());
  const hourPart = parts.find((p) => p.type === "hour");
  return parseInt(hourPart.value, 10);
}

/* compact = true → เวอร์ชันย่อสำหรับนาวบาร์ (โชว์แค่ไอคอน+หัวข้อ)
   compact = false → เวอร์ชันเต็มสำหรับใน hire modal (โชว์รายละเอียดครบ) */
function renderAvailabilityBadge(container, compact) {
  if (!container) return;
  const hour = getBangkokHour();
  const isAvailable = hour >= AVAILABILITY_CUTOFF_HOUR;

  container.className =
    (compact ? "availability-compact " : "availability-badge ") + (isAvailable ? "is-available" : "is-busy");
  container.innerHTML = "";

  const icon = document.createElement("span");
  icon.className = compact ? "availability-compact-icon" : "availability-badge-icon";
  icon.textContent = isAvailable ? "🟢" : "🌙";
  container.appendChild(icon);

  const textWrap = document.createElement(compact ? "span" : "div");
  if (compact) textWrap.className = "availability-compact-text";

  const title = document.createElement(compact ? "span" : "p");
  title.className = compact ? "" : "availability-badge-title";
  title.setAttribute("data-th", isAvailable ? "ว่างตอบกลับ" : "กำลังทำงานประจำ");
  title.setAttribute("data-en", isAvailable ? "Available now" : "At my day job right now");
  textWrap.appendChild(title);

  if (!compact) {
    const sub = document.createElement("p");
    sub.className = "availability-badge-sub";
    sub.setAttribute(
      "data-th",
      isAvailable ? "ตอบกลับไว ภายในไม่กี่ชั่วโมง" : `ตอบกลับช้าหน่อย มักจะตอบหลัง ${AVAILABILITY_CUTOFF_HOUR}:00 น.`
    );
    sub.setAttribute(
      "data-en",
      isAvailable ? "Quick replies, usually within a few hours" : `Slower to reply — usually after ${AVAILABILITY_CUTOFF_HOUR}:00`
    );
    textWrap.appendChild(sub);

    const note = document.createElement("p");
    note.className = "availability-badge-note";
    note.setAttribute("data-th", "ส่งข้อความได้ตลอดเวลา ระบบแจ้งเตือนทันทีที่ส่ง");
    note.setAttribute("data-en", "You can send a message anytime — I get notified the moment it arrives");
    textWrap.appendChild(note);
  }

  container.appendChild(textWrap);
  applyLanguage();
}

/* ---------------- Escape ปิดทั้งไลท์บ็อกซ์และ hire modal (ถ้ามีในหน้านี้) ---------------- */
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (lightbox.classList.contains("is-open")) closeLightbox();
  if (resumeModal.classList.contains("is-open")) closeResumeModal();
  if (typeof closeHireModal === "function" && document.getElementById("hireModal")?.classList.contains("is-open")) {
    closeHireModal();
  }
});

/* ============================================================
   RESUME MODAL — ดูอย่างเดียวในนี้ (ฝัง PDF) + ปุ่มดาวน์โหลดแยกต่างหาก
   ใช้ร่วมกันทั้ง index.html และ about.html
   ============================================================ */
const resumeModal = document.getElementById("resumeModal");
const resumeFrame = document.getElementById("resumeFrame");

function openResumeModal() {
  document.getElementById("resumeModalTitle").setAttribute("data-th", RESUME_DATA.fileName_th);
  document.getElementById("resumeModalTitle").setAttribute("data-en", RESUME_DATA.fileName_en);
  document.getElementById("resumeDownloadBtn").href = RESUME_DATA.fileUrl;
  resumeFrame.src = RESUME_DATA.fileUrl;
  resumeModal.classList.add("is-open");
  resumeModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  applyLanguage();
}

function closeResumeModal() {
  resumeModal.classList.remove("is-open");
  resumeModal.setAttribute("aria-hidden", "true");
  resumeFrame.src = ""; // เลิกโหลด PDF ทันทีที่ปิด ไม่ค้างอยู่เบื้องหลัง
  document.body.style.overflow = "";
}

document.getElementById("resumeModalClose").addEventListener("click", closeResumeModal);
resumeModal.addEventListener("click", (e) => { if (e.target === resumeModal) closeResumeModal(); });

// ปุ่ม "ดูเรซูเม่" ในนาวบาร์ (มีทั้ง 2 หน้า)
document.getElementById("navResumeBtn").addEventListener("click", openResumeModal);

// ปุ่มใน Dossier (มีเฉพาะหน้า about.html) — เช็คก่อนเพราะ common.js โหลดในหน้า index.html ด้วย
document.getElementById("dossierResumeBtn")?.addEventListener("click", openResumeModal);
document.getElementById("resumeViewBtn")?.addEventListener("click", openResumeModal);
