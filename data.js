/* ============================================================
   data.js — ข้อมูลผลงานทั้งหมด
   ------------------------------------------------------------
   ไฟล์นี้คือไฟล์เดียวที่ Nawee.R ต้องแก้ตอนมีข้อมูลจริง
   ไม่ต้องแตะ index.html / style.css / script.js เลย

   วิธีแก้ต่อ 1 ชิ้นงาน:
   - title_th / title_en   -> ชื่อคลิป/งาน (ไทย/อังกฤษ)
   - youtubeId             -> ใส่ ID ของวิดีโอ Unlisted บน YouTube
                              (ตัวอย่าง: https://youtu.be/XXXXXXXXXXX
                               -> youtubeId: "XXXXXXXXXXX")
                              ถ้ายังไม่มี ปล่อยเป็น "" ไว้ก่อนได้
                              เว็บจะโชว์การ์ดแบบพรีวิวนิ่งๆ แทนอัตโนมัติ
   - driveLink             -> ลิงก์ Google Drive ไฟล์เต็ม/คุณภาพสูง
   - duration              -> โชว์เป็นตัวเลขไทม์โค้ด ใส่ตามจริง (mm:ss)
   - tag                   -> ใช้กำหนดสีพื้นการ์ด placeholder เท่านั้น
                              (พอมีลิงก์จริงจะไม่ใช้สีนี้ ไม่ต้องซีเรียส)

   เพิ่ม/ลบชิ้นงานในหมวดไหน ก็เพิ่ม/ลบ object ในอาเรย์ items ของหมวดนั้น
   ไม่ต้องแก้ที่อื่น ระบบจะเรนเดอร์ตามจำนวนที่ใส่จริงเสมอ
   ============================================================ */

// ---------- ตั้งค่าจำนวนที่โชว์ก่อนกด "ดูทั้งหมด" ----------
const CURATED_LIMIT = 8;

// ---------- ตัวช่วยสร้างชิ้นงาน placeholder ให้เร็ว ----------
function makeItem(n, prefix_th, prefix_en, tag, orientation) {
  return {
    id: `${tag}-${orientation || "h"}-${n}`,
    title_th: `${prefix_th} #${n} (ใส่ชื่อจริงทีหลัง)`,
    title_en: `${prefix_en} #${n} (replace with real title)`,
    youtubeId: "",              // ← ใส่ YouTube Unlisted ID ตอนมีจริง
    driveLink: "#",             // ← ใส่ลิงก์ Google Drive ตอนมีจริง
    duration: "00:45",
    tag: tag,
    orientation: orientation || "h" // "h" = 16:9, "v" = 9:16
  };
}

// ---------- DEMO REEL (Hero) ----------
const DEMO_REEL = {
  title_th: "โชว์รีล 2026",
  title_en: "Demo Reel 2026",
  duration: "00:52",
  youtubeId: "",   // ← ใส่ YouTube Unlisted ID ของ Demo Reel
  driveLink: "#"
};

