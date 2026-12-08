/* ========================================================================= */
/* 1. FIELD DICTIONARY, MESSAGE TEMPLATES & GROUP DEFINITIONS               */
/* ========================================================================= */
const FIELD_DICTIONARY = {
  id: { label: "المعرف (ID)", group: "basic" },
  name: { label: "الاسم", group: "basic" },
  category: { label: "الفئة", group: "basic" },
  type: { label: "النوع", group: "basic" },
  city: { label: "المدينة", group: "basic" },
  area: { label: "المنطقة / الحي", group: "basic" },
  country: { label: "الدولة", group: "basic" },
  address: { label: "العنوان", group: "basic" },
  branches: { label: "عدد الفروع", group: "basic" },
  status: { label: "حالة التواصل", group: "basic", type: "status" },
  reply_outcome: { label: "نتيجة الرد", group: "basic", type: "outcome" },
  contacted_via: { label: "تم التواصل عبر", group: "basic" },
  last_contacted_at: { label: "آخر تواصل", group: "basic" },
  date: { label: "التاريخ", group: "basic" },

  // Contact & Links
  phone: { label: "رقم الهاتف", group: "contact", type: "phone" },
  whatsapp: { label: "واتساب", group: "contact", type: "url" },
  contact_email: {
    label: "البريد الإلكتروني",
    group: "contact",
    type: "email"
  },
  website: { label: "الموقع الإلكتروني", group: "contact", type: "url" },
  website_status: { label: "حالة الموقع", group: "contact" },
  instagram: { label: "إنستغرام", group: "contact", type: "url" },
  facebook: { label: "فيسبوك", group: "contact", type: "url" },
  tiktok: { label: "تيك توك", group: "contact", type: "url" },
  snapchat: { label: "سناب شات", group: "contact", type: "url" },
  twitter: { label: "تويتر / X", group: "contact", type: "url" },
  linkedin: { label: "لينكدإن", group: "contact", type: "url" },
  maps_url: { label: "رابط الخريطة", group: "contact", type: "url" },
  source: { label: "المصدر", group: "contact", type: "url" },
  careers_url: { label: "صفحة الوظائف", group: "contact", type: "url" },
  apply_url: { label: "رابط التقديم", group: "contact", type: "url" },
  best_channel: { label: "أفضل قناة تواصل", group: "contact" },
  best_route: { label: "أفضل مسار تواصل", group: "contact" },

  // Analysis, Scoring & Needs
  rating: { label: "التقييم", group: "analysis" },
  reviews_count: { label: "عدد المراجعات", group: "analysis" },
  followers: { label: "المتابعون", group: "analysis" },
  priority: { label: "الأولوية", group: "analysis" },
  priority_score: { label: "نقاط الأولوية", group: "analysis" },
  contact_priority: { label: "تصنيف الأولوية", group: "analysis" },
  contact_priority_rank: { label: "ترتيب التواصل", group: "analysis" },
  contact_first: { label: "ابدأ به أولاً؟", group: "analysis" },
  importance: { label: "الأهمية", group: "analysis" },
  importance_reason: { label: "سبب الأهمية", group: "analysis" },
  purchasing_power_pct: {
    label: "القدرة الشرائية التقديرية",
    group: "analysis"
  },
  purchasing_power_basis: {
    label: "أساس تقدير القدرة الشرائية",
    group: "analysis"
  },
  acceptance_probability: {
    label: "نسبة القبول المتوقعة (%)",
    group: "analysis"
  },
  acceptance_reason: { label: "تحليل نسبة القبول", group: "analysis" },
  needs: { label: "الاحتياج", group: "analysis" },
  need_actual: { label: "الاحتياج الفعلي", group: "analysis" },
  what_they_need: { label: "ما يحتاجونه", group: "analysis" },
  pain_point: { label: "نقطة الألم", group: "analysis" },
  why_now: { label: "لماذا الآن؟", group: "analysis" },
  capability: { label: "حجم وقدرة العميل", group: "analysis" },
  our_offer: { label: "عرضنا المقترح", group: "analysis" },
  orders_channel: { label: "قناة استقبال الطلبات", group: "analysis" },
  delivery: { label: "يوجد توصيل؟", group: "analysis" },
  open_roles: { label: "الوظائف المتاحة حالياً", group: "analysis" },
  hires_from_egypt: { label: "التوظيف من مصر", group: "analysis" },
  timezone_overlap: { label: "توافق التوقيت", group: "analysis" },
  english_bar: { label: "مستوى الإنجليزية المطلوب", group: "analysis" },
  evidence: { label: "الأدلة", group: "analysis" },
  evidence_level: { label: "مستوى التحقق", group: "analysis" },

  // Outreach Messages, Notes & Activity Log
  opening_line: {
    label: "الجملة الافتتاحية",
    group: "messages",
    type: "editable_msg"
  },
  message: {
    label: "رسالة التواصل المقترحة",
    group: "messages",
    type: "editable_msg"
  },
  approach_text: {
    label: "رسالة التقديم / التواصل",
    group: "messages",
    type: "editable_msg"
  },
  portfolio_note: { label: "ملاحظة البورتفوليو", group: "messages" },
  notes: { label: "ملاحظات المصدر", group: "messages" },
  quick_note: {
    label: "ملاحظاتي السريعة (محفوظة)",
    group: "messages",
    type: "editable_note"
  },
  activity_log: {
    label: "سجل النشاط",
    group: "messages",
    type: "activity_list"
  }
};

const MESSAGE_TEMPLATES = {
  direct_pitch:
    "السلام عليكم {name}، لاحظت نشاطكم في {city} ({category}). أساعد المشاريع المشابهة في تنظيم عرض المنتجات/الخدمات واستقبال الطلبات والاستفسارات بشكل أسرع ومنظم. هل يناسبكم أشارككم نموذج سريع في دقائق؟",
  follow_up_3d:
    "السلام عليكم {name}، حبيت أتابع مع حضراتكم بخصوص رسالتي السابقة بخصوص تنظيم الطلبات وتجربة العملاء في {city}. لو الوقت مناسب الآن يسعدني أشارككم التفاصيل."
};

