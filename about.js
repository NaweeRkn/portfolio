/* ============================================================
   about.js — เฉพาะหน้า about.html (Dossier + เรซูเม่ + ติดต่อ + คลิปสัมภาษณ์)
   โหลดหลัง data.js และ common.js เสมอ
   ============================================================ */

/* ---------------- สถานะตอบกลับแบบย่อในนาวบาร์ ---------------- */
renderAvailabilityBadge(document.getElementById("navAvailability"), true);

/* ---------------- Exhibit 01: Profile ---------------- */
(function renderProfile() {
  document.getElementById("profileAvatar").textContent = PROFILE_DATA.initials;
  document.getElementById("profileName").textContent = PROFILE_DATA.name;

  const role = document.getElementById("profileRole");
  role.setAttribute("data-th", PROFILE_DATA.role_th);
  role.setAttribute("data-en", PROFILE_DATA.role_en);

  const bio = document.getElementById("profileBio");
  bio.setAttribute("data-th", PROFILE_DATA.bio_th);
  bio.setAttribute("data-en", PROFILE_DATA.bio_en);

  const tagsWrap = document.getElementById("profileTags");
  PROFILE_DATA.tags.forEach((tag) => {
    const el = document.createElement("span");
    el.className = "profile-tag mono";
    el.textContent = tag;
    tagsWrap.appendChild(el);
  });

  const dockWrap = document.getElementById("toolDock");
  TOOLS_DATA.forEach((tool) => {
    const item = document.createElement("div");
    item.className = "tool-dock-item";
    item.title = tool.name;
    const img = document.createElement("img");
    img.src = `https://cdn.simpleicons.org/${tool.slug}`;
    img.alt = tool.name;
    img.loading = "lazy";
    item.appendChild(img);
    dockWrap.appendChild(item);
  });
})();

/* ---------------- Exhibit 02: Timeline ---------------- */
(function renderTimeline() {
  const wrap = document.getElementById("timelineList");
  TIMELINE_DATA.forEach((job) => {
    const item = document.createElement("div");
    item.className = "timeline-item";

    const period = document.createElement("p");
    period.className = "timeline-period mono";
    period.textContent = `IN ${job.periodIn} — OUT ${job.periodOut}`;
    item.appendChild(period);

    const role = document.createElement("p");
    role.className = "timeline-role";
    role.setAttribute("data-th", job.role_th);
    role.setAttribute("data-en", job.role_en);
    item.appendChild(role);

    const org = document.createElement("p");
    org.className = "timeline-org";
    org.setAttribute("data-th", job.org_th);
    org.setAttribute("data-en", job.org_en);
    item.appendChild(org);

    const desc = document.createElement("p");
    desc.className = "timeline-desc";
    desc.setAttribute("data-th", job.desc_th);
    desc.setAttribute("data-en", job.desc_en);
    item.appendChild(desc);

    wrap.appendChild(item);
  });
})();

