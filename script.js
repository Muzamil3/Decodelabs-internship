(function(){
  "use strict";

  const API_BASE = "http://localhost:5000/api";

  let CATEGORIES = [];
  let PROVIDERS = [];

  const CATEGORY_ICONS = {
    electrician:"⚡", plumber:"🔧", tutor:"📘", tailor:"✂️",
    mechanic:"🚗", painter:"🎨", carpenter:"🪚", beautician:"💇"
  };

  const AVATAR_COLORS = ["#B85C38","#3F7D58","#1F2A44","#C9A227","#7A5C8E"];

  const state = { query:"", area:"", category:"" };

  function initials(name){
    return name.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase();
  }
  function avatarColor(id){
    return AVATAR_COLORS[id % AVATAR_COLORS.length];
  }
  function starIcon(){
    return '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1l2.6 5.9 6.4.6-4.8 4.3 1.4 6.3L10 15l-5.6 3.1L5.8 11.8 1 7.5l6.4-.6L10 1z"/></svg>';
  }
  function sealIcon(){
    return '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="9" stroke="currentColor" stroke-width="1.4"/><path d="M6 10.2l2.6 2.6 5-5.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  function catIcon(iconId){
    const icons = {
      electrician:'<svg viewBox="0 0 24 24" fill="none"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
      plumber:'<svg viewBox="0 0 24 24" fill="none"><path d="M4 8h6v3a3 3 0 003 3h1a3 3 0 003-3V8h3M8 8V5m8 3V5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><rect x="9" y="14" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.6"/></svg>',
      tutor:'<svg viewBox="0 0 24 24" fill="none"><path d="M3 6l9-3 9 3-9 3-9-3z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 10v5c0 1.5 2.5 3 5 3s5-1.5 5-3v-5" stroke="currentColor" stroke-width="1.6"/></svg>',
      tailor:'<svg viewBox="0 0 24 24" fill="none"><circle cx="7" cy="6" r="2.4" stroke="currentColor" stroke-width="1.5"/><circle cx="7" cy="18" r="2.4" stroke="currentColor" stroke-width="1.5"/><path d="M9 7.5L19 17M9 16.5L19 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
      mechanic:'<svg viewBox="0 0 24 24" fill="none"><path d="M14.7 6.3a3 3 0 10-4.24 4.24L4 17v3h3l6.46-6.46a3 3 0 004.24-4.24l-2.1 2.1-2-2 2.1-2.1z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
      painter:'<svg viewBox="0 0 24 24" fill="none"><path d="M19 3l-9 9M4 20l1-4 3-1 12-12 4 4-12 12-1 3-4-1-3 3z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
      carpenter:'<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="10" width="18" height="4" rx="1" stroke="currentColor" stroke-width="1.5"/><path d="M7 14v6M17 14v6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
      beautician:'<svg viewBox="0 0 24 24" fill="none"><path d="M12 3c3 3 5 6.5 5 10a5 5 0 01-10 0c0-3.5 2-7 5-10z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>'
    };
    return icons[iconId] || '';
  }

  const catScroller = document.getElementById("catScroller");
  function renderChips(){
  let html = `<button class="chip" data-cat="" aria-pressed="${state.category===""}">All services</button>`;
    CATEGORIES.forEach(c=>{
      html += `<button class="chip" data-cat="${c.id}" aria-pressed="${state.category===c.id}">
        ${catIcon(c.id)}${c.label}
      </button>`;
    });
    catScroller.innerHTML = html;
  }
  catScroller.addEventListener("click", (e)=>{
    const btn = e.target.closest(".chip");
    if(!btn) return;
    state.category = btn.dataset.cat;
    renderChips();
    renderCards();
  });

    const cardGrid = document.getElementById("cardGrid");
  const resultCount = document.getElementById("result-count");

  function filteredProviders(){
    const q = state.query.trim().toLowerCase();
    return PROVIDERS.filter(p=>{
      const matchesQuery = !q || p.name.toLowerCase().includes(q) || p.category.includes(q);
      const matchesArea = !state.area || p.area === state.area;
      const matchesCat = !state.category || p.category === state.category;
      return matchesQuery && matchesArea && matchesCat;
    });
  }

  function cardTemplate(p){
    const catLabel = CATEGORIES.find(c=>c.id===p.category)?.label || p.category;
    return `
      <article class="provider-card" data-id="${p.id}">
        <div class="card-top">
          <div class="avatar" style="background:${avatarColor(p.id)}" aria-hidden="true">${initials(p.name)}</div>
          <div class="card-title-group">
            <h3>${p.name}</h3>
            <div class="role">${catLabel} · ${p.area}</div>
            ${p.verified ? `<span class="seal-badge">${sealIcon()} Verified</span>` : ""}
          </div>
        </div>
        <div class="card-meta">
          <span class="rating">${starIcon()} ${p.rating.toFixed(1)} <span style="color:var(--ink-soft); font-weight:400;">(${p.reviews})</span></span>
        </div>
        <div class="card-actions">
          <button class="btn btn-primary btn-small view-profile" data-id="${p.id}">View profile</button>
          <a class="btn btn-outline btn-small" href="tel:+911234567890" aria-label="Call ${p.name}">Call</a>
        </div>
      </article>
    `;
  }

  function renderCards(){
    const results = filteredProviders();
    resultCount.textContent = `${results.length} result${results.length===1?"":"s"}`;
    if(results.length === 0){
      cardGrid.innerHTML = `
        <div class="empty-state">
          <h3>No karigars match yet</h3>
          <p>Try a different category, area, or search term.</p>
        </div>`;
      return;
    }
    cardGrid.innerHTML = results.map(cardTemplate).join("");
  }

    const searchInput = document.getElementById("searchInput");
  const locationSelect = document.getElementById("locationSelect");
  const searchForm = document.getElementById("searchForm");

  searchInput.addEventListener("input", (e)=>{
    state.query = e.target.value;
    renderCards();
  });
  locationSelect.addEventListener("change", (e)=>{
    state.area = e.target.value;
    renderCards();
  });
  searchForm.addEventListener("submit", ()=>{
    document.getElementById("directory").scrollIntoView({ behavior:"smooth" });
  });

    const overlay = document.getElementById("modalOverlay");
  const modalAvatar = document.getElementById("modalAvatar");
  const modalName = document.getElementById("modalName");
  const modalRole = document.getElementById("modalRole");
  const modalBio = document.getElementById("modalBio");
  const modalTags = document.getElementById("modalTags");
  const modalCall = document.getElementById("modalCall");
  const modalMessage = document.getElementById("modalMessage");
  let lastFocused = null;

  function openModal(provider){
    lastFocused = document.activeElement;
    overlay.dataset.currentProviderId = provider.id;
    const catLabel = CATEGORIES.find(c=>c.id===provider.category)?.label || provider.category;
    modalAvatar.textContent = initials(provider.name);
    modalAvatar.style.background = avatarColor(provider.id);
    modalName.textContent = provider.name;
    modalRole.textContent = `${catLabel} · ${provider.area} · ${provider.rating.toFixed(1)}★ (${provider.reviews} reviews)`;
    modalBio.textContent = provider.bio;
    modalTags.innerHTML = provider.tags.map(t=>`<span class="tag">${t}</span>`).join("");
    modalCall.href = "tel:+911234567890";
    modalMessage.href = "mailto:hello@karigar.app?subject=" + encodeURIComponent("Enquiry for " + provider.name);
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
    document.getElementById("modalClose").focus();
  }
  function closeModal(){
    overlay.classList.remove("open");
    document.body.style.overflow = "";
    if(lastFocused) lastFocused.focus();
  }

  cardGrid.addEventListener("click", (e)=>{
    const btn = e.target.closest(".view-profile");
    if(!btn) return;
    const provider = PROVIDERS.find(p=>p.id === Number(btn.dataset.id));
    if(provider) openModal(provider);
  });
  document.getElementById("modalClose").addEventListener("click", closeModal);
  overlay.addEventListener("click", (e)=>{ if(e.target === overlay) closeModal(); });
  document.addEventListener("keydown", (e)=>{
    if(e.key === "Escape" && overlay.classList.contains("open")) closeModal();
  });

    const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  menuToggle.addEventListener("click", ()=>{
    const isOpen = mobileNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mobileNav.querySelectorAll("a").forEach(a=>{
    a.addEventListener("click", ()=>{
      mobileNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded","false");
    });
  });

  function animateCount(el, target){
  let current = 0;
    const step = Math.ceil(target / 30);
    const timer = setInterval(()=>{
      current += step;
      if(current >= target){ current = target; clearInterval(timer); }
      el.textContent = current;
    }, 30);
  }

    const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message, isError){
    toastEl.textContent = message;
    toastEl.style.background = isError ? "#8A2E22" : "var(--ink)";
    toastEl.style.transform = "translateX(-50%) translateY(0)";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(()=>{
      toastEl.style.transform = "translateX(-50%) translateY(120%)";
    }, 3500);
  }

  async function loadInitialData(){
    cardGrid.innerHTML = `<div class="empty-state"><h3>Loading karigars…</h3><p>Fetching the latest listings from the server.</p></div>`;
    try{
      const [catRes, provRes] = await Promise.all([
        fetch(`${API_BASE}/providers/categories`),
        fetch(`${API_BASE}/providers`)
      ]);

      if(!catRes.ok || !provRes.ok) throw new Error("Server responded with an error.");

      const catJson = await catRes.json();
      const provJson = await provRes.json();

      CATEGORIES = catJson.data || [];
      PROVIDERS = provJson.data || [];

      populateCategorySelect();
      renderChips();
      renderCards();
      animateCount(document.getElementById("stat-providers"), PROVIDERS.length * 15);
    }catch(err){
      console.error(err);
      cardGrid.innerHTML = `
        <div class="empty-state">
          <h3>Couldn't reach the server</h3>
          <p>Make sure the backend is running at <code>${API_BASE}</code>, then refresh this page.</p>
        </div>`;
      showToast("Couldn't load providers — is the backend running?", true);
    }
  }

    const listOverlay = document.getElementById("listServiceOverlay");
  const listForm = document.getElementById("listServiceForm");
  const formErrors = document.getElementById("formErrors");
  const categorySelect = document.getElementById("f-category");
  let lastFocusedForList = null;

  function populateCategorySelect(){
    categorySelect.innerHTML = CATEGORIES
      .map(c => `<option value="${c.id}">${c.label}</option>`)
      .join("");
  }

  function openListServiceModal(){
    lastFocusedForList = document.activeElement;
    formErrors.style.display = "none";
    listForm.reset();
    listOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
    document.getElementById("f-name").focus();
  }
  function closeListServiceModal(){
    listOverlay.classList.remove("open");
    document.body.style.overflow = "";
    if(lastFocusedForList) lastFocusedForList.focus();
  }

  document.querySelectorAll(".open-list-service").forEach(btn=>{
    btn.addEventListener("click", openListServiceModal);
  });
  document.getElementById("listServiceClose").addEventListener("click", closeListServiceModal);
  listOverlay.addEventListener("click", (e)=>{ if(e.target === listOverlay) closeListServiceModal(); });
  document.addEventListener("keydown", (e)=>{
    if(e.key === "Escape" && listOverlay.classList.contains("open")) closeListServiceModal();
  });

  listForm.addEventListener("submit", async (e)=>{
    e.preventDefault();
    formErrors.style.display = "none";

    const payload = {
      name: document.getElementById("f-name").value,
      category: document.getElementById("f-category").value,
      area: document.getElementById("f-area").value,
      phone: document.getElementById("f-phone").value,
      bio: document.getElementById("f-bio").value
    };

    const submitBtn = document.getElementById("listServiceSubmit");
    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting…";

    try{
      const res = await fetch(`${API_BASE}/providers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const json = await res.json();

      if(!res.ok){
        formErrors.innerHTML = (json.errors || [json.error || "Something went wrong."])
          .map(m=>`• ${m}`).join("<br>");
        formErrors.style.display = "block";
        return;
      }

      PROVIDERS.unshift(json.data);
      renderCards();
      animateCount(document.getElementById("stat-providers"), PROVIDERS.length * 15);
      closeListServiceModal();
      showToast(json.message || "Listing submitted!");
    }catch(err){
      console.error(err);
      formErrors.textContent = "Couldn't reach the server. Is the backend running?";
      formErrors.style.display = "block";
    }finally{
      submitBtn.disabled = false;
      submitBtn.textContent = "Submit listing";
    }
  });

    modalMessage.addEventListener("click", async (e)=>{
    e.preventDefault();
    const providerId = Number(overlay.dataset.currentProviderId);
    const message = window.prompt("What would you like to ask? (this sends a message via the API)");
    if(!message) return;

    try{
      const res = await fetch(`${API_BASE}/enquiries`, {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ providerId, name:"Website visitor", phone:"+919876543210", message })
      });
      const json = await res.json();
      if(!res.ok){
        showToast((json.errors && json.errors[0]) || json.error || "Couldn't send your message.", true);
        return;
      }
      showToast(json.message || "Message sent!");
    }catch(err){
      console.error(err);
      showToast("Couldn't reach the server — is the backend running?", true);
    }
  });

    loadInitialData();

})();