const GROUP_TITLES = {
  basic: "📌 البيانات الأساسية",
  contact: "📞 قنوات التواصل والروابط",
  analysis: "📊 التحليل والتقييم",
  messages: "✉️ الرسائل والملاحظات والسجل",
  other: "🗂️ بيانات إضافية"
};

const STORAGE_KEYS = {
  data: "smart_json_workspace_data_v3",
  name: "smart_json_workspace_name_v3"
};

/* ========================================================================= */
/* 2. APPLICATION STATE & DOM REFERENCES                                     */
/* ========================================================================= */
let rawData = [];
let originalSnapshots = new Map();
let filteredData = [];
let detectedSchema = {
  type: "generic",
  label: "بيانات عامة",
  filter1Key: null,
  filter2Key: null
};
let currentFileName = "data.json";
let activeChip = "all";
let currentView = "cards"; // "cards" | "table"
let activeDrawerIndex = null;

// DOM Elements
const fileInput = document.getElementById("fileInput");
const dropZone = document.getElementById("dropZone");
const controlsSection = document.getElementById("controlsSection");
const cardsGrid = document.getElementById("cardsGrid");
const tableContainer = document.getElementById("tableContainer");
const tableHead = document.getElementById("tableHead");
const tableBody = document.getElementById("tableBody");
const statsBar = document.getElementById("statsBar");
const progressBox = document.getElementById("progressBox");
const schemaBadge = document.getElementById("schemaBadge");
const fileNameBadge = document.getElementById("fileNameBadge");
const searchInput = document.getElementById("searchInput");
const dynamicFilter1 = document.getElementById("dynamicFilter1");
const dynamicFilter2 = document.getElementById("dynamicFilter2");
const statusFilter = document.getElementById("statusFilter");
const sortSelect = document.getElementById("sortSelect");
const templateSelect = document.getElementById("templateSelect");
const quickChips = document.getElementById("quickChips");

const cardsViewBtn = document.getElementById("cardsViewBtn");
const tableViewBtn = document.getElementById("tableViewBtn");
const exportJsonBtn = document.getElementById("exportJsonBtn");
const exportFilteredJsonBtn = document.getElementById("exportFilteredJsonBtn");
const exportCsvBtn = document.getElementById("exportCsvBtn");
const clearBtn = document.getElementById("clearBtn");

const detailDrawer = document.getElementById("detailDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");
const closeDrawerBtn = document.getElementById("closeDrawerBtn");
const resetRecordBtn = document.getElementById("resetRecordBtn");
const prevRecordBtn = document.getElementById("prevRecordBtn");
const nextRecordBtn = document.getElementById("nextRecordBtn");
const drawerTitle = document.getElementById("drawerTitle");
const drawerSubtitle = document.getElementById("drawerSubtitle");
const drawerBody = document.getElementById("drawerBody");

/* ========================================================================= */
/* 3. INITIALIZATION, FILE LOADING & MERGE WITH DEDUPLICATION              */
/* ========================================================================= */
window.addEventListener("DOMContentLoaded", () => {
  const savedData = localStorage.getItem(STORAGE_KEYS.data);
  const savedName = localStorage.getItem(STORAGE_KEYS.name);
  if (savedData) {
    try {
      const parsed = JSON.parse(savedData);
      if (Array.isArray(parsed) && parsed.length > 0) {
        currentFileName = savedName || "data.json";
        initWorkspace(parsed, false, true);
      }
    } catch (_) {
      // Ignore corrupted local cache
    }
  }
});

fileInput.addEventListener("change", (e) => {
  const files = [...(e.target.files || [])];
  if (files.length > 0) processFilesBatch(files);
  fileInput.value = "";
});

dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.classList.add("dragover");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("dragover");
});

dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.classList.remove("dragover");
  const files = [...(e.dataTransfer.files || [])];
  if (files.length > 0) processFilesBatch(files);
});

async function processFilesBatch(files) {
  let mergedBatch = [];
  const names = [];

  for (const file of files) {
    try {
      const text = await readFileAsText(file);
      let parsed = JSON.parse(text);

      if (
        !Array.isArray(parsed) &&
        typeof parsed === "object" &&
        parsed !== null
      ) {
        const arrKey = Object.keys(parsed).find((k) =>
          Array.isArray(parsed[k])
        );
        parsed = arrKey ? parsed[arrKey] : [parsed];
      }

      if (Array.isArray(parsed) && parsed.length > 0) {
        mergedBatch = mergedBatch.concat(parsed);
        names.push(file.name);
      }
    } catch (_) {
      showToast(`تعذر قراءة الملف: ${file.name}`, true);
    }
  }

  if (mergedBatch.length === 0) {
    showToast("لا توجد سجلات صالحة في الملفات المحددة", true);
    return;
  }

  currentFileName =
    names.length === 1 ? names[0] : `${names.length}_files_merged.json`;

  if (rawData.length > 0) {
    const existingKeys = new Set(rawData.map(buildDedupeKey));
    let addedCount = 0;
    let skippedCount = 0;

    for (const record of mergedBatch) {
      const key = buildDedupeKey(record);
      if (key && existingKeys.has(key)) {
        skippedCount++;
      } else {
        if (key) existingKeys.add(key);
        rawData.push(record);
        originalSnapshots.set(record, JSON.parse(JSON.stringify(record)));
        addedCount++;
      }
    }

    initWorkspace(rawData, true, false);
    showToast(`تمت إضافة ${addedCount} سجل (وتجاهل ${skippedCount} مكرر)`);
  } else {
    initWorkspace(mergedBatch, true, true);
    showToast(`تم تحميل ${mergedBatch.length} سجل بنجاح`);
  }
}