// ---------- แท็บ VIDEO: แบ่งโซนแนวนอน / แนวตั้ง แล้วแยกหมวดย่อยในแต่ละโซน ----------
// ชื่อหมวดย่อยด้านล่างเป็นตัวอย่างจากสเปก ให้เปลี่ยนเป็นชื่อจริงได้เลย
const VIDEO_DATA = {
  zones: [
    {
      id: "horizontal",
      label_th: "แนวนอน (16:9)",
      label_en: "Horizontal (16:9)",
      subcategories: [
        {
          id: "comedy",
          name_th: "ตลก",
          name_en: "Comedy",
          items: Array.from({ length: 10 }, (_, i) =>
            makeItem(i + 1, "คลิปตลก", "Comedy clip", "comedy", "h")
          )
        },
        {
          id: "education",
          name_th: "ความรู้",
          name_en: "Educational",
          items: Array.from({ length: 12 }, (_, i) =>
            makeItem(i + 1, "คลิปให้ความรู้", "Educational clip", "education", "h")
          )
        },
        {
          id: "ads",
          name_th: "โฆษณา",
          name_en: "Advertising",
          items: Array.from({ length: 9 }, (_, i) =>
            makeItem(i + 1, "งานโฆษณา", "Ad piece", "ads", "h")
          )
        },
        {
          id: "highlight",
          name_th: "ไฮไลท์",
          name_en: "Highlights",
          items: Array.from({ length: 11 }, (_, i) =>
            makeItem(i + 1, "ไฮไลท์", "Highlight reel", "highlight", "h")
          )
        }
      ]
    },
    {
      id: "vertical",
      label_th: "แนวตั้ง (9:16)",
      label_en: "Vertical (9:16)",
      subcategories: [
        {
          id: "comedy-v",
          name_th: "ตลก",
          name_en: "Comedy",
          items: Array.from({ length: 8 }, (_, i) =>
            makeItem(i + 1, "คลิปตลกแนวตั้ง", "Vertical comedy", "comedy", "v")
          )
        },
        {
          id: "education-v",
          name_th: "ความรู้",
          name_en: "Educational",
          items: Array.from({ length: 7 }, (_, i) =>
            makeItem(i + 1, "ความรู้แนวตั้ง", "Vertical educational", "education", "v")
          )
        },
        {
          id: "highlight-v",
          name_th: "ไฮไลท์",
          name_en: "Highlights",
          items: Array.from({ length: 6 }, (_, i) =>
            makeItem(i + 1, "ไฮไลท์แนวตั้ง", "Vertical highlight", "highlight", "v")
          )
        }
      ]
    }
  ]
};

// ---------- แท็บอื่นๆ ----------
const MOTION_GRAPHICS_DATA = {
  items: Array.from({ length: 7 }, (_, i) =>
    makeItem(i + 1, "โมชั่นกราฟิก", "Motion graphic", "motion", "h")
  )
};

const GRAPHIC_DESIGN_DATA = {
  // งานกราฟิกเป็นภาพนิ่ง ใช้ type: "image"
  // orientation กำหนดขนาดการ์ดใน contact-sheet grid ให้ตรงสัดส่วนไฟล์จริง:
  //   "h" = แนวนอน (การ์ดกว้าง), "v" = แนวตั้ง (การ์ดสูง), "sq" = สี่เหลี่ยมจัตุรัส
  //   ตอนใส่งานจริง เปลี่ยนค่านี้ให้ตรงกับสัดส่วนไฟล์จริงของแต่ละชิ้น
  items: Array.from({ length: 14 }, (_, i) => ({
    id: `graphic-${i + 1}`,
    title_th: `งานกราฟิก #${i + 1} (ใส่ชื่อจริงทีหลัง)`,
    title_en: `Graphic piece #${i + 1} (replace later)`,
    driveLink: "#",
    tag: "graphic",
    type: "image",
    orientation: ["sq", "h", "v", "sq"][i % 4]
  }))
};

const THREE_D_DATA = {
  items: Array.from({ length: 6 }, (_, i) =>
    makeItem(i + 1, "งาน 3D", "3D piece", "3d", "h")
  )
};

const PHOTO_STYLE_DATA = {
  // orientation: "h"/"v"/"sq" ตามสัดส่วนภาพจริง (ดูคำอธิบายที่ GRAPHIC_DESIGN_DATA ด้านบน)
  items: Array.from({ length: 10 }, (_, i) => ({
    id: `photo-${i + 1}`,
    title_th: `สไตล์ภาพ #${i + 1} (ใส่ชื่อจริงทีหลัง)`,
    title_en: `Photo style #${i + 1} (replace later)`,
    driveLink: "#",
    tag: "photo",
    type: "image",
    orientation: ["v", "sq", "h", "v"][i % 4]
  }))
};

// ---------- EDITOR'S PICK: หยิบงานเด่นจากทุกมีเดียมาผสมกัน ----------
// วิธีแก้ทีหลัง: ลบ/เพิ่มบรรทัดในนี้ โดยอ้าง id จากหมวดข้างบน
const EDITORS_PICK_IDS = [
  "comedy-h-1",
  "education-h-1",
  "ads-h-1",
  "motion-h-1",
  "graphic-1",
  "highlight-h-1",
  "3d-h-1",
  "photo-1"
];

