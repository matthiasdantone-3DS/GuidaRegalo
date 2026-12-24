// Guida Regalo - logica app
(function () {
  "use strict";

  // ---------- Stato ----------
  const state = {
    activeProfile: null,
    query: "",
    priceFilter: "all",
    favorites: new Set(),
    user: null, // { username }
  };

  // ---------- Storage helpers ----------
  function loadFavorites() {
    try {
      const raw = localStorage.getItem("gr_favorites");
      const arr = raw ? JSON.parse(raw) : [];
      state.favorites = new Set(arr);
    } catch (e) {
      state.favorites = new Set();
    }
  }
  function saveFavorites() {
    localStorage.setItem("gr_favorites", JSON.stringify([...state.favorites]));
  }

  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem("gr_users") || "[]");
    } catch (e) { return []; }
  }
  function saveUsers(users) {
    localStorage.setItem("gr_users", JSON.stringify(users));
  }

  function getSession() {
    try { return JSON.parse(sessionStorage.getItem("gr_session") || "null"); } catch (e) { return null; }
  }
  function setSession(u) { sessionStorage.setItem("gr_session", JSON.stringify(u)); }
  function clearSession() { sessionStorage.removeItem("gr_session"); }

  // ---------- bcrypt helpers ----------
  function bcrypt() {
    // bcryptjs UMD espone dcodeIO.bcrypt
    if (window.dcodeIO && window.dcodeIO.bcrypt) return window.dcodeIO.bcrypt;
    if (window.bcrypt) return window.bcrypt;
    return null;
  }

  // ---------- UI refs ----------
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const profilesEl = $("#profiles");
  const gridEl = $("#product-grid");
  const favListEl = $("#favorites-list");
  const countEl = $("#count");
  const searchEl = $("#search");
  const priceEl = $("#price-filter");
  const userBadge = $("#user-badge");
  const btnAccount = $("#btn-account");
  const btnLogout = $("#btn-logout");
  const modal = $("#modal");
  const toastEl = $("#toast");

  // ---------- Render profili ----------
  function renderProfiles() {
    profilesEl.innerHTML = "";
    window.PROFILES.forEach((p) => {
      const card = document.createElement("div");
      card.className = "profile-card" + (state.activeProfile === p.id ? " active" : "");
      card.innerHTML = `<span class="emoji">${p.emoji}</span><div class="label">${p.label}</div><div class="desc">${p.desc}</div>`;
      card.addEventListener("click", () => {
        state.activeProfile = (state.activeProfile === p.id) ? null : p.id;
        renderProfiles();
        renderProducts();
      });
      profilesEl.appendChild(card);
    });
  }

  // ---------- Filtro prezzo ----------
  function priceToNumberRange(priceStr) {
    // estrae numeri
    const nums = priceStr.match(/\d+/g);
    if (!nums) return [0, Infinity];
    const vals = nums.map(Number);
    if (vals.length === 1) return [vals[0], vals[0]];
    return [Math.min(...vals), Math.max(...vals)];
  }

  function matchesPrice(p) {
    if (state.priceFilter === "all") return true;
    const [lo, hi] = priceToNumberRange(p.price);
    const mid = (lo + hi) / 2;
    switch (state.priceFilter) {
      case "low": return hi <= 20;
      case "mid": return mid > 20 && mid <= 50;
      case "high": return mid > 50 && mid <= 100;
      case "top": return lo > 100;
      default: return true;
    }
  }

  // ---------- Render prodotti ----------
  function renderProducts() {
    gridEl.innerHTML = "";
    let list = window.PRODUCTS.slice();
    if (state.activeProfile) list = list.filter((p) => p.profile === state.activeProfile);
    if (state.query) {
      const q = state.query.toLowerCase();
      list = list.filter((p) => (p.name + " " + p.reason).toLowerCase().includes(q));
    }
    list = list.filter(matchesPrice);

    countEl.textContent = `${list.length} prodotti`;

    if (list.length === 0) {
      gridEl.innerHTML = `<div class="empty" style="grid-column:1/-1">Nessun prodotto trovato. Cambia filtri o profilo.</div>`;
      return;
    }

    list.forEach((p) => {
      const card = document.createElement("div");
      card.className = "product-card";
      const isFav = state.favorites.has(p.id);
      card.innerHTML = `
        <div class="top">
          <span class="emoji">${p.emoji}</span>
          <div class="name">${escapeHtml(p.name)}</div>
        </div>
        <div><span class="price">${escapeHtml(p.price)}</span></div>
        <div class="reason">${escapeHtml(p.reason)}</div>
        <div class="actions">
          <button class="fav-btn ${isFav ? "active" : ""}" data-id="${p.id}">${isFav ? "♥ Preferito" : "♡ Aggiungi"}</button>
        </div>
      `;
      const btn = card.querySelector(".fav-btn");
      btn.addEventListener("click", () => toggleFav(p.id));
      gridEl.appendChild(card);
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  }

  function toggleFav(id) {
    if (state.favorites.has(id)) state.favorites.delete(id);
    else state.favorites.add(id);
    saveFavorites();
    renderProducts();
    renderFavorites();
    toast(state.favorites.has(id) ? "Aggiunto ai preferiti" : "Rimosso dai preferiti");
  }

  // ---------- Render preferiti ----------
  function renderFavorites() {
    favListEl.innerHTML = "";
    if (state.favorites.size === 0) {
      favListEl.innerHTML = `<div class="empty">Nessun preferito ancora. Clicca ♡ su un prodotto.</div>`;
      return;
    }
    state.favorites.forEach((id) => {
      const p = window.PRODUCTS.find((x) => x.id === id);
      if (!p) return;
      const item = document.createElement("div");
      item.className = "fav-item";
      item.innerHTML = `
        <div>
          <div class="name">${p.emoji} ${escapeHtml(p.name)}</div>
          <div class="meta">${escapeHtml(p.price)} · ${escapeHtml(profileLabel(p.profile))}</div>
        </div>
        <button class="btn small danger" data-id="${p.id}">Rimuovi</button>
      `;
      item.querySelector("button").addEventListener("click", () => toggleFav(p.id));
      favListEl.appendChild(item);
    });
  }

  function profileLabel(id) {
    const p = window.PROFILES.find((x) => x.id === id);
    return p ? p.label : id;
  }

  // ---------- Account / auth ----------
  function updateUserUI() {
    if (state.user) {
      userBadge.textContent = `Ciao, ${state.user.username}`;
      userBadge.style.display = "inline-block";
      btnAccount.style.display = "none";
      btnLogout.style.display = "inline-flex";
    } else {
      userBadge.style.display = "none";
      btnAccount.style.display = "inline-flex";
      btnLogout.style.display = "none";
    }
  }

  let authMode = "login"; // login | register

  function openModal(mode) {
    authMode = mode || "login";
    modal.classList.add("open");
    $("#tab-login").classList.toggle("active", authMode === "login");
    $("#tab-register").classList.toggle("active", authMode === "register");
    $("#auth-title").textContent = authMode === "login" ? "Accedi" : "Registrati";
    $("#auth-submit").textContent = authMode === "login" ? "Accedi" : "Crea account";
    $("#auth-msg").textContent = "";
    $("#auth-msg").className = "msg";
    $("#username").value = "";
    $("#password").value = "";
  }
  function closeModal() { modal.classList.remove("open"); }

  async function handleAuthSubmit(e) {
    e.preventDefault();
    const username = $("#username").value.trim();
    const password = $("#password").value;
    const msg = $("#auth-msg");
    msg.textContent = "";
    msg.className = "msg";

    if (!username || !password) {
      msg.textContent = "Compila tutti i campi.";
      msg.classList.add("error");
      return;
    }
    if (username.length < 3) {
      msg.textContent = "Username almeno 3 caratteri.";
      msg.classList.add("error");
      return;
    }
    if (password.length < 6) {
      msg.textContent = "Password almeno 6 caratteri.";
      msg.classList.add("error");
      return;
    }

    const b = bcrypt();
    if (!b) {
      msg.textContent = "Libreria di sicurezza non disponibile. Ricarica la pagina.";
      msg.classList.add("error");
      return;
    }

    const users = getUsers();

    if (authMode === "register") {
      if (users.find((u) => u.username.toLowerCase() === username.toLowerCase())) {
        msg.textContent = "Username già in uso.";
        msg.classList.add("error");
        return;
      }
      // hash password con salt (bcrypt genera salt internamente)
      const hash = b.hashSync(password, 10);
      users.push({ username, hash });
      saveUsers(users);
      state.user = { username };
      setSession(state.user);
      updateUserUI();
      msg.textContent = "Account creato. Benvenuto!";
      msg.classList.add("success");
      setTimeout(closeModal, 900);
    } else {
      const u = users.find((x) => x.username.toLowerCase() === username.toLowerCase());
      if (!u) {
        msg.textContent = "Utente non trovato.";
        msg.classList.add("error");
        return;
      }
      const ok = b.compareSync(password, u.hash);
      if (!ok) {
        msg.textContent = "Password errata.";
        msg.classList.add("error");
        return;
      }
      state.user = { username: u.username };
      setSession(state.user);
      updateUserUI();
      msg.textContent = "Accesso effettuato.";
      msg.classList.add("success");
      setTimeout(closeModal, 700);
    }
  }

  // ---------- Toast ----------
  let toastTimer = null;
  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
  }

  // ---------- Eventi ----------
  function bindEvents() {
    searchEl.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderProducts();
    });
    priceEl.addEventListener("change", (e) => {
      state.priceFilter = e.target.value;
      renderProducts();
    });
    btnAccount.addEventListener("click", () => openModal("login"));
    btnLogout.addEventListener("click", () => {
      state.user = null;
      clearSession();
      updateUserUI();
      toast("Disconnesso");
    });
    $("#modal-close").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    $("#tab-login").addEventListener("click", () => openModal("login"));
    $("#tab-register").addEventListener("click", () => openModal("register"));
    $("#auth-form").addEventListener("submit", handleAuthSubmit);
  }

  // ---------- Init ----------
  function init() {
    loadFavorites();
    const s = getSession();
    if (s && s.username) {
      // verifica esistenza utente
      const users = getUsers();
      if (users.find((u) => u.username === s.username)) {
        state.user = s;
      } else {
        clearSession();
      }
    }
    renderProfiles();
    renderProducts();
    renderFavorites();
    updateUserUI();
    bindEvents();
  }

  // attendi bcryptjs
  function waitForBcrypt(cb, tries) {
    tries = tries || 0;
    if (bcrypt()) { cb(); return; }
    if (tries > 50) { cb(); return; } // procedi comunque
    setTimeout(() => waitForBcrypt(cb, tries + 1), 100);
  }

  document.addEventListener("DOMContentLoaded", () => {
    waitForBcrypt(init);
  });
})();