/* ---------------- ข้อมูลติดต่อโดยตรง (บนสุดของหน้า Dossier, กันบอทด้วยปุ่มกดค่อยเผย) ---------------- */
(function renderContactStrip() {
  const wrap = document.getElementById("contactStrip");

  const channels = [
    {
      icon: "✉️",
      label_th: "อีเมล",
      label_en: "Email",
      reveal_th: "แสดงอีเมล",
      reveal_en: "Show email",
      getValue: () => `${CONTACT_INFO_DATA.emailUser}@${CONTACT_INFO_DATA.emailDomain}`,
      hrefPrefix: "mailto:"
    },
    {
      icon: "📞",
      label_th: "เบอร์โทร",
      label_en: "Phone",
      reveal_th: "แสดงเบอร์",
      reveal_en: "Show phone",
      getValue: () => CONTACT_INFO_DATA.phone,
      hrefPrefix: "tel:"
    },
    {
      icon: "💬",
      label_th: "LINE",
      label_en: "LINE",
      reveal_th: "แสดง LINE ID",
      reveal_en: "Show LINE ID",
      getValue: () => CONTACT_INFO_DATA.lineId,
      hrefPrefix: null // LINE ID ไม่ใช่ URL คลิกได้ตรงๆ แค่โชว์ข้อความให้ก็อปปี้
    }
  ];

  channels.forEach((ch) => {
    const row = document.createElement("div");
    row.className = "contact-row";

    const label = document.createElement("span");
    label.className = "contact-row-label";
    label.innerHTML = `<span class="contact-row-icon">${ch.icon}</span>`;
    const labelText = document.createElement("span");
    labelText.setAttribute("data-th", ch.label_th);
    labelText.setAttribute("data-en", ch.label_en);
    label.appendChild(labelText);
    row.appendChild(label);

    const revealBtn = document.createElement("button");
    revealBtn.type = "button";
    revealBtn.className = "contact-reveal-btn mono";
    revealBtn.setAttribute("data-th", ch.reveal_th);
    revealBtn.setAttribute("data-en", ch.reveal_en);
    revealBtn.addEventListener("click", () => {
      const value = ch.getValue();
      let revealed;
      if (ch.hrefPrefix) {
        revealed = document.createElement("a");
        revealed.href = ch.hrefPrefix + value;
      } else {
        revealed = document.createElement("span");
      }
      revealed.className = "contact-row-value mono";
      revealed.textContent = value;
      revealBtn.replaceWith(revealed);
    });
    row.appendChild(revealBtn);

    wrap.appendChild(row);
  });
})();
(function renderResume() {
  const nameEl = document.getElementById("resumeName");
  nameEl.setAttribute("data-th", RESUME_DATA.fileName_th);
  nameEl.setAttribute("data-en", RESUME_DATA.fileName_en);

  const noteEl = document.getElementById("resumeNote");
  noteEl.setAttribute("data-th", RESUME_DATA.note_th);
  noteEl.setAttribute("data-en", RESUME_DATA.note_en);
})();

/* ---------------- Exhibit 04: Interview clip (กดเปิดเท่านั้น ห้าม auto-play) ---------------- */
(function renderInterview() {
  document.getElementById("interviewDuration").textContent = INTERVIEW_DATA.duration;

  const flag = document.getElementById("interviewFlag");
  flag.setAttribute("data-th", INTERVIEW_DATA.note_th);
  flag.setAttribute("data-en", INTERVIEW_DATA.note_en);

  const title = document.getElementById("interviewTitle");
  title.setAttribute("data-th", INTERVIEW_DATA.title_th);
  title.setAttribute("data-en", INTERVIEW_DATA.title_en);

  const desc = document.getElementById("interviewDesc");
  desc.setAttribute("data-th", INTERVIEW_DATA.desc_th);
  desc.setAttribute("data-en", INTERVIEW_DATA.desc_en);

  document.getElementById("interviewPlay").addEventListener("click", () => {
    if (INTERVIEW_DATA.youtubeId) {
      openLightboxVideo(INTERVIEW_DATA.youtubeId, currentLang === "th" ? INTERVIEW_DATA.title_th : INTERVIEW_DATA.title_en);
    } else {
      // ยังไม่มีลิงก์จริง สั่นเบาๆ แทนการเปิดวิดีโอเสีย
      const btn = document.getElementById("interviewPlay");
      btn.animate(
        [{ transform: "scale(1)" }, { transform: "scale(0.96)" }, { transform: "scale(1)" }],
        { duration: 180 }
      );
    }
  });
})();

