/* ============================================================
   portfolio.js — เฉพาะหน้า index.html (โชว์ผลงาน)
   โหลดหลัง data.js และ common.js เสมอ
   ============================================================ */

/* ---------------- สถานะตอบกลับแบบย่อในนาวบาร์ ---------------- */
renderAvailabilityBadge(document.getElementById("navAvailability"), true);

/* ---------------- HERO: fake scrub readout + play ---------------- */
(function initHero() {
  document.getElementById("heroTitle").textContent = DEMO_REEL.title_th;
  document.querySelector("#hero .hero-title").setAttribute("data-th", DEMO_REEL.title_th);
  document.querySelector("#hero .hero-title").setAttribute("data-en", DEMO_REEL.title_en);
  document.getElementById("scrubTotal").textContent = DEMO_REEL.duration;

  const playBtn = document.getElementById("heroPlay");
  playBtn.addEventListener("click", () => {
    if (DEMO_REEL.youtubeId) {
      openLightboxVideo(DEMO_REEL.youtubeId, DEMO_REEL.title_th);
    } else {
      // ยังไม่มีลิงก์จริง แจ้งเตือนแบบไม่รบกวน
      playBtn.animate(
        [{ transform: "translate(-50%,-50%) scale(1)" }, { transform: "translate(-50%,-50%) scale(0.9)" }, { transform: "translate(-50%,-50%) scale(1)" }],
        { duration: 200 }
      );
    }
  });

  // สคับบาร์ขยับเบาๆ เพื่อความมีชีวิตชีวา (ล้วนเป็นภาพลวงจนกว่าจะมีวิดีโอจริง)
  let t = 0;
  const fill = document.getElementById("scrubFill");
  const current = document.getElementById("scrubCurrent");
  setInterval(() => {
    t = (t + 1) % 100;
    fill.style.width = t + "%";
    const secs = Math.floor((t / 100) * 52);
    current.textContent = "00:" + String(secs).padStart(2, "0");
  }, 300);
})();

/* ---------------- Card factory ---------------- */
function createCard(item) {
  const card = document.createElement("div");
  const orientationClass =
    item.orientation === "v" ? " card--vertical" : item.orientation === "sq" ? " card--square" : "";
  const hasContent = itemHasContent(item);
  card.className = "card" + orientationClass + (hasContent ? "" : " card--coming-soon");

  const media = document.createElement("div");
  media.className = "card-media";
  media.style.background = tagGradient(item.tag);

  if (!hasContent) {
    const soon = document.createElement("div");
    soon.className = "card-coming-soon-badge mono";
    soon.setAttribute("data-th", "เร็วๆ นี้");
    soon.setAttribute("data-en", "Coming soon");
    media.appendChild(soon);
  }

  const dot = document.createElement("div");
  dot.className = "card-play-dot";
  media.appendChild(dot);

  if (hasContent) {
    const noclip = document.createElement("div");
    noclip.className = "card-noclip";
    noclip.textContent = "ตัวอย่าง YouTube จะเล่นที่นี่";
    media.appendChild(noclip);
  }

  if (item.type !== "image" && item.duration && hasContent) {
    const badge = document.createElement("div");
    badge.className = "card-badge mono";
    badge.textContent = item.duration;
    media.appendChild(badge);
  }

  card.appendChild(media);

  const info = document.createElement("div");
  info.className = "card-info";
  const title = document.createElement("p");
  title.className = "card-title";
  title.setAttribute("data-th", item.title_th);
  title.setAttribute("data-en", item.title_en);
  title.textContent = currentLang === "th" ? item.title_th : item.title_en;
  info.appendChild(title);

  const tag = document.createElement("span");
  tag.className = "card-tag";
  tag.textContent = item.tag;
  info.appendChild(tag);

  card.appendChild(info);

  if (hasContent) {
    attachCardBehavior(card, media, item);
  }
  return card;
}