function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => resolve(ev.target.result);
    reader.onerror = () => reject(new Error("File read failed"));
    reader.readAsText(file, "UTF-8");
  });
}

function buildDedupeKey(item) {
  if (!item || typeof item !== "object") return "";
  const phone = String(item.phone || "").replace(/\D+/g, "");
  if (phone) return `phone:${phone}`;
  if (item.website) return `site:${String(item.website).trim().toLowerCase()}`;
  if (item.id) return `id:${String(item.id).trim().toLowerCase()}`;
  if (item.name) {
    return `name:${String(item.name).trim().toLowerCase()}|${String(
      item.city || ""
    )
      .trim()
      .toLowerCase()}`;
  }
  return "";
}

/* ========================================================================= */
/* 4. AUTOMATIC SCHEMA DETECTION & FILTER SETUP                              */
/* ========================================================================= */
function detectSchema(data) {
  const sampleKeys = new Set();
  data.slice(0, 15).forEach((row) => {
    if (row && typeof row === "object") {
      Object.keys(row).forEach((k) => sampleKeys.add(k));
    }
  });

  if (
    sampleKeys.has("acceptance_probability") ||
    sampleKeys.has("careers_url")
  ) {
    return {
      type: "agencies",
      label: "شركات وفرص عمل (Agencies)",
      filter1Key: sampleKeys.has("country") ? "country" : null,
      filter2Key: sampleKeys.has("priority") ? "priority" : null
    };
  }

  if (
    sampleKeys.has("whatsapp") ||
    sampleKeys.has("reviews_count") ||
    sampleKeys.has("website_status")
  ) {
    return {
      type: "local_leads",
      label: "عملاء محليون / متاجر (Leads)",
      filter1Key: sampleKeys.has("city") ? "city" : null,
      filter2Key: sampleKeys.has("category") ? "category" : null
    };
  }

  const autoFilters = [...sampleKeys].filter((k) => {
    const uniqueVals = new Set(
      data
        .map((r) => r?.[k])
        .filter(
          (v) =>
            typeof v === "string" &&
            v.trim().length > 0 &&
            v.trim().length <= 40
        )
    );
    return uniqueVals.size > 1 && uniqueVals.size <= 35;
  });

  return {
    type: "generic",
    label: "بيانات مخصصة (Auto Schema)",
    filter1Key: autoFilters[0] || null,
    filter2Key: autoFilters[1] || null
  };
}

function initWorkspace(data, shouldSave, rebuildSnapshots) {
  rawData = data;
  if (rebuildSnapshots) {
    originalSnapshots = new Map();
    rawData.forEach((row) => {
      if (row && typeof row === "object") {
        originalSnapshots.set(row, JSON.parse(JSON.stringify(row)));
      }
    });
  }

  detectedSchema = detectSchema(rawData);

  if (shouldSave) {
    saveToStorage();
  }

  schemaBadge.textContent = detectedSchema.label;
  fileNameBadge.textContent = currentFileName;

  schemaBadge.classList.remove("hidden");
  fileNameBadge.classList.remove("hidden");
  dropZone.classList.add("hidden");
  controlsSection.classList.remove("hidden");

  setExportButtonsDisabled(false);
  clearBtn.disabled = false;

  setupFilters();
  applyFiltersAndSort();
  switchView(currentView);
}

function setupFilters() {
  searchInput.value = "";
  activeChip = "all";
  quickChips.querySelectorAll(".chip").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.chip === "all");
  });

  setupDynamicSelect(dynamicFilter1, detectedSchema.filter1Key);
  setupDynamicSelect(dynamicFilter2, detectedSchema.filter2Key);

  const hasStatus = rawData.some((row) => row && "status" in row);
  statusFilter.classList.toggle("hidden", !hasStatus);
  statusFilter.value = "";
  sortSelect.value = "default";
}

function setupDynamicSelect(selectEl, key) {
  if (!key) {
    selectEl.classList.add("hidden");
    selectEl.innerHTML = "";
    return;
  }
  const label = getFieldMeta(key).label;
  const uniqueValues = [
    ...new Set(
      rawData
        .map((row) => row?.[key])
        .filter((v) => v !== null && v !== undefined && String(v).trim() !== "")
    )
  ];

  selectEl.innerHTML =
    `<option value="">كل (${escapeHtml(label)})</option>` +
    uniqueValues
      .map(
        (val) =>
          `<option value="${escapeHtml(String(val))}">${escapeHtml(String(val))}</option>`
      )
      .join("");
  selectEl.classList.remove("hidden");
}

/* ========================================================================= */
/* 5. FILTERING, QUICK CHIPS, READINESS & SMART SORTING                     */
/* ========================================================================= */
[searchInput, dynamicFilter1, dynamicFilter2, statusFilter, sortSelect].forEach(
  (el) => {
    el.addEventListener("input", applyFiltersAndSort);
    el.addEventListener("change", applyFiltersAndSort);
  }
);

templateSelect.addEventListener("change", () => {
  renderCurrentView();
});

quickChips.addEventListener("click", (e) => {
  const chipBtn = e.target.closest(".chip");
  if (!chipBtn) return;
  activeChip = chipBtn.dataset.chip;
  quickChips.querySelectorAll(".chip").forEach((btn) => {
    btn.classList.toggle("active", btn === chipBtn);
  });
  applyFiltersAndSort();
});