/* ---------------- Exhibit 05: Testimonials (ซ่อนตัวเองถ้ายังไม่มีข้อมูล) ---------------- */
(function renderTestimonials() {
  const section = document.getElementById("exhibitTestimonials");
  if (!TESTIMONIALS_DATA || TESTIMONIALS_DATA.length === 0) {
    section.style.display = "none";
    return;
  }

  const allItems = collectAllItemsById();
  const grid = document.getElementById("testimonialGrid");

  TESTIMONIALS_DATA.forEach((review) => {
    const card = document.createElement("div");
    card.className = "testimonial-card";

    const shot = document.createElement("div");
    shot.className = "testimonial-shot";
    if (review.screenshotUrl) {
      const img = document.createElement("img");
      img.src = review.screenshotUrl;
      img.alt = review.clientName;
      img.loading = "lazy";
      shot.appendChild(img);
    } else {
      const ph = document.createElement("div");
      ph.className = "testimonial-shot-placeholder";
      [90, 70, 85, 55].forEach((w) => {
        const bar = document.createElement("span");
        bar.style.width = w + "%";
        ph.appendChild(bar);
      });
      shot.appendChild(ph);
      const note = document.createElement("div");
      note.className = "testimonial-shot-note mono";
      note.textContent = "แคปหน้าจอแชทจริงจะแปะตรงนี้";
      shot.appendChild(note);
    }
    card.appendChild(shot);

    const info = document.createElement("div");
    info.className = "testimonial-info";

    const name = document.createElement("p");
    name.className = "testimonial-name";
    name.textContent = review.clientName;
    info.appendChild(name);

    const meta = document.createElement("p");
    meta.className = "testimonial-meta mono";
    meta.setAttribute("data-th", `${review.business_th} · ${review.date}`);
    meta.setAttribute("data-en", `${review.business_en} · ${review.date}`);
    info.appendChild(meta);

    const relatedItem = allItems[review.relatedItemId];
    if (relatedItem && itemHasContent(relatedItem)) {
      const link = document.createElement("button");
      link.className = "testimonial-link mono";
      link.setAttribute("data-th", "→ ดูงานที่พูดถึง");
      link.setAttribute("data-en", "→ View related work");
      link.addEventListener("click", () => {
        if (relatedItem.type === "image") {
          openLightboxImage(relatedItem);
        } else if (relatedItem.youtubeId) {
          openLightboxVideo(relatedItem.youtubeId, currentLang === "th" ? relatedItem.title_th : relatedItem.title_en, relatedItem);
        } else if (relatedItem.driveLink && relatedItem.driveLink !== "#") {
          window.open(relatedItem.driveLink, "_blank");
        }
      });
      info.appendChild(link);
    }

    card.appendChild(info);
    grid.appendChild(card);
  });
})();

/* ============================================================
   HIRE MODAL + ฟอร์มขอจ้างงาน
   ============================================================ */

const hireModal = document.getElementById("hireModal");
const hireForm = document.getElementById("hireForm");
const formStatus = document.getElementById("formStatus");
const referencedWorkBadge = document.getElementById("referencedWorkBadge");
const referencedWorkLabel = document.getElementById("referencedWorkLabel");
const fieldReferencedWork = document.getElementById("fieldReferencedWork");
let currentReferencedItem = null;

/* -------- สร้างตัวเลือกงบประมาณจาก BUDGET_RANGES -------- */
(function populateBudgetOptions() {
  const select = document.getElementById("fieldBudget");
  const placeholderOpt = document.createElement("option");
  placeholderOpt.value = "";
  placeholderOpt.disabled = true;
  placeholderOpt.selected = true;
  placeholderOpt.setAttribute("data-th", "เลือกช่วงงบประมาณ");
  placeholderOpt.setAttribute("data-en", "Select a budget range");
  select.appendChild(placeholderOpt);

  BUDGET_RANGES.forEach((range) => {
    const opt = document.createElement("option");
    opt.value = range.value;
    opt.setAttribute("data-th", range.label_th);
    opt.setAttribute("data-en", range.label_en);
    select.appendChild(opt);
  });
})();

/* -------- สร้างปุ่มเลือกช่องทางติดต่อกลับจาก CONTACT_METHODS -------- */
(function populateContactToggle() {
  const wrap = document.getElementById("contactToggle");
  CONTACT_METHODS.forEach((method, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "contact-opt" + (i === 0 ? " is-active" : "");
    btn.dataset.value = method.value;
    btn.setAttribute("data-th", method.label_th);
    btn.setAttribute("data-en", method.label_en);
    btn.addEventListener("click", () => selectContactMethod(method.value));
    wrap.appendChild(btn);
  });
})();

function selectContactMethod(value) {
  const method = CONTACT_METHODS.find((m) => m.value === value);
  if (!method) return;
  document.querySelectorAll(".contact-opt").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.value === value);
  });
  const input = document.getElementById("fieldContactValue");
  input.type = method.inputType;
  input.placeholder = method.placeholder;
  input.dataset.method = value;
}