/* ============================================================
   ส่วนที่ 2 — DOSSIER
   ทุกอย่างข้างล่างนี้เป็น PLACEHOLDER ทั้งหมด ใส่ของจริงแทนได้เลย
   ============================================================ */

// ---------- EXHIBIT 01: PROFILE ----------
// ← แก้ bio / role / tags ให้เป็นของจริง รูปโปรไฟล์ยังไม่ใส่ก็ได้ (มีวงกลมอักษรย่อแทนไปก่อน)
const PROFILE_DATA = {
  name: "Nawee.R",
  initials: "NR",
  role_th: "นักตัดต่อวิดีโอ / Motion Designer (ใส่ตำแหน่งจริงทีหลัง)",
  role_en: "Video Editor / Motion Designer (replace with real title)",
  bio_th:
    "ใส่ประวัติย่อจริงตรงนี้ 3-4 บรรทัด เช่น สายงานที่ถนัด สไตล์การทำงาน และสิ่งที่ทำให้งานของคุณต่างจากคนอื่น (ใส่ข้อมูลจริงทีหลัง)",
  bio_en:
    "Replace with a real 3-4 line bio: what you specialize in, how you work, and what makes your edits distinct. (Placeholder text)",
  tags: ["Video Editing", "Motion Graphics", "Color", "Storytelling"] // ← แก้แท็กความถนัดจริง
};

// ---------- ข้อมูลติดต่อโดยตรง ----------
// โชว์แบบ "กดค่อยเผย" บนสุดของหน้า Dossier กันบอทดูดอีเมล/เบอร์ไปสแปม
// อีเมลแยกเก็บเป็น 2 ท่อน (user/domain) แล้วค่อยประกอบกันตอนกดเผยจริง กันการกราวด์ค้นแบบข้อความล้วนจากไฟล์นี้ตรงๆ
const CONTACT_INFO_DATA = {
  emailUser: "your.email", // ← ส่วนหน้า @ ของอีเมลจริง
  emailDomain: "example.com", // ← ส่วนหลัง @ ของอีเมลจริง
  phone: "08X-XXX-XXXX", // ← เบอร์โทรจริง
  lineId: "@your_line_id" // ← LINE ID จริง
};

// ---------- EXHIBIT 02: TIMELINE ----------
// ใช้ periodOut: "PRESENT" สำหรับงานที่ยังทำอยู่ตอนนี้
// เพิ่ม/ลบ object ในอาเรย์นี้ได้ตามจำนวนงานจริง เรียงจากล่าสุดไปเก่าสุด
const TIMELINE_DATA = [
  {
    id: "job-1",
    periodIn: "25XX",
    periodOut: "PRESENT",
    role_th: "ตำแหน่งงานปัจจุบัน (ใส่จริงทีหลัง)",
    role_en: "Current role (replace later)",
    org_th: "ชื่อที่ทำงาน/ลูกค้า (ใส่จริงทีหลัง)",
    org_en: "Company / client name (replace later)",
    desc_th: "อธิบายสั้นๆ ว่ารับผิดชอบอะไร ผลงานเด่นคืออะไร",
    desc_en: "Short description of responsibilities and notable output."
  },
  {
    id: "job-2",
    periodIn: "25XX",
    periodOut: "25XX",
    role_th: "ตำแหน่งก่อนหน้า (ใส่จริงทีหลัง)",
    role_en: "Previous role (replace later)",
    org_th: "ชื่อที่ทำงาน/ลูกค้า (ใส่จริงทีหลัง)",
    org_en: "Company / client name (replace later)",
    desc_th: "อธิบายสั้นๆ ว่ารับผิดชอบอะไร ผลงานเด่นคืออะไร",
    desc_en: "Short description of responsibilities and notable output."
  },
  {
    id: "job-3",
    periodIn: "25XX",
    periodOut: "25XX",
    role_th: "จุดเริ่มต้น (ใส่จริงทีหลัง)",
    role_en: "Where it started (replace later)",
    org_th: "ชื่อที่ทำงาน/โปรเจกต์แรก (ใส่จริงทีหลัง)",
    org_en: "First job / project (replace later)",
    desc_th: "อธิบายสั้นๆ ว่าเริ่มต้นสายงานนี้ยังไง",
    desc_en: "Short description of how it began."
  }
];