/* ---------------- Hover-to-play / tap-to-preview ---------------- */
/* ยืนยัน: iframe YouTube ถูกสร้างขึ้นเฉพาะตอน mouseenter จริงๆ เท่านั้น (ไม่มีการสร้างล่วงหน้าทั้งหมดพร้อมกัน)
   และถูกลบทิ้งทันทีตอน mouseleave — การ์ดที่ยังไม่ hover จะไม่มี iframe ค้างอยู่ใน DOM เลย */
function attachCardBehavior(card, mediaEl, item) {
  const hasVideo = item.type !== "image" && item.youtubeId;

  function injectPreview() {
    if (mediaEl.querySelector("iframe")) return;
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${item.youtubeId}?autoplay=1&mute=1&controls=0&modestbranding=1&playsinline=1&loop=1&playlist=${item.youtubeId}`;
    iframe.allow = "autoplay; encrypted-media";
    mediaEl.appendChild(iframe);
  }
  function removePreview() {
    const f = mediaEl.querySelector("iframe");
    if (f) f.remove();
  }
  function openFull() {
    if (item.type === "image") {
      openLightboxImage(item);
    } else if (item.youtubeId) {
      openLightboxVideo(item.youtubeId, currentLang === "th" ? item.title_th : item.title_en, item);
    } else if (item.driveLink && item.driveLink !== "#") {
      window.open(item.driveLink, "_blank");
    }
  }

  if (isHoverCapable) {
    if (hasVideo) {
      card.addEventListener("mouseenter", injectPreview);
      card.addEventListener("mouseleave", removePreview);
    }
    card.addEventListener("click", openFull);
  } else {
    // มือถือ: แตะแรก = พรีวิว, แตะสอง = เปิดเต็ม
    let previewed = false;
    card.addEventListener("click", (e) => {
      if (hasVideo && !previewed) {
        e.preventDefault();
        injectPreview();
        previewed = true;
        return;
      }
      openFull();
    });
  }
}

/* ---------------- Curated grid w/ "view all" ---------------- */
function renderRow(container, items, limit = CURATED_LIMIT) {
  container.innerHTML = "";
  const shown = items.slice(0, limit);
  shown.forEach((item) => container.appendChild(createCard(item)));

  if (items.length > limit) {
    const wrap = document.createElement("div");
    wrap.className = "row-more";
    const btn = document.createElement("button");
    btn.className = "btn-viewall mono";
    btn.setAttribute("data-th", `ดูทั้งหมด (${items.length})`);
    btn.setAttribute("data-en", `View all (${items.length})`);
    btn.textContent = currentLang === "th" ? `ดูทั้งหมด (${items.length})` : `View all (${items.length})`;
    let expanded = false;
    btn.addEventListener("click", () => {
      expanded = !expanded;
      const list = expanded ? items : items.slice(0, limit);
      container.innerHTML = "";
      list.forEach((item) => container.appendChild(createCard(item)));
      btn.setAttribute("data-th", expanded ? "ย่อกลับ" : `ดูทั้งหมด (${items.length})`);
      btn.setAttribute("data-en", expanded ? "Show less" : `View all (${items.length})`);
      applyLanguage();
      container.parentElement.appendChild(wrap); // keep button after row
    });
    container.insertAdjacentElement("afterend", wrap);
    wrap.appendChild(btn);
  }
}

function renderGrid(container, items) {
  container.innerHTML = "";
  items.forEach((item) => container.appendChild(createCard(item)));
}

/* ---------------- Lazy render: เลื่อนใกล้จอค่อยสร้างการ์ด (กันเว็บหน่วงตอนผลงานเยอะ) ----------------
   ใช้ IntersectionObserver แทนการสร้างการ์ดทั้งหมดพร้อมกันตอนโหลดหน้า
   ผลพลอยได้: กลุ่มที่อยู่ในแท็บที่ยังไม่ถูกเปิด (display:none) จะไม่ intersect เลย
   จึงยังไม่ถูกสร้างจนกว่าจะสลับไปแท็บนั้นจริงๆ ด้วย */
function lazyRenderInto(container, renderFn) {
  const skeleton = document.createElement("div");
  skeleton.className = "grid-skeleton";
  for (let i = 0; i < 4; i++) {
    const block = document.createElement("div");
    block.className = "grid-skeleton-block";
    skeleton.appendChild(block);
  }
  container.appendChild(skeleton);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          observer.unobserve(container);
          skeleton.remove();
          renderFn();
        }
      });
    },
    { rootMargin: "600px 0px", threshold: 0.01 }
  );
  observer.observe(container);
}

/* ---------------- หัวข้อกลุ่มผลงาน: ชื่อหมวดสั้นๆ (ไม่มีเลขกำกับม้วน/วงเล็บเหลี่ยมนำหน้าแล้ว) ---------------- */
function renderSectionHeader(container, name_th, name_en) {
  container.innerHTML = "";
  const label = document.createElement("h2");
  label.className = "reel-label mono";
  label.setAttribute("data-th", name_th);
  label.setAttribute("data-en", name_en.toUpperCase());
  container.appendChild(label);
}

/* ---------------- Build: Editor's Pick (เล็ก โชว์แรกสุด ไม่ lazy) ---------------- */
(function renderEditorsPick() {
  renderSectionHeader(document.getElementById("editorsPickHeader"), "งานเด่นที่คัดสรร", "Editor's Pick");
  const allItems = collectAllItemsById();
  const picks = EDITORS_PICK_IDS.map((id) => allItems[id]).filter(Boolean);
  renderRow(document.getElementById("editorsPickRow"), picks, picks.length);
})();

/* ---------------- Build: Video tab (zones + subcategory grids, lazy ทีละกลุ่ม) ---------------- */
(function renderVideoZones() {
  const wrap = document.getElementById("videoZones");
  VIDEO_DATA.zones.forEach((zone) => {
    const zoneBlock = document.createElement("div");
    zoneBlock.className = "zone-block";

    const label = document.createElement("div");
    label.className = "zone-label";
    label.setAttribute("data-th", zone.label_th);
    label.setAttribute("data-en", zone.label_en);
    zoneBlock.appendChild(label);

    zone.subcategories.forEach((sub) => {
      const section = document.createElement("div");
      section.className = "row-section";

      const header = document.createElement("div");
      header.className = "row-header";
      section.appendChild(header);
      renderSectionHeader(header, sub.name_th, sub.name_en);

      const row = document.createElement("div");
      row.className = "contact-grid";
      section.appendChild(row);
      zoneBlock.appendChild(section);

      lazyRenderInto(row, () => renderRow(row, sub.items));
    });

    wrap.appendChild(zoneBlock);
  });
})();

/* ---------------- Build: other tabs (lazy การ์ดตอนเปิดแท็บ/เลื่อนถึง) ---------------- */
/* ไม่มี header ซ้ำในแต่ละแท็บ เพราะปุ่มแท็บ (Motion/Graphic/3D/Photo) บอกอยู่แล้วว่ากำลังดูอะไร */
const motionRowEl = document.getElementById("motionRow");
const threeDRowEl = document.getElementById("threeDRow");
const graphicGridEl = document.getElementById("graphicGrid");
const photoGridEl = document.getElementById("photoGrid");

lazyRenderInto(motionRowEl, () => renderRow(motionRowEl, MOTION_GRAPHICS_DATA.items));
lazyRenderInto(threeDRowEl, () => renderRow(threeDRowEl, THREE_D_DATA.items));
lazyRenderInto(graphicGridEl, () => renderGrid(graphicGridEl, GRAPHIC_DESIGN_DATA.items));
lazyRenderInto(photoGridEl, () => renderGrid(photoGridEl, PHOTO_STYLE_DATA.items));

/* ---------------- Tab switching ---------------- */
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("is-active"));
    document.getElementById(`panel-${btn.dataset.tab}`).classList.add("is-active");
  });
});

/* ---------------- Init ---------------- */
applyLanguage();
