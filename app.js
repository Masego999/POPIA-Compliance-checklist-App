/**
 * POPIA Compliance Assessment Tool
 * app.js
 *
 * Built for South African Government Departments
 * Reference: Protection of Personal Information Act 4 of 2013
 *
 * Each section maps to a Condition for Lawful Processing
 * as defined in Chapter 3 of POPIA.
 */

// ─────────────────────────────────────────────
// 1. CHECKLIST DATA
//    Each section maps to a POPIA Condition.
//    Each item has: id, text, ref (section/clause), risk level
// ─────────────────────────────────────────────

const SECTIONS = [
  {
    id: "s1",
    name: "Accountability",
    ref: "POPIA § Section 8",
    icon: "⚖️",
    color: "#1554a0",
    bg: "#e8f0fc",
    items: [
      { id: "s1i1", text: "The department has appointed an Information Officer registered with the Information Regulator.", ref: "§ 55(1)", risk: "high" },
      { id: "s1i2", text: "Deputy Information Officers have been designated and trained.", ref: "§ 17(1)", risk: "high" },
      { id: "s1i3", text: "A POPIA compliance framework or policy has been approved by the Accounting Officer.", ref: "§ 8", risk: "high" },
      { id: "s1i4", text: "Staff have received POPIA awareness training in the past 12 months.", ref: "§ 8", risk: "medium" },
      { id: "s1i5", text: "The department has completed a Personal Information Impact Assessment (PIIA).", ref: "§ 8", risk: "medium" },
    ],
  },
  {
    id: "s2",
    name: "Processing Limitation",
    ref: "POPIA § Section 9–12",
    icon: "🔒",
    color: "#1a7f5a",
    bg: "#e3f5ed",
    items: [
      { id: "s2i1", text: "Personal information is collected only for a specific, lawful purpose related to the department's mandate.", ref: "§ 9", risk: "high" },
      { id: "s2i2", text: "Personal information is not processed in a manner incompatible with the original collection purpose.", ref: "§ 10", risk: "high" },
      { id: "s2i3", text: "Only the minimum personal information necessary for the purpose is collected (data minimisation).", ref: "§ 11", risk: "medium" },
      { id: "s2i4", text: "A register of all personal information processing activities has been compiled and maintained.", ref: "§ 9", risk: "medium" },
      { id: "s2i5", text: "Third-party data processors (vendors, contractors) are bound by written data processing agreements.", ref: "§ 21", risk: "high" },
    ],
  },
  {
    id: "s3",
    name: "Purpose Specification",
    ref: "POPIA § Section 13–14",
    icon: "🎯",
    color: "#b52b2b",
    bg: "#fceaea",
    items: [
      { id: "s3i1", text: "Data subjects are informed of the purpose for which their information is collected at the time of collection.", ref: "§ 13", risk: "high" },
      { id: "s3i2", text: "Personal information is retained only for as long as necessary to fulfil the collection purpose.", ref: "§ 14(1)", risk: "medium" },
      { id: "s3i3", text: "A records retention and disposal schedule aligned with POPIA and the National Archives Act is in place.", ref: "§ 14", risk: "medium" },
      { id: "s3i4", text: "Personal information is destroyed or de-identified once the retention period expires.", ref: "§ 14(2)", risk: "high" },
    ],
  },
  {
    id: "s4",
    name: "Further Processing Limitation",
    ref: "POPIA § Section 15",
    icon: "🔄",
    color: "#7c3aed",
    bg: "#ede9fe",
    items: [
      { id: "s4i1", text: "Personal information collected for one purpose is not used for a different, incompatible purpose without consent.", ref: "§ 15(1)", risk: "high" },
      { id: "s4i2", text: "When further processing is required, compatibility with the original purpose is assessed and documented.", ref: "§ 15(3)", risk: "medium" },
      { id: "s4i3", text: "Data sharing between government departments is governed by formal data sharing agreements.", ref: "§ 15", risk: "high" },
    ],
  },
  {
    id: "s5",
    name: "Information Quality",
    ref: "POPIA § Section 16",
    icon: "✅",
    color: "#c47d0e",
    bg: "#fef3dc",
    items: [
      { id: "s5i1", text: "Steps are taken to ensure personal information is complete, accurate, and up to date.", ref: "§ 16(1)", risk: "medium" },
      { id: "s5i2", text: "A process exists for data subjects to request correction of inaccurate information.", ref: "§ 16(2)", risk: "medium" },
      { id: "s5i3", text: "Data quality checks are performed on systems that store personal information.", ref: "§ 16", risk: "low" },
    ],
  },
  {
    id: "s6",
    name: "Openness & Transparency",
    ref: "POPIA § Section 17–18",
    icon: "📢",
    color: "#0891b2",
    bg: "#e0f7fa",
    items: [
      { id: "s6i1", text: "A PAIA Manual (Promotion of Access to Information Act) updated to include POPIA information is publicly available.", ref: "§ 17(1)", risk: "high" },
      { id: "s6i2", text: "A Privacy Notice is provided to data subjects when collecting their personal information.", ref: "§ 18(1)", risk: "high" },
      { id: "s6i3", text: "The Privacy Notice includes: identity of responsible party, purpose, whether supply is voluntary or mandatory, and rights.", ref: "§ 18(1)(a–h)", risk: "high" },
      { id: "s6i4", text: "The department's website has a publicly accessible Privacy Policy.", ref: "§ 17", risk: "medium" },
    ],
  },
  {
    id: "s7",
    name: "Security Safeguards",
    ref: "POPIA § Section 19–22",
    icon: "🛡️",
    color: "#dc2626",
    bg: "#fff1f1",
    items: [
      { id: "s7i1", text: "Technical security measures (firewalls, encryption, access controls) protect personal information.", ref: "§ 19(1)", risk: "high" },
      { id: "s7i2", text: "Organisational security measures (policies, procedures, staff training) are in place.", ref: "§ 19(1)", risk: "high" },
      { id: "s7i3", text: "Access to personal information systems is restricted to authorised personnel only (role-based access control).", ref: "§ 19(2)", risk: "high" },
      { id: "s7i4", text: "A security incident and data breach response plan exists and has been tested.", ref: "§ 22", risk: "high" },
      { id: "s7i5", text: "In the event of a breach, a process exists to notify the Information Regulator and affected data subjects within a reasonable time.", ref: "§ 22(1)", risk: "high" },
      { id: "s7i6", text: "Regular security audits or vulnerability assessments are conducted on systems holding personal information.", ref: "§ 19", risk: "medium" },
      { id: "s7i7", text: "Personal information on portable media (USB drives, laptops) is encrypted.", ref: "§ 19", risk: "medium" },
    ],
  },
  {
    id: "s8",
    name: "Data Subject Participation",
    ref: "POPIA § Section 23–25",
    icon: "👤",
    color: "#059669",
    bg: "#ecfdf5",
    items: [
      { id: "s8i1", text: "A process exists for data subjects to request access to their personal information held by the department.", ref: "§ 23(1)", risk: "high" },
      { id: "s8i2", text: "A process exists for data subjects to request correction or deletion of their personal information.", ref: "§ 24(1)", risk: "high" },
      { id: "s8i3", text: "Data subject requests are responded to within a reasonable timeframe (recommended: 30 days).", ref: "§ 25", risk: "medium" },
      { id: "s8i4", text: "A complaints procedure for POPIA-related complaints is documented and communicated to staff.", ref: "§ 23", risk: "medium" },
    ],
  },
  {
    id: "s9",
    name: "Special Personal Information",
    ref: "POPIA § Section 26–33",
    icon: "⚠️",
    color: "#9d174d",
    bg: "#fdf2f8",
    items: [
      { id: "s9i1", text: "The department has identified all instances where it processes special personal information (race, health, biometrics, criminal records, etc.).", ref: "§ 26", risk: "high" },
      { id: "s9i2", text: "Processing of special personal information is done only under a lawful ground permitted by POPIA.", ref: "§ 27–33", risk: "high" },
      { id: "s9i3", text: "Processing of children's personal information (under 18) has specific consent and safeguards in place.", ref: "§ 34–35", risk: "high" },
      { id: "s9i4", text: "Extra security controls are applied to systems that store special personal information.", ref: "§ 19 read with § 26", risk: "high" },
    ],
  },
];