// ---------- EXHIBIT 03: RESUME (ไฟล์ PDF ทางการ) ----------
// ← พอมีเรซูเม่ตัวจริง: เอาไฟล์ไปวางที่ assets/ แล้วเปลี่ยน fileUrl ให้ชี้ไฟล์นั้น
const RESUME_DATA = {
  fileUrl: "assets/NaweeR-Resume-PLACEHOLDER.pdf", // ← เปลี่ยนเป็น path ไฟล์จริง
  fileName_th: "ดาวน์โหลดเรซูเม่ (PDF)",
  fileName_en: "Download Resume (PDF)",
  note_th: "ไฟล์แนบสำหรับระบบ ATS ของบริษัท — ไม่มีลูกเล่น อ่านง่าย",
  note_en: "A plain ATS-friendly attachment — no styling tricks, easy to parse."
};

// ---------- EXHIBIT 04: คลิปแนะนำตัว/สัมภาษณ์ ----------
// สำคัญ: การ์ดนี้ห้าม auto-play และห้ามปนกับผลงานอื่นในทุกกรณี (ตามสเปก)
const INTERVIEW_DATA = {
  youtubeId: "", // ← ใส่ YouTube (Unlisted) ID ของคลิปแนะนำตัวจริง
  title_th: "คลิปแนะนำตัว",
  title_en: "Introduction Clip",
  duration: "01:30",
  note_th: "สำหรับบริษัทที่นัดสัมภาษณ์แล้วเท่านั้น",
  note_en: "For companies with a scheduled interview only.",
  desc_th: "ตอบคำถามสัมภาษณ์ทั่วไปสั้นๆ: จุดแข็ง จุดที่กำลังพัฒนา และสไตล์การทำงาน",
  desc_en: "A short walk-through of common interview questions: strengths, growth areas, and working style."
};

// ---------- EXHIBIT 05: รีวิวลูกค้า ----------
// แต่ละรีวิว = 1 แคปหน้าจอแชทจริง
// relatedItemId: อ้างอิง id ของผลงานจากด้านบนในไฟล์นี้ เพื่อให้ปุ่ม "ดูงานที่พูดถึง" ลิงก์ไปถูกจุด
//
// อาเรย์นี้ต้อง "ว่างเปล่า" ไว้ก่อนโดยตั้งใจ — ทั้งเซกชันรีวิวจะซ่อนตัวเองอัตโนมัติถ้าไม่มีข้อมูล
// (ไม่โชว์การ์ดตัวอย่าง/ปลอมให้เห็นเด็ดขาด) พอมีรีวิวจริง ให้ก็อปปี้ตัวอย่างที่คอมเมนต์ไว้ด้านล่าง
// ออกมาใส่ในอาเรย์นี้ทีละอัน แล้วแก้ค่าให้เป็นของจริง:
//
// const TESTIMONIALS_DATA = [
//   {
//     id: "review-1",
//     screenshotUrl: "assets/reviews/review-1.jpg", // ← path รูปแคปหน้าจอแชทจริง
//     clientName: "ชื่อลูกค้าจริง",
//     business_th: "ชื่อธุรกิจ/บริบทงาน",
//     business_en: "Business / project context",
//     date: "2026-08-01",
//     relatedItemId: "ads-h-1" // ← id ของผลงานที่ถูกพูดถึงจริง
//   }
// ];
const TESTIMONIALS_DATA = [];

/* ============================================================
   ส่วนที่ 3 — ฟอร์มขอจ้างงาน
   ============================================================ */