function applyFiltersAndSort() {
  const q = searchInput.value.trim().toLowerCase();
  const f1 = dynamicFilter1.value;
  const f2 = dynamicFilter2.value;
  const st = statusFilter.value;

  const list = rawData.filter((item) => {
    if (!item || typeof item !== "object") return false;

    // Quick chip filtering
    if (activeChip === "new" && item.status !== "new") return false;
    if (activeChip === "ready_now" && !isRecordReadyNow(item)) return false;
    if (activeChip === "needs_review" && isRecordReadyNow(item)) return false;
    if (activeChip === "direct_contact" && !hasDirectContact(item))
      return false;
    if (activeChip === "high_priority" && !isHighPriority(item)) return false;
    if (activeChip === "exclude_rejected" && item.status === "rejected")
      return false;

    // Dropdown filters
    if (
      detectedSchema.filter1Key &&
      f1 &&
      String(item[detectedSchema.filter1Key] || "") !== f1
    ) {
      return false;
    }
    if (
      detectedSchema.filter2Key &&
      f2 &&
      String(item[detectedSchema.filter2Key] || "") !== f2
    ) {
      return false;
    }
    if (st && String(item.status || "") !== st) return false;

    // Search across all fields
    if (q) {
      const hay = Object.values(item)
        .map((v) =>
          typeof v === "object" && v !== null
            ? JSON.stringify(v)
            : String(v ?? "")
        )
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }

    return true;
  });

  filteredData = sortRecords(list, sortSelect.value);
  renderStatsAndProgress();
  renderCurrentView();
}

function sortRecords(list, mode) {
  const copy = [...list];
  if (mode === "score_desc") {
    return copy.sort((a, b) => extractNumericScore(b) - extractNumericScore(a));
  }
  if (mode === "reviews_desc") {
    return copy.sort((a, b) => extractVolumeMetric(b) - extractVolumeMetric(a));
  }
  if (mode === "new_first") {
    return copy.sort(
      (a, b) => (a.status === "new" ? -1 : 1) - (b.status === "new" ? -1 : 1)
    );
  }
  return copy;
}

function extractNumericScore(item) {
  const raw =
    item.priority_score ?? item.acceptance_probability ?? item.priority ?? 0;
  const num = parseFloat(String(raw).replace(/[^0-9.]/g, ""));
  return Number.isNaN(num) ? 0 : num;
}

function extractVolumeMetric(item) {
  const raw = item.reviews_count ?? item.followers ?? 0;
  const num = parseFloat(String(raw).replace(/[^0-9.]/g, ""));
  return Number.isNaN(num) ? 0 : num;
}

function isHighPriority(item) {
  const score = extractNumericScore(item);
  if (score >= 80 || (score >= 60 && "acceptance_probability" in item))
    return true;
  const pStr = String(
    item.priority || item.contact_priority || ""
  ).toLowerCase();
  return pStr === "a" || pStr.includes("1") || pStr.includes("عالية");
}

function hasDirectContact(item) {
  return Boolean(
    (item.whatsapp && String(item.whatsapp).trim()) ||
    (item.contact_email && String(item.contact_email).trim()) ||
    (item.phone && String(item.phone).trim())
  );
}

function isRecordReadyNow(item) {
  const hasChannel =
    hasDirectContact(item) ||
    Boolean(item.instagram || item.facebook || item.linkedin);
  const hasMsg = Boolean(
    item.message || item.approach_text || item.opening_line
  );
  const notesStr = String(item.notes || "");
  const needsVerification =
    notesStr.includes("محتاج تأكيد") || notesStr.includes("متأكدش");
  return hasChannel && hasMsg && !needsVerification;
}

/* ========================================================================= */
/* 6. STATS, SESSION PROGRESS, CARDS VIEW & TABLE VIEW                     */
/* ========================================================================= */
function renderStatsAndProgress() {
  const total = rawData.length;
  const shown = filteredData.length;
  const newCount = rawData.filter((i) => i.status === "new").length;
  const contactedCount = rawData.filter(
    (i) => i.status && i.status !== "new"
  ).length;
  const directCount = rawData.filter(hasDirectContact).length;

  statsBar.innerHTML = `
    <div class="stat-pill">الإجمالي: <strong>${total}</strong></div>
    <div class="stat-pill">المعروض: <strong>${shown}</strong></div>
    <div class="stat-pill">تواصل مباشر: <strong>${directCount}</strong></div>
    <div class="stat-pill">جديد: <strong>${newCount}</strong></div>
  `;

  const pct = total > 0 ? Math.round((contactedCount / total) * 100) : 0;
  progressBox.innerHTML = `
    <div class="progress-meta">
      <span>تقدم التواصل: <strong>${contactedCount}</strong> من <strong>${total}</strong></span>
      <strong>${pct}%</strong>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width: ${pct}%;"></div>
    </div>
  `;
}

cardsViewBtn.addEventListener("click", () => switchView("cards"));
tableViewBtn.addEventListener("click", () => switchView("table"));

function switchView(mode) {
  currentView = mode;
  cardsViewBtn.classList.toggle("active-view", mode === "cards");
  tableViewBtn.classList.toggle("active-view", mode === "table");
  renderCurrentView();
}

function renderCurrentView() {
  if (currentView === "table") {
    cardsGrid.classList.add("hidden");
    tableContainer.classList.remove("hidden");
    renderTable();
  } else {
    tableContainer.classList.add("hidden");
    cardsGrid.classList.remove("hidden");
    renderCards();
  }
}