// ─────────────────────────────────────────────
// 2. STATE
// ─────────────────────────────────────────────

// answers[itemId] = 'yes' | 'partial' | 'no' | 'na' | null
const answers = {};
const notes   = {};

let deptName    = "";
let assessorName = "";
let assessDate  = "";

// ─────────────────────────────────────────────
// 3. INIT
// ─────────────────────────────────────────────

function startAssessment() {
  deptName     = document.getElementById("deptName").value.trim()     || "Government Department";
  assessorName = document.getElementById("assessorName").value.trim() || "Assessor";
  assessDate   = document.getElementById("assessDate").value          || new Date().toISOString().slice(0, 10);

  // Show UI elements
  document.getElementById("progressWrap").style.display = "block";
  document.getElementById("scoreBanner").style.display  = "block";
  document.getElementById("checklistMain").style.display = "block";

  // Scroll to checklist
  document.getElementById("checklistMain").scrollIntoView({ behavior: "smooth" });

  renderSections();
  updateProgress();
}

// ─────────────────────────────────────────────
// 4. RENDER SECTIONS
// ─────────────────────────────────────────────

function renderSections() {
  const container = document.getElementById("sectionsContainer");
  container.innerHTML = "";

  SECTIONS.forEach((section, idx) => {
    // Initialise answers
    section.items.forEach(item => {
      if (!(item.id in answers)) answers[item.id] = null;
      if (!(item.id in notes))   notes[item.id]   = "";
    });

    const card = document.createElement("div");
    card.className = "section-card" + (idx === 0 ? " open" : "");
    card.id = "card-" + section.id;

    card.innerHTML = `
      <div class="section-header" onclick="toggleSection('${section.id}')">
        <div class="section-icon" style="background:${section.bg}; color:${section.color};">${section.icon}</div>
        <div class="section-meta">
          <p class="section-name">${section.name}</p>
          <p class="section-ref">${section.ref} &nbsp;·&nbsp; ${section.items.length} items</p>
        </div>
        <span class="section-score" id="score-${section.id}"></span>
        <span class="section-chevron">▾</span>
      </div>
      <div class="section-body">
        <ol class="checklist-list" id="list-${section.id}">
          ${section.items.map(item => renderItem(item)).join("")}
        </ol>
      </div>
    `;

    container.appendChild(card);
  });

  updateSectionScores();
}