/* -------- เปิด/ปิด Modal -------- */
function openHireModal(item) {
  currentReferencedItem = item || null;
  if (item) {
    const label = currentLang === "th" ? item.title_th : item.title_en;
    referencedWorkLabel.textContent = label;
    fieldReferencedWork.value = `${item.title_th} / ${item.title_en}`;
    referencedWorkBadge.style.display = "flex";
  } else {
    referencedWorkBadge.style.display = "none";
    fieldReferencedWork.value = "";
  }
  renderAvailabilityBadge(document.getElementById("modalAvailability"), false);
  hireModal.classList.add("is-open");
  hireModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  applyLanguage();
}

function closeHireModal() {
  hireModal.classList.remove("is-open");
  hireModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.getElementById("referencedWorkClear").addEventListener("click", () => {
  currentReferencedItem = null;
  fieldReferencedWork.value = "";
  referencedWorkBadge.style.display = "none";
});

document.getElementById("navHireBtn").addEventListener("click", (e) => {
  e.preventDefault();
  openHireModal(currentReferencedItem);
});
document.getElementById("dossierHireBtn").addEventListener("click", (e) => {
  e.preventDefault();
  openHireModal(currentReferencedItem);
});
document.getElementById("hireModalClose").addEventListener("click", closeHireModal);
hireModal.addEventListener("click", (e) => { if (e.target === hireModal) closeHireModal(); });

/* ตั้งค่าช่องทางติดต่อเริ่มต้นเป็นตัวแรกใน CONTACT_METHODS */
selectContactMethod(CONTACT_METHODS[0].value);

/* -------- ส่งฟอร์มไปยัง Google Sheet ผ่าน Apps Script Web App -------- */
hireForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const submitBtn = document.getElementById("hireSubmitBtn");
  formStatus.className = "form-status";
  formStatus.textContent = "";

  // Honeypot: ถ้าฟิลด์นี้มีค่า (คนจริงมองไม่เห็นเลยไม่กรอก) แปลว่าเป็นบอท — เงียบไว้เหมือนส่งสำเร็จ ไม่ยิง request จริง
  const honeypotValue = document.getElementById("fieldCompanyWebsite").value.trim();
  if (honeypotValue) {
    formStatus.classList.add("is-success");
    formStatus.setAttribute("data-th", "ส่งสำเร็จ! ขอบคุณที่ติดต่อมานะครับ เดี๋ยวจะรีบตอบกลับไป");
    formStatus.setAttribute("data-en", "Sent! Thanks for reaching out — I'll get back to you soon.");
    applyLanguage();
    hireForm.reset();
    setTimeout(closeHireModal, 1800);
    return;
  }

  // ยังไม่ได้ตั้งค่า Google Sheet — บอกตรงๆ แทนที่จะยิง request ทิ้งเปล่าๆ
  if (!GOOGLE_SHEET_ENDPOINT) {
    formStatus.classList.add("is-error");
    formStatus.setAttribute(
      "data-th",
      "ยังไม่ได้ตั้งค่า Google Sheet ปลายทาง — ดูวิธีตั้งค่าใน README.md แล้วใส่ URL ใน data.js (GOOGLE_SHEET_ENDPOINT)"
    );
    formStatus.setAttribute(
      "data-en",
      "Google Sheet endpoint isn't set up yet — see README.md and add the URL to data.js (GOOGLE_SHEET_ENDPOINT)"
    );
    applyLanguage();
    return;
  }

  const payload = new URLSearchParams();
  payload.append("clientName", document.getElementById("fieldClientName").value.trim());
  payload.append("contactMethod", document.getElementById("fieldContactValue").dataset.method || "");
  payload.append("contactValue", document.getElementById("fieldContactValue").value.trim());
  payload.append("budget", document.getElementById("fieldBudget").value);
  payload.append("deadline", document.getElementById("fieldDeadline").value);
  payload.append("brief", document.getElementById("fieldBrief").value.trim());
  payload.append("referenceLink", document.getElementById("fieldReferenceLink").value.trim());
  payload.append("referencedWork", fieldReferencedWork.value);
  payload.append("consentGiven", document.getElementById("fieldConsent").checked ? "yes" : "no");
  payload.append(HONEYPOT_FIELD_NAME, honeypotValue); // ควรว่างเปล่าเสมอตอนถึงจุดนี้ เผื่อไว้ให้ฝั่ง Apps Script เช็คซ้ำอีกชั้น
  payload.append("submittedAt", new Date().toISOString());
  payload.append("language", currentLang);

  submitBtn.disabled = true;
  formStatus.classList.add("is-loading");
  formStatus.setAttribute("data-th", "กำลังส่ง...");
  formStatus.setAttribute("data-en", "Sending...");
  applyLanguage();

  try {
    const res = await fetch(GOOGLE_SHEET_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: payload.toString()
    });

    // Apps Script อาจตอบกลับ opaque ในบางเคส แต่ถ้า fetch ไม่ throw ก็ถือว่าส่งถึงแล้ว
    let ok = res.ok;
    try {
      const data = await res.json();
      ok = data.result !== "error";
    } catch (_) {
      // เผื่อกรณีตอบกลับไม่ใช่ JSON ก็ยังอิงจาก res.ok ตามเดิม
    }

    if (!ok) throw new Error("Sheet responded with an error");

    formStatus.classList.remove("is-loading");
    formStatus.classList.add("is-success");
    formStatus.setAttribute("data-th", "ส่งสำเร็จ! ขอบคุณที่ติดต่อมานะครับ เดี๋ยวจะรีบตอบกลับไป");
    formStatus.setAttribute("data-en", "Sent! Thanks for reaching out — I'll get back to you soon.");
    applyLanguage();
    hireForm.reset();
    selectContactMethod(CONTACT_METHODS[0].value);
    currentReferencedItem = null;
    fieldReferencedWork.value = "";
    referencedWorkBadge.style.display = "none";
    setTimeout(closeHireModal, 2400);
  } catch (err) {
    formStatus.classList.remove("is-loading");
    formStatus.classList.add("is-error");
    formStatus.setAttribute(
      "data-th",
      "ส่งไม่สำเร็จ เช็คอินเทอร์เน็ตแล้วลองอีกครั้ง (ข้อมูลที่กรอกไว้ยังอยู่ครบ)"
    );
    formStatus.setAttribute(
      "data-en",
      "Couldn't send — check your connection and try again (your answers are still here)"
    );
    applyLanguage();
  } finally {
    submitBtn.disabled = false;
  }
});