function renderCards() {
  if (filteredData.length === 0) {
    cardsGrid.innerHTML = `<p class="muted">لا توجد نتائج مطابقة للبحث أو الفلاتر الحالية.</p>`;
    return;
  }

  cardsGrid.innerHTML = filteredData
    .map((item) => {
      const originalIndex = rawData.indexOf(item);
      const title = getItemTitle(item);
      const scoreBadge = getScoreBadge(item);
      const readinessBadge = isRecordReadyNow(item)
        ? `<span class="badge badge-ready">✅ جاهز</span>`
        : `<span class="badge badge-warn">⚠️ مراجعة</span>`;
      const bestChannelText = item.best_channel || item.best_route || "";
      const channelBadge = bestChannelText
        ? `<span class="badge badge-channel">قناة: ${escapeHtml(String(bestChannelText))}</span>`
        : "";

      const metaTags = getMetaTags(item);
      const directValue = item.phone || item.contact_email || "";
      const summaryText =
        item.pain_point ||
        item.needs ||
        item.what_they_need ||
        item.acceptance_reason ||
        item.evidence ||
        findFirstLongText(item);

      const channels = getAvailableChannels(item);
      const channelButtonsHtml = channels
        .map(
          (ch) => `
            <button
              type="button"
              class="btn ${ch.cls}"
              onclick="copyAndOpenChannel(${originalIndex}, '${ch.key}', '${ch.label}')"
              title="ينسخ الرسالة ويفتح ${ch.label}"
            >
              🚀 ${ch.label}
            </button>
          `
        )
        .join("");

      const activeMsg = buildMessageForRecord(item);

      return `
        <article class="card">
          <div>
            <div class="card-top">
              <h3 class="card-title">${escapeHtml(title)}</h3>
              <div class="card-badges">
                ${readinessBadge}
                ${channelBadge}
                ${scoreBadge}
              </div>
            </div>

            <div class="card-meta">
              ${metaTags.map((t) => `<span>• ${escapeHtml(t)}</span>`).join("")}
            </div>

            ${
              directValue
                ? `
                  <div class="contact-strip">
                    <span dir="ltr">${escapeHtml(String(directValue))}</span>
                    <button type="button" class="mini-copy-btn" onclick="copyPlainString('${escapeHtml(String(directValue))}')">نسخ</button>
                  </div>
                `
                : ""
            }

            ${summaryText ? `<p class="card-summary">${escapeHtml(summaryText)}</p>` : ""}
          </div>

          <div class="card-actions">
            <button type="button" class="btn btn-primary" onclick="openDrawer(${originalIndex})">التفاصيل</button>
            ${channelButtonsHtml}
            ${
              activeMsg
                ? `<button type="button" class="btn btn-secondary" onclick="copyMessageAndTrack(${originalIndex})">📋 نسخ</button>`
                : ""
            }
          </div>
        </article>
      `;
    })
    .join("");
}