function renderItem(item) {
  const riskBadge = item.risk === "high"
    ? `<span style="font-size:10px; background:#fceaea; color:#b52b2b; border-radius:4px; padding:1px 6px; margin-left:6px;">High risk</span>`
    : item.risk === "medium"
    ? `<span style="font-size:10px; background:#fef3dc; color:#c47d0e; border-radius:4px; padding:1px 6px; margin-left:6px;">Medium</span>`
    : "";

  return `
    <li class="checklist-item" id="item-${item.id}">
      <div>
        <p class="item-text">${item.text} ${riskBadge}</p>
        <p class="item-ref">Ref: ${item.ref}</p>
      </div>
      <div class="item-controls">
        <button class="status-btn btn-yes"     onclick="setAnswer('${item.id}', 'yes')"    title="Compliant">✓ Yes</button>
        <button class="status-btn btn-partial"  onclick="setAnswer('${item.id}', 'partial')" title="Partially compliant">~ Partial</button>
        <button class="status-btn btn-no"       onclick="setAnswer('${item.id}', 'no')"     title="Gap / Not compliant">✗ No</button>
        <button class="status-btn btn-na"       onclick="setAnswer('${item.id}', 'na')"     title="Not applicable">N/A</button>
      </div>
      <div class="item-notes" id="notes-wrap-${item.id}">
        <textarea
          class="notes-input"
          id="notes-${item.id}"
          placeholder="Add a note (action required, responsible person, target date)..."
          onchange="saveNote('${item.id}')"
        >${notes[item.id]}</textarea>
      </div>
    </li>
  `;
}

// ─────────────────────────────────────────────
// 5. INTERACTIONS
// ─────────────────────────────────────────────

function toggleSection(sectionId) {
  const card = document.getElementById("card-" + sectionId);
  card.classList.toggle("open");
}

function setAnswer(itemId, value) {
  answers[itemId] = value;

  // Update button active states
  const item = document.getElementById("item-" + itemId);
  item.querySelectorAll(".status-btn").forEach(btn => btn.classList.remove("active"));
  item.querySelector(`.btn-${value}`).classList.add("active");

  // Show notes field for partial and no
  const notesWrap = document.getElementById("notes-wrap-" + itemId);
  if (value === "partial" || value === "no") {
    notesWrap.classList.add("show");
  } else {
    notesWrap.classList.remove("show");
  }

  updateProgress();
  updateSectionScores();
}

