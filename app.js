(function () {
  const MADHHAB_META = {
    hanafi: { label: "Mazhab Hanafi", badgeClass: "badge-hanafi" },
    maliki: { label: "Mazhab Maliki", badgeClass: "badge-maliki" },
    syafii: { label: "Mazhab Syafi'i", badgeClass: "badge-syafii" },
    hanbali: { label: "Mazhab Hanbali", badgeClass: "badge-hanbali" }
  };

  const state = {
    category: "all",
    query: "",
    madhhabView: "empat", // "empat" | "hanafi" | "maliki" | "syafii" | "hanbali"
    selectedTopicId: FIQH_TOPICS[0].id,
    aiResult: null,
    isLoadingAi: false
  };

  // DOM Elements
  const elForm = document.getElementById("qa-form");
  const elInput = document.getElementById("question-input");
  const elClearBtn = document.getElementById("btn-clear");
  const elCategoryChips = document.getElementById("category-chips");
  const elMadhhabPills = document.getElementById("madhhab-pills");
  const elTopicsList = document.getElementById("topics-list");
  const elResultsCount = document.getElementById("results-count");
  const elAnswerPanel = document.getElementById("answer-panel");
  const elToast = document.getElementById("toast");

  // Modals
  const elModalBooks = document.getElementById("modal-books");
  const elModalAi = document.getElementById("modal-ai");
  const elBooksDir = document.getElementById("books-directory");
  const elShamelaSearchForm = document.getElementById("shamela-direct-search");
  const elShamelaQueryInput = document.getElementById("shamela-query-input");
  const elGeminiKeyInput = document.getElementById("gemini-api-key");
  const elAiStatusMsg = document.getElementById("ai-status-msg");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function showToast(message) {
    elToast.textContent = message;
    elToast.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      elToast.classList.add("hidden");
    }, 2400);
  }

  function getFilteredTopics() {
    const q = state.query.trim().toLowerCase();
    return FIQH_TOPICS.filter((topic) => {
      const catMatch = state.category === "all" || topic.category === state.category;
      if (!catMatch) return false;
      if (!q) return true;

      const haystack = [
        topic.question,
        topic.summary,
        topic.categoryLabel,
        ...(topic.keywords || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderSidebar() {
    const filtered = getFilteredTopics();
    elResultsCount.textContent = `${filtered.length} masalah`;

    if (filtered.length === 0) {
      elTopicsList.innerHTML = `
        <p style="font-size:0.84rem;color:var(--text-muted);padding:8px 4px;margin:0;">
          Tidak ada topik lokal yang cocok dengan "<strong>${escapeHtml(state.query)}</strong>".
        </p>
      `;
      return;
    }

    elTopicsList.innerHTML = filtered
      .map((topic) => {
        const isActive = !state.aiResult && topic.id === state.selectedTopicId;
        return `
          <button class="topic-item ${isActive ? "active" : ""}" data-id="${topic.id}" type="button">
            <span class="topic-item-cat">${escapeHtml(topic.categoryLabel)}</span>
            <p class="topic-item-title">${escapeHtml(topic.question)}</p>
          </button>
        `;
      })
      .join("");

    elTopicsList.querySelectorAll(".topic-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.aiResult = null;
        state.selectedTopicId = btn.dataset.id;
        renderSidebar();
        renderAnswer();
      });
    });
  }

  function buildShamelaBookUrl(bookId, page) {
    if (!bookId) return "https://shamela.ws";
    return page
      ? `https://shamela.ws/book/${encodeURIComponent(bookId)}/${encodeURIComponent(page)}`
      : `https://shamela.ws/book/${encodeURIComponent(bookId)}`;
  }

  function buildShamelaSearchUrl(query) {
    return `https://shamela.ws/search?q=${encodeURIComponent(query || "")}`;
  }

  function renderMadhhabCard(key, data) {
    const meta = MADHHAB_META[key];
    const shamelaUrl = data.shamelaBookId
      ? buildShamelaBookUrl(data.shamelaBookId, data.shamelaPage)
      : buildShamelaSearchUrl(data.book || data.arabicIbarah);

    return `
      <section class="madhhab-card" data-madhhab="${key}">
        <div class="madhhab-card-head">
          <div class="madhhab-name-wrap">
            <span class="madhhab-badge ${meta.badgeClass}">${meta.label}</span>
          </div>
          <span class="hukum-pill">${escapeHtml(data.hukum)}</span>
        </div>

        <p class="madhhab-opinion">${escapeHtml(data.opinion)}</p>

        <div class="turats-box">
          <div class="turats-header">
            <span class="turats-label">Ibarah Kitab Turats</span>
            <button
              class="btn btn-ghost btn-sm btn-copy-citation"
              type="button"
              data-copy="${escapeHtml(
                `${meta.label} — ${data.book} (${data.juzPage}):\n"${data.arabicIbarah}"\nArtinya: ${data.turatsTranslation}\nRujukan Maktabah Syamilah: ${shamelaUrl}`
              )}"
              title="Salin teks Arab dan sitasi kitab"
            >
              Salin Sitasi
            </button>
          </div>
          <p class="arabic-text" lang="ar" dir="rtl">${escapeHtml(data.arabicIbarah)}</p>
          <p class="turats-trans">${escapeHtml(data.turatsTranslation)}</p>

          <div class="turats-ref">
            <div class="turats-book-info">
              <strong>${escapeHtml(data.book)}</strong> · ${escapeHtml(data.author)} (${escapeHtml(data.juzPage)})
            </div>
            <div class="turats-actions">
              <a
                class="btn btn-shamela btn-sm"
                href="${shamelaUrl}"
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka di Syamilah ↗
              </a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderTopicDetail(topic) {
    const shamelaTopicUrl = buildShamelaSearchUrl(topic.shamelaQuery || topic.question);
    const keysToRender =
      state.madhhabView === "empat"
        ? ["hanafi", "maliki", "syafii", "hanbali"]
        : [state.madhhabView];

    const dalilHtml = topic.dalilUmum
      ? `
        <div class="dalil-umum-box">
          <div class="dalil-umum-label">${escapeHtml(topic.dalilUmum.label)}</div>
          <p class="arabic-text" lang="ar" dir="rtl">${escapeHtml(topic.dalilUmum.arabic)}</p>
          <p class="dalil-trans">${escapeHtml(topic.dalilUmum.translation)}</p>
          <div class="dalil-source">${escapeHtml(topic.dalilUmum.source)}</div>
        </div>
      `
      : "";

    elAnswerPanel.innerHTML = `
      <div class="answer-header-card">
        <div class="answer-meta">
          <span class="badge-cat">${escapeHtml(topic.categoryLabel)}</span>
          <a
            class="btn btn-shamela btn-sm"
            href="${shamelaTopicUrl}"
            target="_blank"
            rel="noopener noreferrer"
          >
            Cari Topik di Maktabah Syamilah ↗
          </a>
        </div>
        <h2 class="answer-title">${escapeHtml(topic.question)}</h2>
        <p class="answer-summary">${escapeHtml(topic.summary)}</p>
        ${dalilHtml}
      </div>

      <div class="madhhab-grid ${keysToRender.length === 1 ? "single-view" : ""}">
        ${keysToRender.map((k) => renderMadhhabCard(k, topic.madhhabs[k])).join("")}
      </div>
    `;

    elAnswerPanel.querySelectorAll(".btn-copy-citation").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copy);
          showToast("Sitasi & ibarah berhasil disalin.");
        } catch {
          showToast("Gagal menyalin ke clipboard.");
        }
      });
    });
  }

  function renderAnswer() {
    if (state.isLoadingAi) {
      elAnswerPanel.innerHTML = `
        <div class="loading-box">
          <div class="spinner"></div>
          <h3 style="margin:0 0 6px;">Menelusuri Rujukan Kitab Turats...</h3>
          <p style="margin:0;color:var(--text-muted);font-size:0.9rem;">Menyusun pendapat empat mazhab dan dalil kitab klasik.</p>
        </div>
      `;
      return;
    }

    if (state.aiResult) {
      renderTopicDetail(state.aiResult);
      return;
    }

    const filtered = getFilteredTopics();
    let topic = filtered.find((t) => t.id === state.selectedTopicId);

    if (!topic && filtered.length > 0) {
      topic = filtered[0];
      state.selectedTopicId = topic.id;
    }

    if (topic) {
      renderTopicDetail(topic);
      return;
    }

    // No local match found
    const query = state.query.trim();
    const hasKey = Boolean(localStorage.getItem("fiqh_gemini_key"));
    const shamelaUrl = buildShamelaSearchUrl(query);

    elAnswerPanel.innerHTML = `
      <div class="empty-state">
        <h3>Masalah belum ada di database lokal</h3>
        <p>
          Pertanyaan <strong>"${escapeHtml(query)}"</strong> belum tersedia pada daftar ringkasan lokal.
          Anda dapat langsung mencari pembahasannya di Maktabah Syamilah atau menggunakan mode AI Turats.
        </p>
        <div class="empty-actions">
          <a class="btn btn-shamela" href="${shamelaUrl}" target="_blank" rel="noopener noreferrer">
            Cari di Maktabah Syamilah ↗
          </a>
          <button id="btn-ask-ai-now" class="btn btn-primary" type="button">
            ${hasKey ? "Tanya AI + Dalil Turats" : "Aktifkan AI Turats (API Key)"}
          </button>
        </div>
      </div>
    `;

    const askBtn = document.getElementById("btn-ask-ai-now");
    if (askBtn) {
      askBtn.addEventListener("click", () => {
        if (hasKey) {
          askGeminiFiqh(query);
        } else {
          openModal(elModalAi);
        }
      });
    }
  }

  const GEMINI_MODELS = [
    "gemini-3.5-flash-lite",
    "gemini-3.5-flash"
  ];

  async function discoverGeminiModels(apiKey) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`
      );
      if (!res.ok) return [];
      const data = await res.json();
      const models = (data.models || [])
        .filter((m) => (m.supportedGenerationMethods || []).includes("generateContent"))
        .map((m) => m.name.replace(/^models\//, ""))
        .filter((name) => name.includes("gemini") && name.includes("flash"));
      return models;
    } catch {
      return [];
    }
  }

  async function callGeminiWithFallback(apiKey, payload) {
    let lastError = null;
    const tried = new Set();

    async function tryList(list) {
      for (const model of list) {
        if (tried.has(model)) continue;
        tried.add(model);
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          }
        );
        const data = await res.json();
        if (res.ok) {
          return data;
        }
        lastError = new Error(data?.error?.message || `HTTP ${res.status}`);
        if (![400, 404, 429, 503].includes(res.status)) {
          throw lastError;
        }
      }
      return null;
    }

    const firstPass = await tryList(GEMINI_MODELS);
    if (firstPass) return firstPass;

    const discovered = await discoverGeminiModels(apiKey);
    if (discovered.length > 0) {
      const secondPass = await tryList(discovered);
      if (secondPass) return secondPass;
    }

    throw lastError || new Error("Semua model Gemini sedang sibuk atau tidak tersedia.");
  }

  async function askGeminiFiqh(question) {
    const apiKey = localStorage.getItem("fiqh_gemini_key");
    if (!apiKey) {
      openModal(elModalAi);
      return;
    }

    state.isLoadingAi = true;
    renderAnswer();

    const prompt = `Anda adalah seorang pakar fiqh perbandingan mazhab (fiqh muqaran). Jawab pertanyaan fiqh berikut dalam bahasa Indonesia dengan menyertakan dalil Al-Qur'an/Hadits dan pendapat empat mazhab (Hanafi, Maliki, Syafi'i, Hanbali) beserta ibarah/teks Arab dari kitab turats mu'tabar.
Pertanyaan: "${question}"

Kembalikan HANYA JSON valid tanpa markdown fence, dengan struktur persis berikut:
{
  "categoryLabel": "Nama Bab Fiqh (mis. Thaharah / Shalat / Muamalah)",
  "question": "Pertanyaan yang dirapikan",
  "summary": "Ringkasan titik temu dan perbedaan ulama",
  "shamelaQuery": "kata kunci Arab pendek untuk dicari di shamela.ws",
  "dalilUmum": {
    "label": "Dalil Al-Qur'an atau Hadits",
    "arabic": "teks Arab dalil",
    "translation": "terjemah Indonesia",
    "source": "sumber surat/ayat atau perawi hadits"
  },
  "madhhabs": {
    "hanafi": {
      "hukum": "Kesimpulan singkat hukum",
      "opinion": "Penjelasan pendapat mazhab Hanafi",
      "arabicIbarah": "teks Arab singkat dari kitab Hanafi",
      "turatsTranslation": "terjemah ibarah",
      "book": "Nama Kitab (mis. Bada'i al-Shana'i)",
      "author": "Nama Pengarang",
      "juzPage": "Juz & Halaman jika diketahui atau Bab terkait"
    },
    "maliki": { "hukum": "...", "opinion": "...", "arabicIbarah": "...", "turatsTranslation": "...", "book": "...", "author": "...", "juzPage": "..." },
    "syafii": { "hukum": "...", "opinion": "...", "arabicIbarah": "...", "turatsTranslation": "...", "book": "...", "author": "...", "juzPage": "..." },
    "hanbali": { "hukum": "...", "opinion": "...", "arabicIbarah": "...", "turatsTranslation": "...", "book": "...", "author": "...", "juzPage": "..." }
  }
}`;

    try {
      const data = await callGeminiWithFallback(apiKey, {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json" }
      });

      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      const cleaned = rawText.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
      const parsed = JSON.parse(cleaned);
      state.aiResult = parsed;
    } catch (err) {
      showToast(`AI Turats gagal: ${err.message || "Periksa API Key atau koneksi Anda."}`);
      state.aiResult = null;
    } finally {
      state.isLoadingAi = false;
      renderAnswer();
    }
  }

  function renderBooksDirectory() {
    elBooksDir.innerHTML = SHAMELA_BOOKS.map((b) => {
      const url = buildShamelaBookUrl(b.id);
      return `
        <div class="book-card">
          <div>
            <span class="topic-item-cat">${escapeHtml(b.madhhab)}</span>
            <h4>${escapeHtml(b.title)}</h4>
            <div class="book-card-ar" lang="ar" dir="rtl">${escapeHtml(b.arabicTitle)}</div>
            <p style="margin-top:4px;"><strong>${escapeHtml(b.author)}</strong></p>
            <p style="margin-top:4px;">${escapeHtml(b.desc)}</p>
          </div>
          <div>
            <a class="btn btn-shamela btn-sm" href="${url}" target="_blank" rel="noopener noreferrer">
              Buka Kitab di Shamela.ws ↗
            </a>
          </div>
        </div>
      `;
    }).join("");
  }

  function openModal(modal) {
    modal.classList.remove("hidden");
  }

  function closeModal(modal) {
    modal.classList.add("hidden");
  }

  // Event Listeners
  elInput.addEventListener("input", () => {
    state.query = elInput.value;
    state.aiResult = null;
    elClearBtn.classList.toggle("hidden", !state.query);
    renderSidebar();
    renderAnswer();
  });

  elClearBtn.addEventListener("click", () => {
    elInput.value = "";
    state.query = "";
    state.aiResult = null;
    elClearBtn.classList.add("hidden");
    renderSidebar();
    renderAnswer();
    elInput.focus();
  });

  elForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = elInput.value.trim();
    if (!q) return;

    const filtered = getFilteredTopics();
    if (filtered.length === 0 && localStorage.getItem("fiqh_gemini_key")) {
      askGeminiFiqh(q);
    } else {
      renderSidebar();
      renderAnswer();
    }
  });

  elCategoryChips.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      elCategoryChips.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      state.category = chip.dataset.category;
      state.aiResult = null;
      renderSidebar();
      renderAnswer();
    });
  });

  elMadhhabPills.querySelectorAll(".pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      elMadhhabPills.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.madhhabView = pill.dataset.madhhab;
      renderAnswer();
    });
  });

  document.getElementById("btn-shamela-books").addEventListener("click", () => {
    renderBooksDirectory();
    openModal(elModalBooks);
  });

  document.getElementById("btn-ai-settings").addEventListener("click", () => {
    elGeminiKeyInput.value = localStorage.getItem("fiqh_gemini_key") || "";
    elAiStatusMsg.classList.add("hidden");
    openModal(elModalAi);
  });

  document.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", () => {
      const targetId = el.getAttribute("data-close");
      closeModal(document.getElementById(targetId));
    });
  });

  elShamelaSearchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = elShamelaQueryInput.value.trim();
    if (!q) return;
    window.open(buildShamelaSearchUrl(q), "_blank", "noopener,noreferrer");
  });

  document.getElementById("btn-save-key").addEventListener("click", () => {
    const key = elGeminiKeyInput.value.trim();
    if (key) {
      localStorage.setItem("fiqh_gemini_key", key);
      elAiStatusMsg.textContent = "API Key tersimpan secara lokal di browser Anda.";
    } else {
      localStorage.removeItem("fiqh_gemini_key");
      elAiStatusMsg.textContent = "API Key dihapus. Mode database lokal aktif.";
    }
    elAiStatusMsg.classList.remove("hidden");
  });

  document.getElementById("btn-clear-key").addEventListener("click", () => {
    elGeminiKeyInput.value = "";
    localStorage.removeItem("fiqh_gemini_key");
    elAiStatusMsg.textContent = "API Key dihapus.";
    elAiStatusMsg.classList.remove("hidden");
  });

  document.getElementById("btn-test-key").addEventListener("click", async () => {
    const key = elGeminiKeyInput.value.trim();
    if (!key) {
      elAiStatusMsg.textContent = "Masukkan Gemini API Key terlebih dahulu untuk mengetes koneksi.";
      elAiStatusMsg.classList.remove("hidden");
      return;
    }

    elAiStatusMsg.textContent = "Menguji koneksi ke Gemini API...";
    elAiStatusMsg.classList.remove("hidden");

    try {
      await callGeminiWithFallback(key, {
        contents: [{ parts: [{ text: "Jawab singkat: OK" }] }]
      });
      localStorage.setItem("fiqh_gemini_key", key);
      elAiStatusMsg.textContent = "Koneksi berhasil! API Key aktif dan tersimpan lokal.";
    } catch (err) {
      elAiStatusMsg.textContent = `Koneksi gagal: ${err.message}`;
    }
  });

  // Initial render
  renderSidebar();
  renderAnswer();
})();
