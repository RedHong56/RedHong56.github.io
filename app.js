/* RedHong56.github.io — Portfolio App Controller */
(() => {
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];

  // Exact Notion Gallery View order per tab (All / Projects / Lectures / Others)
  const VIEW_ORDER = {
    All: [
      "cpp-ds-algo",
      "cpp-basic-oop",
      "knou-linear-algebra",
      "knou-programming-languages",
      "starry-tarot",
      "xflow",
      "pintos",
      "unreal-sound-design",
      "unreal-media-art",
      "media-art-hardware",
      "unreal-blender-animations",
      "audio-operating"
    ],
    Projects: [
      "starry-tarot",
      "xflow",
      "pintos",
      "media-art-hardware",
      "unreal-media-art",
      "unreal-blender-animations"
    ],
    Lectures: [
      "cpp-ds-algo",
      "cpp-basic-oop",
      "unreal-sound-design",
      "knou-linear-algebra",
      "knou-programming-languages"
    ],
    Others: [
      "audio-operating"
    ]
  };

  // DOM refs
  const cardGrid = document.getElementById("cardGrid");
  const emptyState = document.getElementById("emptyState");
  const resetFilterBtn = document.getElementById("resetFilterBtn");
  const searchInput = document.getElementById("searchInput");
  const catTabs = document.getElementById("catTabs");
  const tagFilters = document.getElementById("tagFilters");
  const themeToggle = document.getElementById("themeToggle");

  const projectModal = document.getElementById("projectModal");
  const modalCrumb = document.getElementById("modalCrumb");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const copyLinkBtn = document.getElementById("copyLinkBtn");

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCaption = document.getElementById("lbCaption");
  const lbClose = document.getElementById("lbClose");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");

  // App state
  const state = {
    category: "All",
    tag: "ALL",
    query: "",
    activeSlug: null,
    lightboxItems: [],
    lightboxIndex: 0
  };

  /* -------------------- Utilities -------------------- */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeCategory(cat) {
    if (!cat) return "All";
    if (cat === "Lecture") return "Lectures";
    return VIEW_ORDER[cat] ? cat : "All";
  }

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function initMermaid() {
    if (!window.mermaid) return;
    window.mermaid.initialize({
      startOnLoad: false,
      securityLevel: "loose",
      theme: currentTheme() === "dark" ? "dark" : "neutral",
      fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    });
  }

  /* -------------------- Theme Toggle (Light Default) -------------------- */
  function applyTheme(theme) {
    const t = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
    themeToggle.textContent = t === "dark" ? "Light" : "Dark";
    themeToggle.setAttribute("title", t === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환");
    try {
      localStorage.setItem("rh56_theme_v2", t);
    } catch (_) {}
    initMermaid();
    if (state.activeSlug) {
      renderMermaidInModal();
    }
  }

  (function restoreTheme() {
    let saved = "light";
    try {
      saved = localStorage.getItem("rh56_theme_v2") || "light";
    } catch (_) {}
    applyTheme(saved);
  })();

  themeToggle.addEventListener("click", () => {
    applyTheme(currentTheme() === "dark" ? "light" : "dark");
  });

  /* -------------------- Counts & Filtering -------------------- */
  function updateCategoryCounts() {
    const map = {
      cntAll: VIEW_ORDER.All.length,
      cntProjects: VIEW_ORDER.Projects.length,
      cntLectures: VIEW_ORDER.Lectures.length,
      cntLecture: VIEW_ORDER.Lectures.length,
      cntOthers: VIEW_ORDER.Others.length
    };
    Object.entries(map).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    });
  }

  function matchesTag(project, selectedTag) {
    if (selectedTag === "ALL") return true;
    const needle = selectedTag.toLowerCase();
    return project.tags.some((t) => {
      const tl = t.toLowerCase();
      if (needle === "c++") return tl === "c++" || tl.includes("c++");
      if (needle === "c#") return tl === "c#" || tl.includes("c#");
      return tl.includes(needle);
    });
  }

  function matchesQuery(project, q) {
    if (!q) return true;
    const haystack = [
      project.title,
      project.subtitle,
      project.summary,
      project.categoryLabel,
      project.year,
      ...project.tags
    ]
      .join(" ")
      .toLowerCase();
    return q
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .every((term) => haystack.includes(term));
  }

  function getOrderedProjectsForCategory(cat) {
    const norm = normalizeCategory(cat);
    const bySlug = new Map(projects.map((p) => [p.slug, p]));
    const order = VIEW_ORDER[norm];
    if (order) {
      return order.map((slug) => bySlug.get(slug)).filter(Boolean);
    }
    return projects.filter((p) => norm === "All" || normalizeCategory(p.category) === norm);
  }

  function getFilteredProjects() {
    const ordered = getOrderedProjectsForCategory(state.category);
    return ordered.filter((p) => {
      if (!matchesTag(p, state.tag)) return false;
      if (!matchesQuery(p, state.query)) return false;
      return true;
    });
  }

  /* -------------------- Card Grid Rendering -------------------- */
  function renderCards() {
    const list = getFilteredProjects();
    if (list.length === 0) {
      cardGrid.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    cardGrid.innerHTML = list
      .map((p) => {
        const tagsHtml = p.tags
          .map((tag) => {
            const isDanger = tag.includes("AI 0%");
            const cls = isDanger ? "card-tag tag-highlight" : "card-tag";
            return `<span class="${cls}">${escapeHtml(tag)}</span>`;
          })
          .join("");

        const yearHtml = p.year ? `<span class="card-year-text">${escapeHtml(p.year)}</span>` : "";

        return `
          <article class="project-card" data-slug="${escapeHtml(p.slug)}" tabindex="0" role="button" aria-label="${escapeHtml(p.title)} 상세 보기">
            <div class="card-thumb">
              <img src="${escapeHtml(p.thumb)}" alt="${escapeHtml(p.title)} 썸네일" loading="lazy" />
            </div>
            <div class="card-body">
              <div class="card-meta-line">
                <span>${escapeHtml(p.categoryLabel)}</span>
                ${yearHtml}
              </div>
              <h3 class="card-title">${escapeHtml(p.title)}</h3>
              <p class="card-summary">${escapeHtml(p.summary)}</p>
              <div class="card-tags">${tagsHtml}</div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function resetAllFilters() {
    state.category = "All";
    state.tag = "ALL";
    state.query = "";
    searchInput.value = "";
    catTabs.querySelectorAll(".cat-tab").forEach((el) => {
      el.classList.toggle("active", normalizeCategory(el.dataset.cat) === "All");
    });
    tagFilters.querySelectorAll(".tag-btn").forEach((el) => {
      el.classList.toggle("active", el.dataset.tag === "ALL");
    });
    renderCards();
  }

  /* -------------------- Filter Events -------------------- */
  catTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-tab");
    if (!btn) return;
    state.category = normalizeCategory(btn.dataset.cat);
    catTabs.querySelectorAll(".cat-tab").forEach((el) => el.classList.toggle("active", el === btn));
    renderCards();
  });

  tagFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".tag-btn");
    if (!btn) return;
    state.tag = btn.dataset.tag || "ALL";
    tagFilters.querySelectorAll(".tag-btn").forEach((el) => el.classList.toggle("active", el === btn));
    renderCards();
  });

  searchInput.addEventListener("input", (e) => {
    state.query = e.target.value.trim();
    renderCards();
  });

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener("click", resetAllFilters);
  }

  cardGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (!card) return;
    openProjectModal(card.dataset.slug, true);
  });

  cardGrid.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest(".project-card");
    if (!card) return;
    e.preventDefault();
    openProjectModal(card.dataset.slug, true);
  });

  /* -------------------- Modal Detail Rendering -------------------- */
  function buildModalHtml(p) {
    const metaHtml = (p.meta || [])
      .map(
        (m) => `
        <div class="meta-row">
          <div class="meta-label">${escapeHtml(m.label)}</div>
          <div class="meta-val">${escapeHtml(m.value)}</div>
        </div>`
      )
      .join("");

    const linksHtml = (p.links || [])
      .map((l) => {
        const cls = l.primary ? "btn-primary" : "btn-outline";
        return `<a class="${cls}" href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.label)} ↗</a>`;
      })
      .join("");

    const tagsHtml = (p.tags || [])
      .map((t) => {
        const cls = t.includes("AI 0%") ? "card-tag tag-highlight" : "card-tag";
        return `<span class="${cls}">${escapeHtml(t)}</span>`;
      })
      .join("");

    const calloutHtml = p.callout
      ? `
        <div class="callout ${p.callout.type === "danger" ? "callout-red" : ""}">
          <div class="callout-title">${escapeHtml(p.callout.title)}</div>
          <div>${p.callout.body}</div>
        </div>`
      : "";

    const videosHtml = (p.videos || [])
      .map(
        (v) => `
        <div class="detail-section">
          <h4>${escapeHtml(v.title)}</h4>
          <div class="video-wrap">
            <iframe
              src="https://www.youtube.com/embed/${encodeURIComponent(v.id)}?rel=0"
              title="${escapeHtml(v.title)}"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen></iframe>
          </div>
        </div>`
      )
      .join("");

    let galleryIdx = 0;
    const lightboxList = [];

    const sectionsHtml = (p.sections || [])
      .map((sec) => {
        let inner = "";

        if (sec.paragraphs) {
          inner += sec.paragraphs.map((text) => `<p>${text}</p>`).join("");
        }

        if (sec.bullets) {
          inner += `<ul>${sec.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`;
        }

        if (sec.table) {
          const ths = sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
          const trs = sec.table.rows
            .map(
              (row) =>
                `<tr>${row
                  .map((cell) => `<td>${String(cell).replace(/\n/g, "<br/>")}</td>`)
                  .join("")}</tr>`
            )
            .join("");
          inner += `
            <div class="table-scroll">
              <table class="data-table">
                <thead><tr>${ths}</tr></thead>
                <tbody>${trs}</tbody>
              </table>
            </div>`;
        }

        if (sec.mermaid) {
          inner += `<div class="mermaid-box"><pre class="mermaid" data-src="${escapeHtml(sec.mermaid)}">${escapeHtml(sec.mermaid)}</pre></div>`;
        }

        if (sec.code) {
          inner += `<pre class="code-block"><code>${escapeHtml(sec.code.content)}</code></pre>`;
        }

        if (sec.localVideos && sec.localVideos.length > 0) {
          const singleCls = sec.localVideos.length === 1 ? " single" : "";
          const vItems = sec.localVideos
            .map(
              (v) => `
              <figure class="local-video-card">
                <video controls preload="metadata" playsinline src="${escapeHtml(v.src)}"></video>
                ${v.title ? `<figcaption>${escapeHtml(v.title)}</figcaption>` : ""}
              </figure>`
            )
            .join("");
          inner += `<div class="local-video-grid${singleCls}">${vItems}</div>`;
        }

        if (sec.gallery && sec.gallery.length > 0) {
          const singleCls = sec.gallery.length === 1 ? " single" : "";
          const items = sec.gallery
            .map((img) => {
              const idx = galleryIdx++;
              lightboxList.push({ src: img.src, caption: img.caption || p.title });
              const wideCls = img.wide ? " wide" : "";
              return `
                <figure class="gallery-item${wideCls}" data-lb-idx="${idx}">
                  <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption || p.title)}" loading="lazy" />
                  ${img.caption ? `<figcaption>${escapeHtml(img.caption)}</figcaption>` : ""}
                </figure>`;
            })
            .join("");
          inner += `<div class="gallery-grid${singleCls}">${items}</div>`;
        }

        return `
          <section class="detail-section">
            <h3>${escapeHtml(sec.heading)}</h3>
            ${inner}
          </section>`;
      })
      .join("");

    state.lightboxItems = lightboxList;

    return `
      <div class="detail-hero">
        <div class="card-tags">${tagsHtml}</div>
        <h2 class="detail-title">${escapeHtml(p.title)}</h2>
        <p class="detail-sub">${escapeHtml(p.subtitle)}</p>
        <div class="detail-meta-list">${metaHtml}</div>
        ${linksHtml ? `<div class="detail-links">${linksHtml}</div>` : ""}
      </div>
      ${calloutHtml}
      ${videosHtml}
      ${sectionsHtml}
    `;
  }

  async function renderMermaidInModal() {
    if (!window.mermaid) return;
    const nodes = modalBody.querySelectorAll(".mermaid");
    if (!nodes.length) return;
    nodes.forEach((el) => {
      el.removeAttribute("data-processed");
      const raw = el.getAttribute("data-src");
      if (raw) el.textContent = raw;
    });
    try {
      await window.mermaid.run({ nodes });
    } catch (err) {
      console.warn("Mermaid render error:", err);
    }
  }

  function openProjectModal(slug, pushHash) {
    const project = projects.find((p) => p.slug === slug);
    if (!project) return;

    state.activeSlug = slug;
    modalCrumb.textContent = `Portfolio / ${project.title}`;
    modalBody.innerHTML = buildModalHtml(project);
    projectModal.hidden = false;
    projectModal.scrollTop = 0;
    document.body.classList.add("modal-open");

    if (pushHash) {
      const targetHash = `#project/${slug}`;
      if (window.location.hash !== targetHash) {
        history.pushState({ slug }, "", targetHash);
      }
    }

    renderMermaidInModal();
  }

  function closeProjectModal(updateHash) {
    if (projectModal.hidden) return;
    projectModal.hidden = true;
    modalBody.innerHTML = "";
    document.body.classList.remove("modal-open");
    state.activeSlug = null;

    if (updateHash && window.location.hash.startsWith("#project/")) {
      history.replaceState(null, "", "#portfolio");
    }
  }

  closeModalBtn.addEventListener("click", () => closeProjectModal(true));
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal(true);
  });

  copyLinkBtn.addEventListener("click", async () => {
    if (!state.activeSlug) return;
    const url = `${window.location.origin}${window.location.pathname}#project/${state.activeSlug}`;
    try {
      await navigator.clipboard.writeText(url);
      copyLinkBtn.textContent = "복사 완료";
      setTimeout(() => {
        copyLinkBtn.textContent = "링크 복사";
      }, 1500);
    } catch (_) {
      window.prompt("아래 링크를 복사하세요:", url);
    }
  });

  /* -------------------- Lightbox -------------------- */
  function openLightbox(index) {
    if (!state.lightboxItems.length) return;
    const len = state.lightboxItems.length;
    state.lightboxIndex = ((index % len) + len) % len;
    const item = state.lightboxItems[state.lightboxIndex];
    lbImg.src = item.src;
    lbImg.alt = item.caption || "";
    lbCaption.textContent = `${state.lightboxIndex + 1} / ${len} — ${item.caption || ""}`;
    lbPrev.hidden = len <= 1;
    lbNext.hidden = len <= 1;
    lightbox.hidden = false;
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lbImg.src = "";
  }

  modalBody.addEventListener("click", (e) => {
    const fig = e.target.closest(".gallery-item[data-lb-idx]");
    if (!fig) return;
    openLightbox(Number(fig.dataset.lbIdx));
  });

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => openLightbox(state.lightboxIndex - 1));
  lbNext.addEventListener("click", () => openLightbox(state.lightboxIndex + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.hidden) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
      else if (e.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
      return;
    }
    if (!projectModal.hidden && e.key === "Escape") {
      closeProjectModal(true);
    }
  });

  /* -------------------- Hash Routing -------------------- */
  function syncFromHash() {
    const hash = window.location.hash || "";
    const match = hash.match(/^#project\/([a-z0-9-]+)$/i);
    if (match) {
      openProjectModal(match[1], false);
    } else if (!projectModal.hidden) {
      closeProjectModal(false);
    }
  }

  window.addEventListener("hashchange", syncFromHash);

  /* -------------------- Bootstrap -------------------- */
  updateCategoryCounts();
  renderCards();
  syncFromHash();
})();