function saveNote(itemId) {
  notes[itemId] = document.getElementById("notes-" + itemId).value;
}

// ─────────────────────────────────────────────
// 6. PROGRESS & SCORES
// ─────────────────────────────────────────────

function getAllItems() {
  return SECTIONS.flatMap(s => s.items);
}

function updateProgress() {
  const all       = getAllItems();
  const answered  = all.filter(i => answers[i.id] !== null);
  const pct       = Math.round((answered.length / all.length) * 100);

  document.getElementById("progressLabel").textContent = `${answered.length} of ${all.length} items answered`;
  document.getElementById("progressPct").textContent   = pct + "%";
  document.getElementById("progressFill").style.width  = pct + "%";

  // Summary counts
  const compliant = all.filter(i => answers[i.id] === "yes").length;
  const partial   = all.filter(i => answers[i.id] === "partial").length;
  const gap       = all.filter(i => answers[i.id] === "no").length;
  const na        = all.filter(i => answers[i.id] === "na").length;

  document.getElementById("scoreCompliant").textContent = compliant;
  document.getElementById("scorePartial").textContent   = partial;
  document.getElementById("scoreGap").textContent       = gap;
  document.getElementById("scoreNA").textContent        = na;

  // Rating
  const rated  = compliant + partial + gap;
  const rating = document.getElementById("scoreRating");
  if (rated === 0) {
    rating.textContent = "";
    rating.className   = "score-rating";
  } else {
    const score = rated > 0 ? ((compliant + partial * 0.5) / rated) * 100 : 0;
    if (score >= 70) {
      rating.textContent = "✓ Strong compliance";
      rating.className   = "score-rating rating-strong";
    } else if (score >= 40) {
      rating.textContent = "⚠ Moderate — action required";
      rating.className   = "score-rating rating-moderate";
    } else {
      rating.textContent = "✗ Significant gaps";
      rating.className   = "score-rating rating-weak";
    }
  }
}

function updateSectionScores() {
  SECTIONS.forEach(section => {
    const scoreEl = document.getElementById("score-" + section.id);
    const items   = section.items;
    const answered = items.filter(i => answers[i.id] !== null);

    if (answered.length === 0) {
      scoreEl.textContent = "";
      scoreEl.style.cssText = "";
      return;
    }

    const yes     = items.filter(i => answers[i.id] === "yes").length;
    const total   = items.filter(i => answers[i.id] !== "na").length;
    const partial = items.filter(i => answers[i.id] === "partial").length;
    const pct     = total > 0 ? Math.round(((yes + partial * 0.5) / total) * 100) : 0;

    if (pct >= 70) {
      scoreEl.textContent = pct + "% ✓";
      scoreEl.style.cssText = "background:#e3f5ed; color:#1a7f5a;";
    } else if (pct >= 40) {
      scoreEl.textContent = pct + "% ~";
      scoreEl.style.cssText = "background:#fef3dc; color:#c47d0e;";
    } else {
      scoreEl.textContent = pct + "% ✗";
      scoreEl.style.cssText = "background:#fceaea; color:#b52b2b;";
    }
  });
}

// ─────────────────────────────────────────────
// 7. REPORT GENERATION
// ─────────────────────────────────────────────