function renderTable() {
  if (filteredData.length === 0) {
    tableHead.innerHTML = "";
    tableBody.innerHTML = `<tr><td class="muted">لا توجد نتائج مطابقة للبحث الحالي.</td></tr>`;
    return;
  }

  tableHead.innerHTML = `
    <tr>
      <th>الاسم</th>
      <th>التصنيف / الموقع</th>
      <th>التواصل</th>
      <th>الأولوية</th>
      <th>الحالة</th>
      <th>إجراءات سريعة</th>
    </tr>
  `;

  tableBody.innerHTML = filteredData
    .map((item) => {
      const originalIndex = rawData.indexOf(item);
      const title = getItemTitle(item);
      const locationInfo = [
        item.category || item.type,
        item.city || item.country,
        item.area
      ]
        .filter(Boolean)
        .join(" - ");
      const contactInfo =
        item.phone || item.contact_email || item.best_channel || "-";
      const scoreText = getScorePlainText(item);
      const currentStatus = item.status || "new";
      const primaryChannel = getAvailableChannels(item)[0];

      return `
        <tr>
          <td><strong>${escapeHtml(title)}</strong></td>
          <td>${escapeHtml(locationInfo || "-")}</td>
          <td><span dir="ltr">${escapeHtml(String(contactInfo))}</span></td>
          <td>${escapeHtml(scoreText || "-")}</td>
          <td>
            <select class="status-select" onchange="updateItemStatus(${originalIndex}, this.value)">
              ${["new", "contacted", "interested", "follow_up", "rejected"]
                .map(
                  (st) =>
                    `<option value="${st}" ${currentStatus === st ? "selected" : ""}>${st}</option>`
                )
                .join("")}
            </select>
          </td>
          <td>
            <div class="table-actions">
              <button type="button" class="btn btn-primary" onclick="openDrawer(${originalIndex})">فتح</button>
              ${
                primaryChannel
                  ? `<button type="button" class="btn btn-success" onclick="copyAndOpenChannel(${originalIndex}, '${primaryChannel.key}', '${primaryChannel.label}')">🚀 ${primaryChannel.label}</button>`
                  : ""
              }
              ${
                buildMessageForRecord(item)
                  ? `<button type="button" class="btn btn-secondary" onclick="copyMessageAndTrack(${originalIndex})">📋</button>`
                  : ""
              }
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

/* ========================================================================= */
/* 7. SMART MESSAGE TEMPLATES, CHANNELS & ACTIVITY TRACKING                 */
/* ========================================================================= */
function buildMessageForRecord(item) {
  if (!item) return "";
  const mode = templateSelect.value;

  if (mode === "opening") {
    return String(
      item.opening_line || item.message || item.approach_text || ""
    ).trim();
  }

  if (mode === "direct_pitch" || mode === "follow_up_3d") {
    const rawTpl = MESSAGE_TEMPLATES[mode] || "";
    return applyTemplateTokens(rawTpl, item).trim();
  }

  return String(
    item.message || item.approach_text || item.opening_line || ""
  ).trim();
}

function applyTemplateTokens(templateStr, item) {
  const map = {
    "{name}": getItemTitle(item),
    "{city}": String(item.city || item.country || "منطقتكم"),
    "{area}": String(item.area || ""),
    "{category}": String(item.category || item.type || "مجالكم")
  };

  let out = templateStr;
  Object.entries(map).forEach(([token, val]) => {
    out = out.split(token).join(val);
  });
  return out;
}

function getAvailableChannels(item) {
  const defs = [
    { key: "whatsapp", label: "واتساب", cls: "btn-success" },
    { key: "contact_email", label: "إيميل", cls: "btn-primary" },
    { key: "instagram", label: "إنستغرام", cls: "btn-secondary" },
    { key: "facebook", label: "فيسبوك", cls: "btn-secondary" },
    { key: "linkedin", label: "لينكدإن", cls: "btn-secondary" },
    { key: "tiktok", label: "تيك توك", cls: "btn-secondary" },
    { key: "snapchat", label: "سناب شات", cls: "btn-secondary" },
    { key: "website", label: "الموقع", cls: "btn-secondary" }
  ];

  return defs.filter(
    (d) => typeof item[d.key] === "string" && item[d.key].trim().length > 0
  );
}

function buildSmartChannelUrl(item, channelKey, rawValue) {
  const trimmed = String(rawValue).trim();
  const msg = buildMessageForRecord(item);
  const title = getItemTitle(item);

  if (channelKey === "contact_email") {
    const email = trimmed.replace(/^mailto:/i, "");
    const subject = encodeURIComponent(`Inquiry / ${title}`);
    const body = encodeURIComponent(msg);
    return `mailto:${email}?subject=${subject}&body=${body}`;
  }

  let href = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  if (channelKey === "whatsapp" && msg) {
    const sep = href.includes("?") ? "&" : "?";
    href = `${href}${sep}text=${encodeURIComponent(msg)}`;
  }

  return href;
}

window.copyAndOpenChannel = async function (index, channelKey, channelLabel) {
  const item = rawData[index];
  if (!item) return;

  const rawValue = item[channelKey];
  if (!rawValue) return;

  const msg = buildMessageForRecord(item);
  if (msg) {
    await copyToClipboardSafe(msg);
  }

  const targetUrl = buildSmartChannelUrl(item, channelKey, rawValue);
  window.open(targetUrl, "_blank", "noopener");

  recordOutreachActivity(
    index,
    channelLabel,
    `فتح ${channelLabel} ونسخ الرسالة`
  );

  const autoFilled =
    channelKey === "whatsapp" || channelKey === "contact_email";
  showToast(
    autoFilled
      ? `تم فتح ${channelLabel} بالرسالة جاهزة وتحديث الحالة`
      : `تم نسخ الرسالة وفتح ${channelLabel} — اضغط Ctrl+V للصق`
  );
};

window.copyMessageAndTrack = async function (index) {
  const item = rawData[index];
  const msg = buildMessageForRecord(item);
  if (!msg) return;

  await copyToClipboardSafe(msg);
  recordOutreachActivity(index, "نسخ رسالة", "نسخ رسالة التواصل");
  showToast("تم نسخ الرسالة وتحديث الحالة إلى (contacted)");
};

window.copyPlainString = async function (val) {
  if (!val) return;
  await copyToClipboardSafe(String(val));
  showToast("تم النسخ للحافظة");
};

function recordOutreachActivity(index, channelLabel, actionSummary) {
  const item = rawData[index];
  if (!item) return;

  if (!item.status || item.status === "new") {
    item.status = "contacted";
  }

  const nowStr = new Date().toLocaleString("ar-EG");
  item.contacted_via = channelLabel;
  item.last_contacted_at = nowStr;

  if (!Array.isArray(item.activity_log)) {
    item.activity_log = [];
  }
  item.activity_log.unshift(`${nowStr} — ${actionSummary}`);
  item.activity_log = item.activity_log.slice(0, 15);

  saveToStorage();
  applyFiltersAndSort();
}

async function copyToClipboardSafe(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (_) {
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
  }
}

/* ========================================================================= */
/* 8. DETAIL DRAWER, INLINE EDITING, RESET & KEYBOARD NAVIGATION           */
/* ========================================================================= */
window.openDrawer = function (index) {
  if (index < 0 || index >= rawData.length) return;
  activeDrawerIndex = index;
  const item = rawData[index];

  drawerTitle.textContent = getItemTitle(item);
  drawerSubtitle.textContent = `${getMetaTags(item).join(" | ")} (${index + 1} / ${rawData.length})`;

  const grouped = {
    basic: [],
    contact: [],
    analysis: [],
    messages: [],
    other: []
  };

  const workingEntries = Object.entries(item);
  if (!("reply_outcome" in item))
    workingEntries.splice(2, 0, ["reply_outcome", ""]);
  if (!("quick_note" in item)) workingEntries.push(["quick_note", ""]);

  workingEntries.forEach(([key, value]) => {
    const isInteractiveExtra = key === "quick_note" || key === "reply_outcome";
    if (
      !isInteractiveExtra &&
      (value === "" || value === null || value === undefined)
    )
      return;
    const meta = getFieldMeta(key);
    grouped[meta.group].push({ key, value, meta });
  });

  drawerBody.innerHTML = Object.entries(grouped)
    .filter(([, fields]) => fields.length > 0)
    .map(
      ([groupKey, fields]) => `
        <div class="field-group">
          <h3>${GROUP_TITLES[groupKey]}</h3>
          ${fields.map((f) => renderDrawerFieldRow(f, index)).join("")}
        </div>
      `
    )
    .join("");

  detailDrawer.classList.remove("hidden");
  detailDrawer.setAttribute("aria-hidden", "false");
};

function renderDrawerFieldRow({ key, value, meta }, itemIndex) {
  const strVal = String(value ?? "");

  if (key === "status") {
    const statuses = [
      "new",
      "contacted",
      "interested",
      "follow_up",
      "rejected"
    ];
    return `
      <div class="field-row">
        <span class="field-label">${escapeHtml(meta.label)}</span>
        <select class="status-select" onchange="updateItemStatus(${itemIndex}, this.value)">
          ${statuses.map((st) => `<option value="${st}" ${strVal === st ? "selected" : ""}>${st}</option>`).join("")}
          ${!statuses.includes(strVal) && strVal ? `<option value="${escapeHtml(strVal)}" selected>${escapeHtml(strVal)}</option>` : ""}
        </select>
      </div>
    `;
  }

  if (key === "reply_outcome") {
    const outcomes = [
      { value: "", label: "لم يُسجّل بعد" },
      { value: "no_reply", label: "لم يرد بعد" },
      { value: "replied_curious", label: "رد واستفسر" },
      { value: "demo_requested", label: "طلب معاينة / تفاصيل" },
      { value: "not_interested", label: "غير مناسب حالياً" }
    ];
    return `
      <div class="field-row">
        <span class="field-label">${escapeHtml(meta.label)}</span>
        <select class="status-select" onchange="updateEditableField(${itemIndex}, 'reply_outcome', this.value)">
          ${outcomes
            .map(
              (o) =>
                `<option value="${o.value}" ${strVal === o.value ? "selected" : ""}>${o.label}</option>`
            )
            .join("")}
        </select>
      </div>
    `;
  }

  if (meta.type === "activity_list" && Array.isArray(value)) {
    return `
      <div class="field-row">
        <span class="field-label">${escapeHtml(meta.label)}</span>
        <ul class="activity-list">
          ${value.map((entry) => `<li>${escapeHtml(String(entry))}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  if (meta.type === "url" || /^https?:\/\//i.test(strVal)) {
    const safeHref = /^https?:\/\//i.test(strVal)
      ? strVal
      : `https://${strVal}`;
    return `
      <div class="field-row">
        <span class="field-label">${escapeHtml(meta.label)}</span>
        <div class="field-value">
          <a href="${escapeHtml(safeHref)}" target="_blank" rel="noopener" class="btn btn-secondary" style="padding:0.3rem 0.7rem; font-size:0.84rem;">
            فتح الرابط ↗
          </a>
        </div>
      </div>
    `;
  }

  if (meta.type === "editable_msg") {
    return `
      <div class="field-row">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <span class="field-label">${escapeHtml(meta.label)}</span>
          <button type="button" class="btn btn-secondary" style="padding:0.25rem 0.6rem; font-size:0.78rem;" onclick="copyDrawerField(${itemIndex}, '${escapeHtml(key)}')">📋 نسخ</button>
        </div>
        <textarea
          class="editable-textarea"
          onchange="updateEditableField(${itemIndex}, '${escapeHtml(key)}', this.value)"
        >${escapeHtml(strVal)}</textarea>
      </div>
    `;
  }

  if (meta.type === "editable_note") {
    return `
      <div class="field-row">
        <span class="field-label">${escapeHtml(meta.label)}</span>
        <textarea
          class="editable-textarea note-box"
          placeholder="اكتب ملاحظتك هنا... (تُحفظ تلقائياً)"
          onchange="updateEditableField(${itemIndex}, 'quick_note', this.value)"
        >${escapeHtml(strVal)}</textarea>
      </div>
    `;
  }

  if (strVal.length > 160) {
    return `
      <div class="field-row">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <span class="field-label">${escapeHtml(meta.label)}</span>
          <button type="button" class="btn btn-secondary" style="padding:0.25rem 0.6rem; font-size:0.78rem;" onclick="copyDrawerField(${itemIndex}, '${escapeHtml(key)}')">📋 نسخ</button>
        </div>
        <div class="field-value">${escapeHtml(strVal)}</div>
      </div>
    `;
  }

  const displayVal =
    typeof value === "object" && value !== null
      ? JSON.stringify(value, null, 2)
      : strVal;
  return `
    <div class="field-row">
      <span class="field-label">${escapeHtml(meta.label)}</span>
      <div class="field-value">${escapeHtml(displayVal)}</div>
    </div>
  `;
}

window.updateItemStatus = function (index, newStatus) {
  if (!rawData[index]) return;
  rawData[index].status = newStatus;
  saveToStorage();
  applyFiltersAndSort();
  showToast("تم تحديث الحالة وحفظها");
};

window.updateEditableField = function (index, key, newValue) {
  if (!rawData[index]) return;
  rawData[index][key] = newValue;
  saveToStorage();
  applyFiltersAndSort();
  showToast("تم حفظ التعديل تلقائياً");
};

window.copyDrawerField = async function (index, key) {
  const val = rawData[index]?.[key];
  if (!val) return;
  await copyToClipboardSafe(String(val));
  showToast("تم النسخ للحافظة");
};

resetRecordBtn.addEventListener("click", () => {
  if (activeDrawerIndex === null) return;
  const current = rawData[activeDrawerIndex];
  const snap = originalSnapshots.get(current);
  if (!snap) {
    showToast("لا تتوفر نسخة أصلية لهذا السجل", true);
    return;
  }
  const restored = JSON.parse(JSON.stringify(snap));
  rawData[activeDrawerIndex] = restored;
  originalSnapshots.set(restored, JSON.parse(JSON.stringify(restored)));
  saveToStorage();
  applyFiltersAndSort();
  openDrawer(activeDrawerIndex);
  showToast("تمت استعادة السجل لحالته الأصلية");
});

prevRecordBtn.addEventListener("click", () => {
  if (activeDrawerIndex !== null && activeDrawerIndex > 0) {
    openDrawer(activeDrawerIndex - 1);
  }
});

nextRecordBtn.addEventListener("click", () => {
  if (activeDrawerIndex !== null && activeDrawerIndex < rawData.length - 1) {
    openDrawer(activeDrawerIndex + 1);
  }
});

function closeDrawer() {
  detailDrawer.classList.add("hidden");
  detailDrawer.setAttribute("aria-hidden", "true");
  activeDrawerIndex = null;
}

closeDrawerBtn.addEventListener("click", closeDrawer);
drawerOverlay.addEventListener("click", closeDrawer);

document.addEventListener("keydown", (e) => {
  if (detailDrawer.classList.contains("hidden")) return;
  if (e.key === "Escape") {
    closeDrawer();
  } else if (e.key === "ArrowRight" && activeDrawerIndex > 0) {
    openDrawer(activeDrawerIndex - 1);
  } else if (e.key === "ArrowLeft" && activeDrawerIndex < rawData.length - 1) {
    openDrawer(activeDrawerIndex + 1);
  }
});

/* ========================================================================= */
/* 9. EXPORT (JSON / FILTERED JSON / CSV), CLEAR & UTILITIES                */
/* ========================================================================= */
exportJsonBtn.addEventListener("click", () => {
  const baseName = currentFileName.replace(/\.json$/i, "");
  downloadFile(
    `${baseName}_updated.json`,
    JSON.stringify(rawData, null, 2),
    "application/json;charset=utf-8"
  );
});

exportFilteredJsonBtn.addEventListener("click", () => {
  const baseName = currentFileName.replace(/\.json$/i, "");
  downloadFile(
    `${baseName}_filtered.json`,
    JSON.stringify(filteredData, null, 2),
    "application/json;charset=utf-8"
  );
});

exportCsvBtn.addEventListener("click", () => {
  const csvContent = convertRecordsToCsv(
    filteredData.length ? filteredData : rawData
  );
  const baseName = currentFileName.replace(/\.json$/i, "");
  downloadFile(
    `${baseName}.csv`,
    `\uFEFF${csvContent}`,
    "text/csv;charset=utf-8"
  );
});

function convertRecordsToCsv(rows) {
  if (!Array.isArray(rows) || rows.length === 0) return "";
  const allKeys = [...new Set(rows.flatMap((r) => Object.keys(r || {})))];
  const escapeCsvCell = (val) => {
    const str =
      typeof val === "object" && val !== null
        ? JSON.stringify(val)
        : String(val ?? "");
    return `"${str.replace(/"/g, '""')}"`;
  };
  const headerLine = allKeys.map(escapeCsvCell).join(",");
  const dataLines = rows.map((row) =>
    allKeys.map((k) => escapeCsvCell(row?.[k])).join(",")
  );
  return [headerLine, ...dataLines].join("\n");
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
  showToast(`تم تصدير ${filename}`);
}

clearBtn.addEventListener("click", () => {
  rawData = [];
  filteredData = [];
  originalSnapshots.clear();
  activeDrawerIndex = null;
  localStorage.removeItem(STORAGE_KEYS.data);
  localStorage.removeItem(STORAGE_KEYS.name);

  controlsSection.classList.add("hidden");
  cardsGrid.classList.add("hidden");
  tableContainer.classList.add("hidden");
  schemaBadge.classList.add("hidden");
  fileNameBadge.classList.add("hidden");
  dropZone.classList.remove("hidden");

  setExportButtonsDisabled(true);
  clearBtn.disabled = true;
});

function setExportButtonsDisabled(disabled) {
  exportJsonBtn.disabled = disabled;
  exportFilteredJsonBtn.disabled = disabled;
  exportCsvBtn.disabled = disabled;
}

function saveToStorage() {
  try {
    localStorage.setItem(STORAGE_KEYS.data, JSON.stringify(rawData));
    localStorage.setItem(STORAGE_KEYS.name, currentFileName);
  } catch (_) {
    // Ignore storage quota errors on huge datasets
  }
}

function getFieldMeta(key) {
  if (FIELD_DICTIONARY[key]) return FIELD_DICTIONARY[key];
  const readable = String(key)
    .replace(/_/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
  return { label: readable, group: "other", type: "text" };
}

function getItemTitle(item) {
  const candidates = ["name", "title", "company", "full_name", "id"];
  for (const k of candidates) {
    if (
      item?.[k] !== undefined &&
      item?.[k] !== null &&
      String(item[k]).trim() !== ""
    ) {
      return String(item[k]);
    }
  }
  const firstText = Object.values(item || {}).find(
    (v) => typeof v === "string" && v.trim().length > 0
  );
  return firstText ? firstText.slice(0, 50) : "سجل بدون عنوان";
}

function getScoreBadge(item) {
  if (item.priority_score !== undefined && item.priority_score !== "") {
    const score = parseFloat(item.priority_score);
    const cls =
      !Number.isNaN(score) && score >= 85
        ? "badge badge-high"
        : "badge badge-mid";
    return `<span class="${cls}">أولوية ${escapeHtml(String(item.priority_score))}%</span>`;
  }
  if (
    item.acceptance_probability !== undefined &&
    item.acceptance_probability !== ""
  ) {
    const prob = parseFloat(item.acceptance_probability);
    const cls =
      !Number.isNaN(prob) && prob >= 60
        ? "badge badge-high"
        : "badge badge-mid";
    return `<span class="${cls}">قبول ${escapeHtml(String(item.acceptance_probability))}%</span>`;
  }
  if (item.priority !== undefined && item.priority !== "") {
    return `<span class="badge">أولوية: ${escapeHtml(String(item.priority))}</span>`;
  }
  return "";
}

function getScorePlainText(item) {
  if (item.priority_score !== undefined && item.priority_score !== "")
    return `${item.priority_score}%`;
  if (
    item.acceptance_probability !== undefined &&
    item.acceptance_probability !== ""
  )
    return `${item.acceptance_probability}%`;
  if (item.priority !== undefined && item.priority !== "")
    return String(item.priority);
  return "";
}

function getMetaTags(item) {
  const keys = ["category", "type", "city", "area", "country", "status"];
  return keys
    .map((k) => item?.[k])
    .filter((v) => v !== undefined && v !== null && String(v).trim() !== "")
    .map((v) => String(v));
}

function findFirstLongText(item) {
  const found = Object.values(item || {}).find(
    (v) =>
      typeof v === "string" &&
      v.trim().length > 35 &&
      !/^https?:\/\//i.test(v.trim())
  );
  return found || "";
}

function showToast(message, isError = false) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.style.background = isError ? "var(--danger)" : "var(--success)";
  toast.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2800);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