// ---------- ช่วงงบประมาณ (ตัวเลขเป็น PLACEHOLDER แก้เป็นราคาจริงได้เลย) ----------
// value คือค่าที่จะถูกบันทึกลง Google Sheet, label คือข้อความที่ลูกค้าเห็น
const BUDGET_RANGES = [
  { value: "under_2000", label_th: "ต่ำกว่า 2,000 บาท", label_en: "Under ฿2,000" },
  { value: "2000_5000", label_th: "2,000 - 5,000 บาท", label_en: "฿2,000 - ฿5,000" },
  { value: "5000_15000", label_th: "5,000 - 15,000 บาท", label_en: "฿5,000 - ฿15,000" },
  { value: "over_15000", label_th: "มากกว่า 15,000 บาท", label_en: "Over ฿15,000" }
];

// ---------- ช่องทางติดต่อกลับที่ให้ลูกค้าเลือก ----------
const CONTACT_METHODS = [
  { value: "email", label_th: "อีเมล", label_en: "Email", inputType: "email", placeholder: "you@email.com" },
  { value: "phone", label_th: "เบอร์โทร", label_en: "Phone", inputType: "tel", placeholder: "08X-XXX-XXXX" },
  { value: "line", label_th: "LINE ID", label_en: "LINE ID", inputType: "text", placeholder: "@your_line_id" }
];

// ---------- Google Sheet Web App URL ----------
// ← สำคัญมาก: เอา URL ที่ได้จากขั้นตอน Deploy Apps Script (ดูวิธีทำใน README.md)
//    มาวางแทนสตริงว่างด้านล่างนี้ ก่อนหน้านั้นฟอร์มจะยังส่งไม่ได้ (มีข้อความแจ้งเตือนไว้ให้)
const GOOGLE_SHEET_ENDPOINT = "";

/* ============================================================
   ส่วนที่ 5 — รีดีไซน์ (โปรแกรมที่ใช้ / สถานะตอบกลับ / กันสแปม)
   ============================================================ */

// ---------- โปรแกรมที่ใช้ทำงาน (โชว์เป็นแถวไอคอนสไตล์ Dock ใน Dossier) ----------
// slug คือชื่อไอคอนใน Simple Icons (https://simpleicons.org) โหลดผ่าน CDN โดยตรง ไม่ต้องมีไฟล์ในเครื่อง
// อยากเพิ่ม/ลดโปรแกรม แก้อาเรย์นี้ได้เลย (หา slug ใหม่ได้จากเว็บ simpleicons.org)
// หมายเหตุ: CapCut ยังไม่มีไอคอนใน Simple Icons ตอนนี้ เลยข้ามไปก่อนตามที่ตกลงกัน
const TOOLS_DATA = [
  { name: "Photoshop", slug: "adobephotoshop" },
  { name: "Premiere Pro", slug: "adobepremierepro" },
  { name: "Illustrator", slug: "adobeillustrator" },
  { name: "After Effects", slug: "adobeaftereffects" },
  { name: "Canva", slug: "canva" }
];

// ---------- สถานะความเร็วในการตอบกลับ ----------
// เปลี่ยนเวลาตัดที่นี่ที่เดียว (ตัวแปรเดียว ไม่กระจายหลายจุดในโค้ด) หน่วยเป็นชั่วโมงแบบ 24 ชม.
// ระบบใช้เวลาไทย (Asia/Bangkok) เสมอ ไม่ว่าลูกค้าจะเปิดเว็บจากโซนเวลาไหนก็ตาม
const AVAILABILITY_CUTOFF_HOUR = 18;

// ---------- ชื่อฟิลด์ honeypot (กันสแปมในฟอร์ม ไม่ใช้ captcha) ----------
// ต้องตรงกับชื่อฟิลด์ที่เช็คฝั่ง Apps Script (ดู apps-script.gs -> HONEYPOT_FIELD) ห้ามเปลี่ยนโดยไม่แก้อีกฝั่งด้วย
const HONEYPOT_FIELD_NAME = "companyWebsite";