function generateReport() {
  const all      = getAllItems();
  const gaps     = all.filter(i => answers[i.id] === "no");
  const partials = all.filter(i => answers[i.id] === "partial");
  const compliant = all.filter(i => answers[i.id] === "yes");
  const naItems  = all.filter(i => answers[i.id] === "na");
  const unanswered = all.filter(i => answers[i.id] === null);

  const rated = compliant.length + partials.length + gaps.length;
  const score = rated > 0
    ? Math.round(((compliant.length + partials.length * 0.5) / rated) * 100)
    : 0;

  const overallRating = score >= 70
    ? { label: "Strong Compliance", color: "#1a7f5a", bg: "#e3f5ed" }
    : score >= 40
    ? { label: "Moderate — Action Required", color: "#c47d0e", bg: "#fef3dc" }
    : { label: "Significant Gaps — Urgent Action Required", color: "#b52b2b", bg: "#fceaea" };

  // Build recommendations based on gaps
  const recommendations = buildRecommendations(gaps, partials);

  // Find item's section name
  function sectionOf(itemId) {
    return SECTIONS.find(s => s.items.some(i => i.id === itemId))?.name || "";
  }

  const modalBody = document.getElementById("modalBody");
  modalBody.innerHTML = `
    <div class="report-dept">
      <strong>${deptName}</strong><br />
      Assessor: ${assessorName} &nbsp;·&nbsp; Date: ${formatDate(assessDate)}<br />
      Total items: ${all.length} &nbsp;·&nbsp; Answered: ${rated + naItems.length} &nbsp;·&nbsp; Unanswered: ${unanswered.length}
    </div>

    <div class="report-score-row">
      <div class="report-score-pill pill-green">
        <div style="font-size:22px; font-weight:800;">${compliant.length}</div>
        <div>Compliant</div>
      </div>
      <div class="report-score-pill pill-amber">
        <div style="font-size:22px; font-weight:800;">${partials.length}</div>
        <div>Partial</div>
      </div>
      <div class="report-score-pill pill-red">
        <div style="font-size:22px; font-weight:800;">${gaps.length}</div>
        <div>Gaps</div>
      </div>
      <div class="report-score-pill pill-grey">
        <div style="font-size:22px; font-weight:800;">${naItems.length}</div>
        <div>N/A</div>
      </div>
      <div class="report-score-pill" style="background:${overallRating.bg}; color:${overallRating.color}; flex:2;">
        <div style="font-size:22px; font-weight:800;">${score}%</div>
        <div>${overallRating.label}</div>
      </div>
    </div>

    ${gaps.length > 0 ? `
    <p class="report-section-title">🔴 Compliance gaps (${gaps.length})</p>
    ${gaps.map(item => `
      <div class="report-gap-item">
        <span>✗</span>
        <div>
          <strong>[${sectionOf(item.id)}]</strong> ${item.text}
          <br/><span style="font-size:11px; color:#b52b2b;">Ref: ${item.ref} · Risk: ${item.risk}</span>
          ${notes[item.id] ? `<br/><em style="font-size:12px; color:#555;">Note: ${notes[item.id]}</em>` : ""}
        </div>
      </div>
    `).join("")}` : ""}

    ${partials.length > 0 ? `
    <p class="report-section-title">🟡 Partial compliance (${partials.length})</p>
    ${partials.map(item => `
      <div class="report-partial-item">
        <span>~</span>
        <div>
          <strong>[${sectionOf(item.id)}]</strong> ${item.text}
          <br/><span style="font-size:11px; color:#c47d0e;">Ref: ${item.ref}</span>
          ${notes[item.id] ? `<br/><em style="font-size:12px; color:#555;">Note: ${notes[item.id]}</em>` : ""}
        </div>
      </div>
    `).join("")}` : ""}

    ${compliant.length > 0 ? `
    <p class="report-section-title">🟢 Compliant items (${compliant.length})</p>
    <div style="background:#f9fbf9; border-radius:8px; padding:4px 12px; margin-bottom:16px;">
      ${compliant.map(item => `
        <div class="report-ok-item">
          <span>✓</span>
          <span><strong>[${sectionOf(item.id)}]</strong> ${item.text}</span>
        </div>
      `).join("")}
    </div>` : ""}

    ${recommendations.length > 0 ? `
    <p class="report-section-title">📋 Recommended actions</p>
    ${recommendations.map(r => `<div class="report-recommendation">${r}</div>`).join("")}
    ` : ""}

    <p style="font-size:11px; color:#aaa; margin-top:20px; padding-top:12px; border-top:1px solid #eee;">
      This assessment is a self-evaluation tool. For official POPIA compliance determination, 
      consult your Information Officer and legal counsel. 
      Information Regulator South Africa: <strong>inforeg.org.za</strong> · Tel: 010 023 5207
    </p>
  `;

  document.getElementById("reportModal").style.display = "flex";
}