/* ============================================================
   Scroll reveal แบบเบา (ไม่ pin หน้าจอค้าง) — แต่ละ exhibit ค่อย fade/slide เข้าตอนเลื่อนถึง
   ============================================================ */
(function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
})();

/* ============================================================
   แถบสกรับเบอร์แนวตั้งข้างจอ — ไล่เติมตามตำแหน่งเลื่อน สไตล์ไทม์ไลน์ตัดต่อ
   (ไม่ pin หน้าจอ แค่โชว์ตำแหน่งเลื่อนแบบไทม์โค้ด)
   ============================================================ */
(function initScrollRail() {
  const fill = document.getElementById("scrollRailFill");
  const timeLabel = document.getElementById("scrollRailTime");
  if (!fill) return;

  // แมปความคืบหน้าของการเลื่อนเป็น "ไทม์โค้ด" สมมติ ทั้งหน้าเทียบเท่าคลิปยาว 3:00 นาที
  const TOTAL_SECONDS = 180;
  let ticking = false;

  function update() {
    const scrollTop = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(1, Math.max(0, scrollTop / max)) : 0;

    fill.style.height = pct * 100 + "%";

    const secs = Math.floor(pct * TOTAL_SECONDS);
    const mm = String(Math.floor(secs / 60)).padStart(2, "0");
    const ss = String(secs % 60).padStart(2, "0");
    if (timeLabel) timeLabel.textContent = `${mm}:${ss}`;

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  update();
})();

/* ============================================================
   รับผู้มาเยือนข้ามหน้าจาก index.html: ?ref=<itemId>#hire หรือแค่ #hire
   ============================================================ */
(function handleIncomingHireLink() {
  const params = new URLSearchParams(window.location.search);
  const refId = params.get("ref");
  const wantsHire = window.location.hash === "#hire" || !!refId;
  if (!wantsHire) return;

  let refItem = null;
  if (refId) {
    const allItems = collectAllItemsById();
    refItem = allItems[refId] || null;
  }

  // รอให้ทุกอย่าง render และ apply ภาษาเสร็จก่อนค่อยเปิด modal
  setTimeout(() => openHireModal(refItem), 50);
})();

/* ---------------- Init ---------------- */
applyLanguage();
