(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  // UI Translation Dictionary
  const UI = {
    en: {
      nav: {
        about: "About",
        research: "Research",
        news: "News",
        publications: "Publications",
        experience: "Experience",
        honors: "Honors"
      },
      kicker: "TENCENT · AI FOR LIFE SCIENCES & HY LAB",
      spotlightsHeading: "SELECTED HIGHLIGHTS",
      sections: {
        research: "Research",
        researchSub: "Core scientific directions",
        news: "News",
        newsSub: "Recent updates & milestones",
        publications: "Publications",
        experience: "Experience",
        experienceSub: "Appointments & education",
        appointments: "Research Appointments",
        education: "Education",
        honors: "Honors & Service",
        honorsSub: "Awards, grants, patents & peer review",
        awards: "Selected Honors & Scholarships",
        patents: "Patents & Research Grants",
        service: "Academic Service (Peer Review)"
      },
      dossier: {
        motifLabel: "PEPTIDE DISCOVERY · AI AGENTS",
        motifCode: "ORIDTP · ORI-PepCompass · HyBioBench",
        motifCaption: "Generative diffusion, developability navigation & real-world life-science AI agents."
      },
      actions: {
        email: "Email",
        copyEmailTitle: "Click to copy email address",
        copiedEmail: "Email copied to clipboard",
        cv: "Curriculum Vitae",
        printCv: "Print / Save PDF"
      },
      pubs: {
        selectedBtn: (n) => `Selected (${n})`,
        allBtn: (n) => `All Publications (${n})`,
        firstAuthorBtn: "First / Co-First Author",
        roleFirst: "First Author",
        roleCoFirst: "Co-First Author",
        roleFirstCorr: "First & Co-Corresponding",
        roleCoFirstCorr: "Co-First & Co-Corresponding",
        roleCorr: "Corresponding Author",
        searchPlaceholder: "Search title, venue, author...",
        equalNote: "* Equal contribution · † Corresponding author",
        railCount: (shown, total) => `Showing ${shown} of ${total} works`,
        paper: "Paper",
        code: "Code",
        data: "Models / Data",
        abstract: "Summary",
        bibtex: "BibTeX",
        copyBib: "Copy",
        copiedBib: "BibTeX copied",
        empty: "No publications match the current filter criteria."
      },
      footer: {
        updated: (d) => `Last updated · ${d}`
      }
    },
    zh: {
      nav: {
        about: "关于",
        research: "研究方向",
        news: "最新动态",
        publications: "论文发表",
        experience: "科研履历",
        honors: "荣誉服务"
      },
      kicker: "TENCENT · 腾讯生命科学实验室 & 混元实验室",
      spotlightsHeading: "代表性工作聚焦",
      sections: {
        research: "研究方向",
        researchSub: "核心科学与技术脉络",
        news: "最新动态",
        newsSub: "近期学术进展与里程碑",
        publications: "论文发表",
        experience: "科研履历",
        experienceSub: "工作岗位与求学背景",
        appointments: "科研与工作经历",
        education: "教育背景",
        honors: "荣誉与学术服务",
        honorsSub: "奖励表彰、科研项目、专利与审稿服务",
        awards: "重要荣誉与奖学金",
        patents: "发明专利与主持项目",
        service: "学术服务（期刊与会议审稿）"
      },
      dossier: {
        motifLabel: "多肽药物设计 · 科研智能体",
        motifCode: "ORIDTP · ORI-PepCompass · HyBioBench",
        motifCaption: "生成式扩散模型、成药性协同导航与真实场景生命科学科研智能体。"
      },
      actions: {
        email: "联系邮箱",
        copyEmailTitle: "点击复制邮箱地址",
        copiedEmail: "已复制邮箱地址",
        cv: "个人简历 (PDF)",
        printCv: "打印 / 导出简历"
      },
      pubs: {
        selectedBtn: (n) => `代表作 (${n})`,
        allBtn: (n) => `全部论文 (${n})`,
        firstAuthorBtn: "仅看一作 / 共一",
        roleFirst: "第一作者",
        roleCoFirst: "共同第一作者",
        roleFirstCorr: "第一作者 · 共同通讯",
        roleCoFirstCorr: "共同第一 · 共同通讯",
        roleCorr: "通讯作者",
        searchPlaceholder: "搜索标题、期刊会议、合作者...",
        equalNote: "* 同等贡献 · † 通讯作者",
        railCount: (shown, total) => `当前展示 ${shown} / 共 ${total} 篇`,
        paper: "论文链接",
        code: "开源代码",
        data: "模型与数据",
        abstract: "核心摘要",
        bibtex: "BibTeX 引用",
        copyBib: "复制",
        copiedBib: "已复制 BibTeX",
        empty: "未找到符合当前筛选条件的论文。"
      },
      footer: {
        updated: (d) => `最近更新 · ${d}`
      }
    }
  };

  // Application State
  const urlParams = new URLSearchParams(window.location.search);
  const paramLang = urlParams.get("lang");
  const savedLang = safeStorageGet("txlv_lang");
  const savedTheme = safeStorageGet("txlv_theme");

  const state = {
    lang: (paramLang === "zh" || paramLang === "en")
      ? paramLang
      : (savedLang || DATA.settings.defaultLang || "en"),
    theme: savedTheme || DATA.settings.defaultTheme || "light",
    pubView: DATA.settings.defaultPubView || "selected",
    pubTopic: "all",
    firstAuthorOnly: false,
    searchQuery: "",
    openDrawers: {} // key: `${pubId}:${type}` -> boolean
  };

  // Safe localStorage helpers (works under file:// even with strict privacy settings)
  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_) {}
  }

  function t(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] || obj.en || "";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Inline SVG Icons
  const ICONS = {
    mail: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="15" height="11" rx="2"/><path d="m3 5.5 7 5 7-5"/></svg>',
    scholar: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3 2 7.5 10 12l8-4.5L10 3Z"/><path d="M5.5 9.8v4.2c0 1.4 2 2.5 4.5 2.5s4.5-1.1 4.5-2.5V9.8"/><path d="M18 7.5v5.5"/></svg>',
    github: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 16.5c-3.5 1-3.5-1.8-5-2.2m10 4.2v-2.9c0-.8.1-1.2-.4-1.8 2.3-.3 4.7-1.1 4.7-5.1 0-1.1-.4-2.1-1.1-2.8.1-.3.5-1.4-.1-2.8 0 0-.9-.3-2.9 1.1a10 10 0 0 0-5.4 0C5.3 2.8 4.4 3.1 4.4 3.1c-.6 1.4-.2 2.5-.1 2.8-.7.7-1.1 1.7-1.1 2.8 0 4 2.4 4.8 4.7 5.1-.4.5-.5 1-.4 1.8v2.9"/></svg>',
    globe: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="7.5"/><path d="M2.5 10h15M10 2.5c2 2.1 3 4.7 3 7.5s-1 5.4-3 7.5c-2-2.1-3-4.7-3-7.5s1-5.4 3-7.5Z"/></svg>',
    doc: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 2.5H5.5a1.5 1.5 0 0 0-1.5 1.5v12a1.5 1.5 0 0 0 1.5 1.5h9a1.5 1.5 0 0 0 1.5-1.5V7.5l-4.5-5Z"/><path d="M11.5 2.5v5H16"/></svg>',
    pin: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17.5s5.5-4.8 5.5-9A5.5 5.5 0 0 0 4.5 8.5c0 4.2 5.5 9 5.5 9Z"/><circle cx="10" cy="8.5" r="2"/></svg>',
    lab: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 3h5M8.5 3v4.3L4.4 14.2A1.8 1.8 0 0 0 6 16.9h8a1.8 1.8 0 0 0 1.6-2.7L11.5 7.3V3"/><path d="M6.2 12.5h7.6"/></svg>',
    spark: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2.5l1.9 4.8 4.8 1.9-4.8 1.9-1.9 4.8-1.9-4.8-4.8-1.9 4.8-1.9L10 2.5Z"/><path d="M15.8 13.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z"/></svg>',
    arrowUpRight: '<svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9 9 3M4.5 3H9v4.5"/></svg>'
  };

  // Bespoke Architectural Molecular Motif SVG (Dual-Target Peptide Pocket)
  function renderBiomolecularMotif() {
    const ui = UI[state.lang].dossier;
    return `
      <div class="dossier-visual">
        <div class="motif-header">
          <span>${escapeHtml(ui.motifLabel)}</span>
          <span>α / β</span>
        </div>
        <svg class="motif-svg" viewBox="0 0 280 128" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dual-target peptide binder schematic">
          <!-- Subtle coordinate grid -->
          <line x1="12" y1="64" x2="268" y2="64" stroke="var(--border)" stroke-dasharray="2 3" />
          <line x1="140" y1="12" x2="140" y2="116" stroke="var(--border)" stroke-dasharray="2 3" />

          <!-- Target Pocket A (Left) -->
          <path d="M22 24 C56 24, 72 42, 72 64 C72 86, 56 104, 22 104" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round" opacity="0.82"/>
          <path d="M32 36 C54 38, 62 50, 62 64 C62 78, 54 90, 32 92" stroke="var(--accent)" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>

          <!-- Target Pocket B (Right) -->
          <path d="M258 24 C224 24, 208 42, 208 64 C208 86, 224 104, 258 104" stroke="var(--journal)" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/>
          <path d="M248 36 C226 38, 218 50, 218 64 C218 78, 226 90, 248 92" stroke="var(--journal)" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>

          <!-- De Novo Peptide Helix Ribbon Bridging Both Targets -->
          <path d="M62 64 C78 36, 96 36, 110 64 C124 92, 142 92, 156 64 C170 36, 188 36, 202 64 C208 75, 213 70, 218 64"
                stroke="var(--ink)" stroke-width="2" stroke-linecap="round" fill="none"/>
          <path d="M68 56 C84 82, 102 82, 118 56 C134 30, 152 30, 168 56 C184 82, 198 82, 212 58"
                stroke="var(--ink-muted)" stroke-width="1.1" stroke-linecap="round" opacity="0.55" fill="none"/>

          <!-- Residue Contact Nodes -->
          <circle cx="72" cy="64" r="3.6" fill="var(--accent)" />
          <circle cx="110" cy="64" r="3" fill="var(--bg-elevated)" stroke="var(--ink)" stroke-width="1.5" />
          <circle cx="140" cy="84" r="3" fill="var(--bg-elevated)" stroke="var(--ink)" stroke-width="1.5" />
          <circle cx="170" cy="44" r="3" fill="var(--bg-elevated)" stroke="var(--ink)" stroke-width="1.5" />
          <circle cx="208" cy="64" r="3.6" fill="var(--journal)" />

          <!-- Pocket Labels -->
          <text x="18" y="18" font-family="var(--font-mono)" font-size="8.5" fill="var(--accent)">TARGET I</text>
          <text x="214" y="18" font-family="var(--font-mono)" font-size="8.5" fill="var(--journal)">TARGET II</text>
        </svg>
        <div class="motif-caption">${escapeHtml(ui.motifCaption)}</div>
      </div>
    `;
  }

  // Highlight authors: bold & underline Tianxu Lv / T Lv
  function formatAuthors(authorsStr) {
    const escaped = escapeHtml(authorsStr);
    return escaped.replace(
      /\b(Tianxu Lv\*?|T\.?\s*Lv\*?)\b/g,
      '<span class="author-me">$1</span>'
    );
  }

  // Determine authorship role:
  // - Ranked #1 ("Tianxu Lv..." at index 0) -> "first" (or "first-corr" if also corresponding)
  // - Non-#1 equal contributor ("Tianxu Lv*" / "Tianxu Lv*†" at index >= 1 or pub.coFirst) -> "cofirst" (or "cofirst-corr")
  // - Corresponding author ("†" on Tianxu Lv or pub.coCorresponding / pub.corresponding) -> adds corresponding role
  function getAuthorshipRole(pub) {
    if (pub.authorship) return pub.authorship;
    const parts = String(pub.authors || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const meIndex = parts.findIndex((p) => /^(Tianxu Lv|T\.?\s*Lv)\b/i.test(p));
    const meToken = meIndex >= 0 ? parts[meIndex] : "";
    const isFirst = meIndex === 0;
    const isCoFirst = !isFirst && (pub.coFirst === true || /\*/.test(meToken));
    const isCorr =
      pub.coCorresponding === true ||
      pub.corresponding === true ||
      /†/.test(meToken);

    if (isFirst && isCorr) return "first-corr";
    if (isCoFirst && isCorr) return "cofirst-corr";
    if (isFirst) return "first";
    if (isCoFirst) return "cofirst";
    if (isCorr) return "corr";
    return null;
  }

  // Generate clean BibTeX from publication object
  function buildBibtex(pub) {
    if (pub.bibtex) return pub.bibtex;
    const isConf = /Proceedings|Conference|MICCAI|BMVC|IJCAI|AAAI|KDD|ICLR|BIBM/i.test(pub.venue);
    const entryType = isConf ? "inproceedings" : "article";
    const cleanAuthors = pub.authors
      .replace(/[*†]/g, "")
      .replace(/,\s*et al\./i, " and others")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .join(" and ");
    const venueField = isConf ? "booktitle" : "journal";
    const cleanVenue = pub.venue.replace(/\s*\(Accepted\)/i, "");
    const resolvedUrl = t(pub.url);
    const lines = [
      `@${entryType}{${pub.id},`,
      `  title     = {${pub.title}},`,
      `  author    = {${cleanAuthors}},`,
      `  ${venueField} = {${cleanVenue}},`,
      `  year      = {${pub.year}}`
    ];
    if (/\(Accepted\)/i.test(pub.venue)) {
      lines[lines.length - 1] += ",";
      lines.push(`  note      = {Accepted / In Press}`);
    }
    if (resolvedUrl && resolvedUrl.includes("doi.org/")) {
      const doi = resolvedUrl.split("doi.org/")[1];
      lines[lines.length - 1] += ",";
      lines.push(`  doi       = {${doi}}`);
    } else if (resolvedUrl) {
      lines[lines.length - 1] += ",";
      lines.push(`  url       = {${resolvedUrl}}`);
    }
    lines.push("}");
    return lines.join("\n");
  }

  // Toast Feedback
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("visible");
    }, 2200);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (_) {}
    document.body.removeChild(ta);
  }

  // Apply Theme
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    safeStorageSet("txlv_theme", state.theme);
  }

  // Render Static i18n Attributes
  function renderStaticLabels() {
    const dict = UI[state.lang];
    document.documentElement.setAttribute("lang", state.lang === "zh" ? "zh-CN" : "en");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const path = el.getAttribute("data-i18n").split(".");
      let val = dict;
      for (const p of path) {
        val = val && val[p];
      }
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    // Brand order
    const brand = document.getElementById("nav-brand");
    if (brand) {
      const primary = state.lang === "zh" ? DATA.profile.nameZh : DATA.profile.nameEn;
      const secondary = state.lang === "zh" ? DATA.profile.nameEn : DATA.profile.nameZh;
      brand.innerHTML = `
        <span class="brand-primary">${escapeHtml(primary)}</span>
        <span class="brand-sep">/</span>
        <span class="brand-secondary">${escapeHtml(secondary)}</span>
      `;
    }

    // Active language button
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang-btn") === state.lang);
    });
  }

  // Render Hero & Dossier
  function renderHero() {
    const p = DATA.profile;
    const ui = UI[state.lang];

    document.getElementById("hero-kicker").textContent = ui.kicker;

    const mainName = state.lang === "zh" ? p.nameZh : p.nameEn;
    const subName = state.lang === "zh" ? p.nameEn : p.nameZh;
    document.getElementById("hero-name").innerHTML = `
      <span class="name-main">${escapeHtml(mainName)}</span>
      <span class="name-sub">${escapeHtml(subName)}</span>
    `;

    document.getElementById("hero-role").textContent = `${t(p.role)} · ${t(p.affiliation)}`;

    const bioParagraphs = p.bio[state.lang] || p.bio.en || [];
    document.getElementById("hero-bio").innerHTML = bioParagraphs
      .map((para) => `<p>${para}</p>`)
      .join("");

    const interests = p.interests[state.lang] || p.interests.en || [];
    document.getElementById("hero-interests").innerHTML = interests
      .map((item) => `<span class="interest-pill">${escapeHtml(item)}</span>`)
      .join("");

    // Action buttons
    const actionsHtml = [];
    if (p.email) {
      actionsHtml.push(`
        <button type="button" class="action-btn primary" id="copy-email-btn" title="${escapeHtml(ui.actions.copyEmailTitle)}">
          ${ICONS.mail}
          <span>${escapeHtml(p.email)}</span>
        </button>
      `);
    }

    (p.links || []).forEach((lnk) => {
      const iconSvg = ICONS[lnk.icon] || ICONS.globe;
      actionsHtml.push(`
        <a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener" class="action-btn">
          ${iconSvg}
          <span>${escapeHtml(t(lnk.label))}</span>
        </a>
      `);
    });

    if (p.cvUrl) {
      actionsHtml.push(`
        <a href="${escapeHtml(p.cvUrl)}" target="_blank" rel="noopener" class="action-btn">
          ${ICONS.doc}
          <span>${escapeHtml(ui.actions.cv)}</span>
        </a>
      `);
    } else {
      actionsHtml.push(`
        <button type="button" class="action-btn" id="print-cv-btn">
          ${ICONS.doc}
          <span>${escapeHtml(ui.actions.printCv)}</span>
        </button>
      `);
    }

    document.getElementById("hero-actions").innerHTML = actionsHtml.join("");

    const emailBtn = document.getElementById("copy-email-btn");
    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        copyText(p.email, `${ui.actions.copiedEmail}: ${p.email}`);
      });
    }

    const printBtn = document.getElementById("print-cv-btn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    // Dossier Card
    const visualBlock = p.avatar
      ? `<div class="dossier-photo-wrap"><img src="${escapeHtml(p.avatar)}" alt="${escapeHtml(p.nameEn)}" class="dossier-photo" /></div>`
      : renderBiomolecularMotif();

    const dossierRows = (p.dossierItems || [])
      .map(
        (row) => `
          <div class="dossier-meta-row">
            ${ICONS[row.icon] || ICONS.lab}
            <span>${escapeHtml(t(row.text))}</span>
          </div>
        `
      )
      .join("");

    document.getElementById("dossier-card").innerHTML = `
      ${visualBlock}
      <div class="dossier-body">
        <div class="dossier-meta">
          ${dossierRows}
        </div>
        <div class="venue-strip" aria-label="Selected publication venues">
          <span class="venue-mini-tag">Nature</span>
          <span class="venue-mini-tag">Nat. Biotechnol.</span>
          <span class="venue-mini-tag">Nat. Cancer</span>
          <span class="venue-mini-tag">Nat. Commun.</span>
          <span class="venue-mini-tag">Sci. Adv.</span>
          <span class="venue-mini-tag conf">HyBioBench</span>
          <span class="venue-mini-tag conf">ICLR</span>
          <span class="venue-mini-tag conf">MedIA</span>
          <span class="venue-mini-tag conf">IEEE TMI</span>
          <span class="venue-mini-tag conf">AAAI</span>
          <span class="venue-mini-tag conf">KDD</span>
          <span class="venue-mini-tag conf">IJCAI</span>
          <span class="venue-mini-tag conf">MICCAI</span>
        </div>
      </div>
    `;
  }

  // Render Flagship Spotlights
  function renderSpotlights() {
    document.getElementById("spotlights-heading").textContent = UI[state.lang].spotlightsHeading;
    const grid = document.getElementById("spotlights-grid");
    grid.innerHTML = (DATA.spotlights || [])
      .map((item) => {
        const isCollab = /Tencent Hy/i.test(item.badge);
        const linksHtml = (item.links || [])
          .map((l) => {
            const href = t(l.url);
            const isAnchor = href.startsWith("#");
            const extAttrs = isAnchor ? "" : ' target="_blank" rel="noopener"';
            return `
              <a href="${escapeHtml(href)}"${extAttrs} class="spotlight-link">
                <span>${escapeHtml(t(l.label))}</span>
                ${isAnchor ? "" : ICONS.arrowUpRight}
              </a>
            `;
          })
          .join("");

        return `
          <article class="spotlight-card">
            <div>
              <div class="spotlight-top">
                <span class="spotlight-badge ${isCollab ? "collab" : ""}">${escapeHtml(item.badge)}</span>
                <span class="spotlight-role">${escapeHtml(t(item.role))}</span>
              </div>
              <h3 class="spotlight-title">${escapeHtml(t(item.title))}</h3>
              <p class="spotlight-summary">${escapeHtml(t(item.summary))}</p>
            </div>
            <div class="spotlight-footer">
              <div class="spotlight-links">${linksHtml}</div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Render Research Themes
  function renderThemes() {
    const container = document.getElementById("themes-list");
    container.innerHTML = (DATA.researchThemes || [])
      .map((th) => {
        const kw = th.keywords[state.lang] || th.keywords.en || [];
        return `
          <article class="theme-item">
            <div class="theme-head">
              <span class="theme-num">${escapeHtml(th.index)}.</span>
              <h3 class="theme-title">${escapeHtml(t(th.title))}</h3>
            </div>
            <p class="theme-desc">${escapeHtml(t(th.description))}</p>
            <div class="theme-tags">
              ${kw.map((k) => `<span class="theme-tag">${escapeHtml(k)}</span>`).join("")}
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Render News
  function renderNews() {
    const list = document.getElementById("news-list");
    list.innerHTML = (DATA.news || [])
      .map(
        (n) => `
          <li class="news-item">
            <span class="news-date">
              ${n.highlight ? '<span class="news-dot" aria-hidden="true"></span>' : ""}
              ${escapeHtml(n.date)}
            </span>
            <div class="news-text">${t(n.text)}</div>
          </li>
        `
      )
      .join("");
  }

  // Render Publications Controls & List
  function renderPublications() {
    const uiPub = UI[state.lang].pubs;
    const allPubs = DATA.publications || [];
    const selectedCount = allPubs.filter((p) => p.selected).length;

    const selBtn = document.getElementById("view-selected-btn");
    const allBtn = document.getElementById("view-all-btn");
    selBtn.textContent = uiPub.selectedBtn(selectedCount);
    allBtn.textContent = uiPub.allBtn(allPubs.length);
    selBtn.classList.toggle("active", state.pubView === "selected");
    allBtn.classList.toggle("active", state.pubView === "all");

    const faBtn = document.getElementById("first-author-toggle");
    faBtn.textContent = uiPub.firstAuthorBtn;
    faBtn.classList.toggle("active", state.firstAuthorOnly);
    faBtn.setAttribute("aria-pressed", String(state.firstAuthorOnly));

    const searchInput = document.getElementById("pub-search");
    searchInput.placeholder = uiPub.searchPlaceholder;
    if (searchInput.value !== state.searchQuery) {
      searchInput.value = state.searchQuery;
    }

    // Topic filter pills
    const topicContainer = document.getElementById("topic-filters");
    topicContainer.innerHTML = (DATA.publicationTopics || [])
      .map(
        (tp) => `
          <button type="button" class="topic-pill ${state.pubTopic === tp.id ? "active" : ""}" data-topic="${escapeHtml(tp.id)}">
            ${escapeHtml(t(tp.label))}
          </button>
        `
      )
      .join("");

    topicContainer.querySelectorAll("[data-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pubTopic = btn.getAttribute("data-topic");
        renderPublications();
      });
    });

    // Filter publications
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = allPubs.filter((p) => {
      // If user actively searches or selects a specific topic, search across all works if needed, or respect current view
      if (state.pubView === "selected" && !q && !p.selected) return false;
      if (state.pubTopic !== "all" && p.topic !== state.pubTopic) return false;
      if (state.firstAuthorOnly && !p.isFirstAuthor && !getAuthorshipRole(p)) return false;
      if (q) {
        const hay = `${p.title} ${p.authors} ${p.venue} ${p.venueShort} ${p.year} ${p.note ? t(p.note) : ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    document.getElementById("pub-rail-note").textContent = uiPub.railCount(filtered.length, allPubs.length);

    const container = document.getElementById("publications-container");
    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state">${escapeHtml(uiPub.empty)}</div>`;
      return;
    }

    // Group by year descending
    const byYear = new Map();
    filtered.forEach((p) => {
      const y = p.year;
      if (!byYear.has(y)) byYear.set(y, []);
      byYear.get(y).push(p);
    });

    const years = Array.from(byYear.keys()).sort((a, b) => b - a);
    container.innerHTML = years
      .map((year) => {
        const itemsHtml = byYear
          .get(year)
          .map((pub) => renderPubItem(pub, uiPub))
          .join("");
        return `
          <div class="pub-year-group">
            <div class="pub-year-header">
              <span class="pub-year-label">${escapeHtml(year)}</span>
              <span class="pub-year-line" aria-hidden="true"></span>
            </div>
            <ul class="pub-list">${itemsHtml}</ul>
          </div>
        `;
      })
      .join("");

    // Bind drawer & copy buttons
    container.querySelectorAll("[data-drawer-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-drawer-toggle");
        state.openDrawers[key] = !state.openDrawers[key];
        renderPublications();
      });
    });

    container.querySelectorAll("[data-copy-bib]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pubId = btn.getAttribute("data-copy-bib");
        const pub = allPubs.find((item) => item.id === pubId);
        if (pub) {
          copyText(buildBibtex(pub), uiPub.copiedBib);
        }
      });
    });
  }

  function renderPubItem(pub, uiPub) {
    const tierClass = `tier-${pub.venueTier || "journal"}`;
    const isFlagship = pub.venueTier === "flagship";
    const resolvedUrl = t(pub.url);
    const titleInner = escapeHtml(pub.title);
    const titleMarkup = resolvedUrl
      ? `<a href="${escapeHtml(resolvedUrl)}" target="_blank" rel="noopener">${titleInner}</a>`
      : titleInner;

    const role = getAuthorshipRole(pub);
    const roleLabelMap = {
      first: uiPub.roleFirst,
      cofirst: uiPub.roleCoFirst,
      "first-corr": uiPub.roleFirstCorr,
      "cofirst-corr": uiPub.roleCoFirstCorr,
      corr: uiPub.roleCorr
    };
    const roleLabel = role ? (roleLabelMap[role] || "") : "";
    const noteText = pub.note ? t(pub.note) : "";

    const absKey = `${pub.id}:abs`;
    const bibKey = `${pub.id}:bib`;
    const absOpen = !!state.openDrawers[absKey];
    const bibOpen = !!state.openDrawers[bibKey];

    const links = [];
    if (resolvedUrl) {
      links.push(`<a href="${escapeHtml(resolvedUrl)}" target="_blank" rel="noopener" class="pub-chip-link">${escapeHtml(uiPub.paper)} ${ICONS.arrowUpRight}</a>`);
    }
    if (pub.code) {
      links.push(`<a href="${escapeHtml(pub.code)}" target="_blank" rel="noopener" class="pub-chip-link">${escapeHtml(uiPub.code)} ${ICONS.arrowUpRight}</a>`);
    }
    if (pub.data) {
      links.push(`<a href="${escapeHtml(pub.data)}" target="_blank" rel="noopener" class="pub-chip-link">${escapeHtml(uiPub.data)} ${ICONS.arrowUpRight}</a>`);
    }
    if (pub.abstract) {
      links.push(
        `<button type="button" class="pub-chip-link ${absOpen ? "open" : ""}" data-drawer-toggle="${escapeHtml(absKey)}">${escapeHtml(uiPub.abstract)}</button>`
      );
    }
    links.push(
      `<button type="button" class="pub-chip-link ${bibOpen ? "open" : ""}" data-drawer-toggle="${escapeHtml(bibKey)}">${escapeHtml(uiPub.bibtex)}</button>`
    );

    const bibtex = buildBibtex(pub);

    return `
      <li class="pub-item ${isFlagship ? "is-flagship" : ""}">
        <div class="pub-top-row">
          <span class="venue-badge ${escapeHtml(tierClass)}">${escapeHtml(pub.venueShort || pub.venue)}</span>
          ${roleLabel ? `<span class="pub-role-tag">${escapeHtml(roleLabel)}</span>` : ""}
          ${noteText ? `<span class="pub-note-inline">${escapeHtml(noteText)}</span>` : ""}
        </div>
        <h3 class="pub-title">${titleMarkup}</h3>
        <p class="pub-authors">${formatAuthors(pub.authors)}</p>
        <p class="pub-venue-full">${escapeHtml(pub.venue)}, ${escapeHtml(pub.year)}</p>
        <div class="pub-links">${links.join("")}</div>
        ${
          pub.abstract
            ? `<div class="pub-drawer ${absOpen ? "open" : ""}">${escapeHtml(pub.abstract)}</div>`
            : ""
        }
        <div class="pub-drawer ${bibOpen ? "open" : ""}">
          <div class="bibtex-wrap">
            <button type="button" class="copy-bib-btn" data-copy-bib="${escapeHtml(pub.id)}">${escapeHtml(uiPub.copyBib)}</button>
            <pre class="bibtex-pre">${escapeHtml(bibtex)}</pre>
          </div>
        </div>
      </li>
    `;
  }

  // Render Experience & Education
  function renderTimeline(listId, items) {
    const el = document.getElementById(listId);
    el.innerHTML = (items || [])
      .map(
        (it) => `
          <div class="timeline-row">
            <div class="timeline-period">${escapeHtml(t(it.period))}</div>
            <div>
              <div class="timeline-org-line">
                <h4 class="timeline-org">${escapeHtml(t(it.org))}</h4>
                <span class="timeline-loc">${escapeHtml(t(it.location))}</span>
              </div>
              <div class="timeline-role">${escapeHtml(t(it.role))}</div>
              ${it.detail ? `<p class="timeline-detail">${escapeHtml(t(it.detail))}</p>` : ""}
            </div>
          </div>
        `
      )
      .join("");
  }

  // Render Honors, Patents & Academic Service
  function renderHonorsAndPatents() {
    document.getElementById("honors-list").innerHTML = (DATA.honors || [])
      .map(
        (h) => `
          <div class="record-row">
            <div class="record-year">${escapeHtml(t(h.year))}</div>
            <div>
              <h4 class="record-title">${escapeHtml(t(h.title))}</h4>
              ${h.detail ? `<p class="record-meta">${escapeHtml(t(h.detail))}</p>` : ""}
            </div>
          </div>
        `
      )
      .join("");

    document.getElementById("patents-list").innerHTML = (DATA.patentsAndGrants || [])
      .map(
        (pg) => `
          <div class="record-row">
            <div class="record-year">${escapeHtml(t(pg.year))}</div>
            <div>
              <div class="record-title-wrap">
                <span class="record-tag">${escapeHtml(t(pg.tag))}</span>
                <h4 class="record-title">${escapeHtml(t(pg.title))}</h4>
              </div>
              ${pg.meta ? `<p class="record-meta">${escapeHtml(t(pg.meta))}</p>` : ""}
            </div>
          </div>
        `
      )
      .join("");

    const serviceEl = document.getElementById("service-list");
    if (serviceEl) {
      serviceEl.innerHTML = (DATA.academicService || [])
        .map(
          (sv) => `
            <div class="record-row">
              <div class="record-year">${escapeHtml(t(sv.category))}</div>
              <div class="service-venues">
                ${(sv.venues || [])
                  .map(
                    (v) =>
                      `<span class="service-pill ${v.flagship ? "flagship" : ""}">${escapeHtml(v.name)}</span>`
                  )
                  .join("")}
              </div>
            </div>
          `
        )
        .join("");
    }
  }

  // Render Footer
  function renderFooter() {
    const p = DATA.profile;
    document.getElementById("footer-name").textContent = `${p.nameEn} · ${p.nameZh}`;
    document.getElementById("footer-note").textContent = t(p.tagline);
    document.getElementById("footer-updated").textContent = UI[state.lang].footer.updated(
      DATA.settings.lastUpdated || "2026"
    );
  }

  function renderAll() {
    renderStaticLabels();
    renderHero();
    renderSpotlights();
    renderThemes();
    renderNews();
    renderPublications();
    renderTimeline("experience-list", DATA.experience);
    renderTimeline("education-list", DATA.education);
    renderHonorsAndPatents();
    renderFooter();
  }

  // Scroll Spy for Navigation
  function setupScrollSpy() {
    const sections = ["about", "research", "news", "publications", "experience", "honors"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    function onScroll() {
      const scrollPos = window.scrollY + 130;
      let currentId = "about";
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.id;
        }
      }
      navLinks.forEach((lnk) => {
        lnk.classList.toggle("active", lnk.getAttribute("href") === `#${currentId}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Initialize Event Listeners
  function init() {
    applyTheme();
    renderAll();
    setupScrollSpy();

    // Language switcher
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang-btn");
        if (nextLang && nextLang !== state.lang) {
          state.lang = nextLang;
          safeStorageSet("txlv_lang", state.lang);
          renderAll();
        }
      });
    });

    // Theme switcher
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        state.theme = state.theme === "light" ? "dark" : "light";
        applyTheme();
      });
    }

    // Publication view switcher (Selected / All)
    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pubView = btn.getAttribute("data-view");
        renderPublications();
      });
    });

    // First-author filter
    const faBtn = document.getElementById("first-author-toggle");
    if (faBtn) {
      faBtn.addEventListener("click", () => {
        state.firstAuthorOnly = !state.firstAuthorOnly;
        renderPublications();
      });
    }

    // Live search
    const searchInput = document.getElementById("pub-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value || "";
        renderPublications();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