function buildRecommendations(gaps, partials) {
  const recs = [];
  const all  = [...gaps, ...partials];

  const hasInfoOfficer  = all.some(i => i.id === "s1i1");
  const hasTraining     = all.some(i => i.id === "s1i4");
  const hasBreachPlan   = all.some(i => i.id === "s7i4" || i.id === "s7i5");
  const hasSecurity     = all.some(i => i.id === "s7i1" || i.id === "s7i2" || i.id === "s7i3");
  const hasPrivacyNotice = all.some(i => i.id === "s6i2" || i.id === "s6i3");
  const hasRetention    = all.some(i => i.id === "s3i3" || i.id === "s3i4");
  const hasSpecial      = all.some(i => i.id.startsWith("s9"));
  const hasDataSubject  = all.some(i => i.id.startsWith("s8"));

  if (hasInfoOfficer)
    recs.push("🔑 <strong>Priority 1:</strong> Register and designate an Information Officer with the Information Regulator immediately. This is a legal requirement under § 55 and non-compliance exposes the department to enforcement action.");

  if (hasBreachPlan)
    recs.push("🚨 <strong>Priority 2:</strong> Develop and test a Data Breach Response Plan. Define who is notified, within what timeframe, and what communication goes to the Information Regulator and affected data subjects.");

  if (hasSecurity)
    recs.push("🛡️ <strong>Priority 3:</strong> Conduct a technical security audit of all systems holding personal information. Implement role-based access control, encryption at rest and in transit, and regular vulnerability scans.");

  if (hasPrivacyNotice)
    recs.push("📄 <strong>Priority 4:</strong> Draft and implement a Privacy Notice for all data collection points (forms, websites, counters). Ensure it includes: identity of department, purpose, whether supply is voluntary or mandatory, and data subject rights.");

  if (hasTraining)
    recs.push("🎓 <strong>Priority 5:</strong> Schedule POPIA awareness training for all staff who handle personal information. Keep attendance records as evidence of compliance.");

  if (hasRetention)
    recs.push("📁 <strong>Priority 6:</strong> Develop a Records Retention and Disposal Schedule aligned with POPIA and the National Archives Act. Identify and securely destroy personal information that has exceeded its retention period.");

  if (hasSpecial)
    recs.push("⚠️ <strong>Special Information:</strong> Conduct a specific review of all special personal information processing (health, race, biometrics, criminal records). Ensure each instance has a lawful ground under § 27–33 and enhanced security controls.");

  if (hasDataSubject)
    recs.push("👤 <strong>Data Subject Rights:</strong> Implement a formal process for handling data subject access and correction requests. Assign a responsible officer and set a response target of 30 days.");

  if (recs.length === 0 && gaps.length === 0)
    recs.push("✅ <strong>Excellent:</strong> No critical recommendations at this time. Continue maintaining your compliance posture and schedule a re-assessment in 12 months.");

  return recs;
}

// ─────────────────────────────────────────────
// 8. MODAL
// ─────────────────────────────────────────────

function closeModal(event) {
  if (event.target === document.getElementById("reportModal")) {
    closeModalBtn();
  }
}

function closeModalBtn() {
  document.getElementById("reportModal").style.display = "none";
}

// ─────────────────────────────────────────────
// 9. PRINT
// ─────────────────────────────────────────────

function printReport() {
  // Ensure report is generated first
  if (document.getElementById("reportModal").style.display === "none") {
    generateReport();
    setTimeout(() => window.print(), 300);
  } else {
    window.print();
  }
}

// ─────────────────────────────────────────────
// 10. RESET
// ─────────────────────────────────────────────

function resetAll() {
  if (!confirm("Reset the entire assessment? All answers will be cleared.")) return;

  Object.keys(answers).forEach(k => { answers[k] = null; });
  Object.keys(notes).forEach(k   => { notes[k]   = ""; });

  document.getElementById("progressWrap").style.display  = "none";
  document.getElementById("scoreBanner").style.display   = "none";
  document.getElementById("checklistMain").style.display = "none";
  document.getElementById("sectionsContainer").innerHTML = "";
  document.getElementById("deptName").value      = "";
  document.getElementById("assessorName").value  = "";
  document.getElementById("assessDate").value    = "";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ─────────────────────────────────────────────
// 11. UTILITIES
// ─────────────────────────────────────────────

function formatDate(dateStr) {
  if (!dateStr) return "N/A";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-ZA", { year: "numeric", month: "long", day: "numeric" });
}

// ─────────────────────────────────────────────
// 12. SET TODAY AS DEFAULT DATE
// ─────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("assessDate").value = new Date().toISOString().slice(0, 10);
});
