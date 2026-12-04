/* ==========================================================================
   EARNX CONFIGURATION
   Replace the placeholder links and contact details below with your own URLs.
   ========================================================================== */
const CONFIG = {
  appDownload: "https://www.earntp.com/m/x2ct8v",

  taskLinks: {
    task1: "https://invite.p77ddd.com/?code=WPAN1MS",
    task2: "https://ar777f.com?inviteCode=VP799LN&from=app",
    task3: "https://jw777d.com/?code=5O0Q0IZ",
    task4: "https://www.earntp.com/gold/w19znw",
    task5: "https://www.earntp.com/gold/w19znw",
    task6: "https://invite.p77ddd.com/?code=WPAN1MS",
    task7: "https://ar777f.com?inviteCode=VP799LN&from=app",
    task8: "https://jw777d.com/?code=5O0Q0IZ",
    task9: "https://www.earntp.com/m/x2ct8v",
    task10: "https://www.earntp.com/gold/w19znw"
  },

  buySellLinks: {
    buysell1: "https://wecoinshubh.com/#/pages/login/register?promo=F73OK4OV",
    buysell2: "https://share.arzubee.com/?data=dWlkPTg0NzE1NyZjaGFubmVsPTEwMTEmYnVzaW5lc3NfaWQ9OTAwMTQ4",
    buysell3: "https://qqvip.ink/#/?invite=#/?invite=5CVozD",
    buysell4: "https://app-web.youngpay-web.com/regist?code=1smartwammo9",
    buysell5: "https://app-web.rswallet-app.com/regist?code=0ealuckpcm6y"
  },

  contact: {
    email: "earnxyonohelp@gmail.com",
    telegram: "https://t.me/+-wfpc4NjzIA3YWE1",
    whatsapp: "+91 9706943804"
  }
};

/* ==========================================================================
   TASK DIRECTORY DATA (10 Numbered Tasks)
   ========================================================================== */
const TASKS_DATA = [
  { key: "task5", rank: 1, image: "assets/task-5.png", name: "Yono Teen Patti — Daily Bonus", reward: "Bonus ₹100", tag: "Min. Withdraw ₹100", popular: false, badges: [] },
  { key: "task6", rank: 2, image: "assets/task-6.png", name: "Yono Games — Daily Check-In", reward: "Up to ₹120", tag: "Daily Promo", popular: false, badges: [] },
  { key: "task9", rank: 3, image: "assets/task-9.png", name: "Yono Spin — Lucky Draw", reward: "Bonus ₹300", tag: "Promo Event", popular: false, badges: ["NEW"] },
  { key: "task1", rank: 4, image: "assets/task-1.png", name: "P77 Game — Sign-Up Bonus", reward: "Up to ₹500", tag: "Min. Withdraw ₹100", popular: true, badges: ["TOP"] },
  { key: "task2", rank: 5, image: "assets/task-2.png", name: "AR77 Game — Welcome Cash", reward: "Bonus ₹150", tag: "Instant UPI", popular: true, badges: ["TOP"] },
  { key: "task3", rank: 6, image: "assets/task-3.png", name: "JW77 Game — Free Spin & Win", reward: "Up to ₹250", tag: "Fast Start", popular: false, badges: ["NEW"] },
  { key: "task4", rank: 7, image: "assets/task-4.png", name: "Teen Patti Gold — New User Offer", reward: "Up to ₹500", tag: "New User", popular: true, badges: ["TOP", "NEW"] },
  { key: "task7", rank: 8, image: "assets/task-7.png", name: "Yono VIP — Refer & Earn", reward: "Promo ₹200", tag: "Partner App", popular: false, badges: [] },
  { key: "task8", rank: 9, image: "assets/task-8.png", name: "Yono Winner — Mega Bonus", reward: "Up to ₹400", tag: "Featured", popular: true, badges: ["TOP"] },
  { key: "task10", rank: 10, image: "assets/task-10.png", name: "Yono Club — Milestone Reward", reward: "Up to ₹500", tag: "Instant UPI", popular: false, badges: ["TOP"] }
];

/* ==========================================================================
   BUY & SELL DIRECTORY DATA (1 to 5 Serial Apps)
   ========================================================================== */
const BUY_SELL_DATA = [
  { key: "buysell1", rank: 1, image: "assets/buysell-1.jpg", name: "WeCoin — Buy, Sell & Earn", reward: "₹350", tag: "3.5%–4% Commission Every Buy" },
  { key: "buysell2", rank: 2, image: "assets/buysell-2.jpg", name: "Arzubee — Buy, Sell & Earn", reward: "₹240", tag: "4% Commission Every Buy" },
  { key: "buysell3", rank: 3, image: "assets/buysell-3.jpg", name: "QQVIP — Buy, Sell & Earn", reward: "₹180", tag: "4% Commission Every Buy" },
  { key: "buysell4", rank: 4, image: "assets/buysell-4.jpg", name: "YoungPay — Buy, Sell & Earn", reward: "₹150", tag: "4% Commission Every Buy" },
  { key: "buysell5", rank: 5, image: "assets/buysell-5.jpg", name: "RSWallet — Buy, Sell & Earn", reward: "₹300", tag: "3.2%–4% Commission Every Buy" }
];

const TG_POPUP_SESSION_KEY = "allyonobonus_tg_popup_dismissed_v1";

/* ==========================================================================
   UTILITIES
   ========================================================================== */
function isPlaceholderUrl(url) {
  return !url || typeof url !== "string" || url.trim() === "" || url.trim().startsWith("YOUR_");
}

function getTaskUrl(key) {
  if (!key) return "#";
  const allEntries = [
    ...Object.entries(CONFIG.taskLinks),
    ...Object.entries(CONFIG.buySellLinks || {})
  ];
  const match = allEntries.find(([entryKey]) => entryKey === key);
  return match ? match[1] : "#";
}

function getTelegramHref() {
  const tg = CONFIG.contact.telegram;
  if (isPlaceholderUrl(tg)) return "#";
  return tg.startsWith("http") ? tg : `https://t.me/${tg.replace(/^@/, "")}`;
}

function ensureToastContainer() {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "fixed top-20 right-4 left-4 sm:left-auto sm:w-96 z-[99999] flex flex-col gap-2 pointer-events-none";
    document.body.appendChild(container);
  }
  return container;
}

function showToast(message, type = "info") {
  const container = ensureToastContainer();
  const toast = document.createElement("div");

  const styleMap = {
    success: "border-green-600 bg-green-50 text-green-900",
    warning: "border-amber-500 bg-amber-50 text-amber-900",
    info: "border-slate-300 bg-white text-slate-800"
  };
  const cls = styleMap[type] || styleMap.info;
  const dotCls = type === "warning" ? "bg-amber-500" : "bg-green-600";

  toast.className = `pointer-events-auto flex items-center gap-3 rounded-xl border ${cls} px-4 py-3 text-xs sm:text-sm font-semibold shadow-lg transition-all duration-300 translate-x-6 opacity-0`;

  const dot = document.createElement("span");
  dot.className = `h-2.5 w-2.5 shrink-0 rounded-full ${dotCls}`;

  const text = document.createElement("span");
  text.className = "flex-1";
  text.textContent = message;

  toast.append(dot, text);
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.remove("translate-x-6", "opacity-0");
  });

  setTimeout(() => {
    toast.classList.add("translate-x-6", "opacity-0");
    setTimeout(() => toast.remove(), 300);
  }, 3400);
}

function handleConfiguredNavigation(event, url, label) {
  if (isPlaceholderUrl(url)) {
    event.preventDefault();
    showToast(`Link not configured yet (${label}). Update CONFIG in script.js.`, "warning");
  }
}

function configureDirectTaskAnchor(anchor, task) {
  const url = getTaskUrl(task.key);
  const configured = !isPlaceholderUrl(url);
  anchor.href = configured ? url : "#";
  if (configured) {
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer nofollow";
  }
  anchor.addEventListener("click", (e) => {
    handleConfiguredNavigation(e, url, task.name);
  });
}

/* ==========================================================================
   BIND CONFIG LINKS & CONTACT DETAILS
   ========================================================================== */
function bindConfiguredLinks() {
  document.querySelectorAll("[data-app-download]").forEach((anchor) => {
    const configured = !isPlaceholderUrl(CONFIG.appDownload);
    anchor.setAttribute("href", configured ? CONFIG.appDownload : "#");
    if (configured) {
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer nofollow");
    }
    anchor.addEventListener("click", (e) => {
      handleConfiguredNavigation(e, CONFIG.appDownload, "appDownload");
    });
  });

  document.querySelectorAll("[data-task-link]").forEach((anchor) => {
    const key = anchor.getAttribute("data-task-link");
    const url = getTaskUrl(key);
    anchor.setAttribute("href", url);
    anchor.addEventListener("click", (e) => {
      handleConfiguredNavigation(e, url, `taskLinks.${key || "unknown"}`);
    });
  });

  const tgHref = getTelegramHref();
  document.querySelectorAll("[data-telegram-link]").forEach((anchor) => {
    anchor.setAttribute("href", tgHref);
    anchor.addEventListener("click", (e) => {
      handleConfiguredNavigation(e, CONFIG.contact.telegram, "contact.telegram");
    });
  });
}

function bindContactDetails() {
  const emailLink = document.getElementById("contact-email-link");
  const emailText = document.getElementById("contact-email-text");
  const tgLink = document.getElementById("contact-telegram-link");
  const tgText = document.getElementById("contact-telegram-text");
  const waLink = document.getElementById("contact-whatsapp-link");
  const waText = document.getElementById("contact-whatsapp-text");

  if (!emailLink && !tgLink && !waLink) return;

  const { email, telegram, whatsapp } = CONFIG.contact;

  if (emailText) {
    emailText.textContent = isPlaceholderUrl(email) ? "support@earnx.example (Edit in script.js)" : email;
  }
  if (emailLink) {
    emailLink.setAttribute("href", isPlaceholderUrl(email) ? "#" : `mailto:${email}`);
    emailLink.addEventListener("click", (e) => handleConfiguredNavigation(e, email, "contact.email"));
  }

  if (tgText) {
    tgText.textContent = isPlaceholderUrl(telegram) ? "@EarnXOfficial (Edit in script.js)" : telegram;
  }
  if (tgLink) {
    tgLink.setAttribute("href", getTelegramHref());
    tgLink.addEventListener("click", (e) => handleConfiguredNavigation(e, telegram, "contact.telegram"));
  }

  if (waText) {
    waText.textContent = isPlaceholderUrl(whatsapp) ? "+91 XXXXX XXXXX (Edit in script.js)" : whatsapp;
  }
  if (waLink) {
    let waHref = "#";
    if (!isPlaceholderUrl(whatsapp)) {
      const digits = whatsapp.replace(/\D/g, "");
      if (whatsapp.startsWith("http")) {
        waHref = whatsapp;
      } else if (digits) {
        waHref = `https://wa.me/${digits}`;
      }
    }
    waLink.setAttribute("href", waHref);
    waLink.addEventListener("click", (e) => handleConfiguredNavigation(e, whatsapp, "contact.whatsapp"));
  }
}

/* ==========================================================================
   JOIN TELEGRAM FOR FREE LOOTS POPUP (ON OPEN)
   ========================================================================== */
function hasDismissedTelegramPopup() {
  try {
    return sessionStorage.getItem(TG_POPUP_SESSION_KEY) === "1";
  } catch (err) {
    console.warn("Session storage unavailable:", err);
    return false;
  }
}

function markTelegramPopupDismissed() {
  try {
    sessionStorage.setItem(TG_POPUP_SESSION_KEY, "1");
  } catch (err) {
    console.warn("Unable to save popup state:", err);
  }
}

function initTelegramPopup() {
  if (hasDismissedTelegramPopup()) return;

  const backdrop = document.createElement("div");
  backdrop.id = "tg-welcome-popup";
  backdrop.className = "tg-modal-backdrop open";
  backdrop.setAttribute("role", "dialog");
  backdrop.setAttribute("aria-modal", "true");
  backdrop.setAttribute("aria-labelledby", "tg-popup-title");

  const card = document.createElement("div");
  card.className = "tg-modal-card";

  // Top gradient hero
  const hero = document.createElement("div");
  hero.className = "tg-modal-hero";

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "tg-modal-close";
  closeBtn.setAttribute("aria-label", "Close Telegram popup");
  const closeIcon = document.createElement("i");
  closeIcon.className = "fa-solid fa-xmark";
  closeBtn.appendChild(closeIcon);

  const iconRing = document.createElement("div");
  iconRing.className = "tg-modal-icon-ring";
  const tgIcon = document.createElement("i");
  tgIcon.className = "fa-brands fa-telegram";
  iconRing.appendChild(tgIcon);

  const pill = document.createElement("span");
  pill.className = "tg-modal-pill";
  pill.textContent = "Official Yono Channel";

  const title = document.createElement("h2");
  title.id = "tg-popup-title";
  title.className = "tg-modal-title";
  title.textContent = "Join Telegram for Bonus Loots!";

  const sub = document.createElement("p");
  sub.className = "tg-modal-sub";
  sub.textContent = "Daily promo codes, ₹51–₹500+ offers & new Yono apps.";

  hero.append(closeBtn, iconRing, pill, title, sub);

  // Body perks & CTA
  const body = document.createElement("div");
  body.className = "tg-modal-body";

  const perksList = document.createElement("ul");
  perksList.className = "tg-modal-perks";

  const perks = [
    { icon: "fa-solid fa-bolt", text: "Instant Free Promo Codes & Bonus Alerts" },
    { icon: "fa-solid fa-gift", text: "New Yono Rummy, Teen Patti & Slots Launches" },
    { icon: "fa-solid fa-circle-check", text: "100% Free to Join — Official Channel" }
  ];

  perks.forEach((p) => {
    const li = document.createElement("li");
    const i = document.createElement("i");
    i.className = p.icon;
    const span = document.createElement("span");
    span.textContent = p.text;
    li.append(i, span);
    perksList.appendChild(li);
  });

  const joinBtn = document.createElement("a");
  joinBtn.href = getTelegramHref();
  joinBtn.target = "_blank";
  joinBtn.rel = "noopener noreferrer nofollow";
  joinBtn.className = "tg-modal-cta";
  joinBtn.setAttribute("data-telegram-link", "");

  const ctaIcon = document.createElement("i");
  ctaIcon.className = "fa-brands fa-telegram";
  const ctaText = document.createElement("span");
  ctaText.textContent = "Join Telegram Now";
  joinBtn.append(ctaIcon, ctaText);

  const laterBtn = document.createElement("button");
  laterBtn.type = "button";
  laterBtn.className = "tg-modal-later";
  laterBtn.textContent = "Maybe Later";

  body.append(perksList, joinBtn, laterBtn);
  card.append(hero, body);
  backdrop.appendChild(card);
  document.body.appendChild(backdrop);

  function closePopup() {
    backdrop.classList.remove("open");
    markTelegramPopupDismissed();
    setTimeout(() => backdrop.remove(), 220);
  }

  closeBtn.addEventListener("click", closePopup);
  laterBtn.addEventListener("click", closePopup);
  joinBtn.addEventListener("click", (e) => {
    handleConfiguredNavigation(e, CONFIG.contact.telegram, "contact.telegram");
    if (!isPlaceholderUrl(CONFIG.contact.telegram)) {
      closePopup();
    }
  });
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closePopup();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.contains(backdrop)) {
      closePopup();
    }
  });
}

/* ==========================================================================
   SLIDE-OUT TOP 10 DRAWER & HEADER SEARCH BAR
   ========================================================================== */
function renderDrawerList() {
  const listEl = document.getElementById("navMenuContent");
  if (!listEl) return;

  const items = TASKS_DATA.map((task) => {
    const a = document.createElement("a");
    configureDirectTaskAnchor(a, task);
    a.className = "nav-game-item";

    const rank = document.createElement("span");
    rank.style.cssText = `font-weight:800;font-size:15px;color:${task.rank <= 3 ? "#16a34a" : "#94a3b8"};width:30px;text-align:center;margin-right:8px;`;
    rank.textContent = `#${task.rank}`;

    const img = document.createElement("img");
    img.src = task.image;
    img.alt = task.name;
    img.width = 44;
    img.height = 44;
    img.loading = "lazy";
    img.style.cssText = "width:44px;height:44px;border-radius:10px;object-fit:cover;margin-right:12px;box-shadow:0 2px 6px rgba(0,0,0,0.08);";

    const info = document.createElement("div");
    info.style.cssText = "display:flex;flex-direction:column;min-width:0;";

    const nameSpan = document.createElement("span");
    nameSpan.style.cssText = "font-weight:700;color:#0f172a;font-size:14.5px;margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
    nameSpan.textContent = task.name;
    info.appendChild(nameSpan);

    if (task.badges.length > 0) {
      const badgeRow = document.createElement("div");
      badgeRow.style.cssText = "display:flex;gap:5px;";
      task.badges.forEach((b) => {
        const badge = document.createElement("span");
        const bg = b === "NEW" ? "#3b82f6" : "#16a34a";
        badge.style.cssText = `background:${bg};color:#fff;font-size:10.5px;font-weight:700;padding:1px 6px;border-radius:4px;text-transform:uppercase;`;
        badge.textContent = b;
        badgeRow.appendChild(badge);
      });
      info.appendChild(badgeRow);
    }

    a.append(rank, img, info);
    return a;
  });

  listEl.replaceChildren(...items);
}

function initHeaderNavigation() {
  renderDrawerList();

  const menuBtn = document.getElementById("menuBtn");
  const closeBtn = document.getElementById("closeBtn");
  const navMenu = document.getElementById("navMenu");
  const overlay = document.getElementById("overlay");

  function setDrawer(open) {
    if (!navMenu || !overlay) return;
    navMenu.classList.toggle("active", open);
    overlay.classList.toggle("active", open);
  }

  if (menuBtn) menuBtn.addEventListener("click", () => setDrawer(true));
  if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
  if (overlay) overlay.addEventListener("click", () => setDrawer(false));

  const searchToggle = document.getElementById("searchToggleBtn");
  const searchBar = document.getElementById("searchBar");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const searchForm = document.getElementById("searchForm");

  if (searchToggle && searchBar) {
    searchToggle.addEventListener("click", () => {
      searchBar.classList.toggle("active");
      if (searchBar.classList.contains("active") && searchInput instanceof HTMLInputElement) {
        searchInput.focus();
      }
    });
  }

  if (searchInput instanceof HTMLInputElement && searchResults) {
    const renderSearchMatches = (query) => {
      const q = query.trim().toLowerCase();
      if (!q) {
        searchResults.classList.remove("open");
        searchResults.replaceChildren();
        return;
      }

      const matches = [...TASKS_DATA, ...BUY_SELL_DATA].filter((t) => t.name.toLowerCase().includes(q) || t.reward.toLowerCase().includes(q));
      if (matches.length === 0) {
        const empty = document.createElement("div");
        empty.className = "p-4 text-sm text-slate-500 text-center";
        empty.textContent = "No matching tasks found.";
        searchResults.replaceChildren(empty);
      } else {
        const nodes = matches.map((t) => {
          const item = document.createElement("a");
          configureDirectTaskAnchor(item, t);
          item.className = "search-result-item";

          const img = document.createElement("img");
          img.src = t.image;
          img.alt = t.name;

          const label = document.createElement("span");
          label.className = "text-sm font-bold text-slate-800 flex-1";
          label.textContent = t.name;

          const pill = document.createElement("span");
          pill.className = "text-xs font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded";
          pill.textContent = t.reward;

          item.append(img, label, pill);
          return item;
        });
        searchResults.replaceChildren(...nodes);
      }
      searchResults.classList.add("open");
    };

    searchInput.addEventListener("input", () => renderSearchMatches(searchInput.value));
    if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        renderSearchMatches(searchInput.value);
      });
    }
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDrawer(false);
      if (searchResults) searchResults.classList.remove("open");
    }
  });
}

/* ==========================================================================
   HOME DIRECTORY CARDS & TABS
   ========================================================================== */
function createDirectoryCard(task, index = 0, options = {}) {
  const { rewardLabel = "Reward", buttonText = " Download" } = options;
  const article = document.createElement("article");
  article.className = "home-app-card";
  article.style.cursor = "pointer";
  article.style.setProperty("--card-index", String(index));

  const rankSpan = document.createElement("span");
  rankSpan.className = `home-app-rank${task.rank <= 3 ? " is-top-rank" : ""}`;
  rankSpan.textContent = `#${task.rank}`;

  const iconLink = document.createElement("a");
  configureDirectTaskAnchor(iconLink, task);
  iconLink.setAttribute("aria-label", `Open ${task.name}`);
  iconLink.style.cssText = "flex: 0 0 65px; display: block;";

  const icon = document.createElement("img");
  icon.className = "home-app-icon";
  icon.src = task.image;
  icon.alt = task.name;
  icon.width = 65;
  icon.height = 65;
  icon.loading = "lazy";
  iconLink.appendChild(icon);

  const details = document.createElement("div");
  details.className = "home-app-details";

  const titleLink = document.createElement("a");
  configureDirectTaskAnchor(titleLink, task);
  titleLink.className = "home-app-title";
  titleLink.textContent = task.name;

  const facts = document.createElement("div");
  facts.className = "home-app-facts";

  const bonusPill = document.createElement("span");
  bonusPill.className = "home-app-bonus";
  bonusPill.textContent = `${rewardLabel}: ${task.reward}`;

  const tagPill = document.createElement("span");
  tagPill.className = "home-app-minimum";
  tagPill.textContent = task.tag;

  facts.append(bonusPill, tagPill);
  details.append(titleLink, facts);

  const actionBtn = document.createElement("a");
  configureDirectTaskAnchor(actionBtn, task);
  actionBtn.className = "home-app-download";

  const dlIcon = document.createElement("i");
  dlIcon.className = "fa-solid fa-download";
  dlIcon.setAttribute("aria-hidden", "true");

  const btnText = document.createTextNode(buttonText);
  actionBtn.append(dlIcon, btnText);

  article.addEventListener("click", (e) => {
    if (e.target instanceof Element && e.target.closest("a")) return;
    actionBtn.click();
  });

  article.append(rankSpan, iconLink, details, actionBtn);
  return article;
}

function initDirectoryTabs() {
  const allContainer = document.getElementById("tab-all");
  const popularContainer = document.getElementById("tab-popular");
  const btnAll = document.getElementById("btn-all");
  const btnPopular = document.getElementById("btn-popular");

  if (!allContainer || !popularContainer) return;

  allContainer.replaceChildren(...TASKS_DATA.map((t, i) => createDirectoryCard(t, i)));
  popularContainer.replaceChildren(...TASKS_DATA.filter((t) => t.popular).map((t, i) => createDirectoryCard(t, i)));

  function activateTab(tabName) {
    const showAll = tabName === "all";
    allContainer.style.display = showAll ? "block" : "none";
    popularContainer.style.display = showAll ? "none" : "block";
    if (btnAll) btnAll.classList.toggle("is-active-tab", showAll);
    if (btnPopular) btnPopular.classList.toggle("is-active-tab", !showAll);
  }

  if (btnAll) btnAll.addEventListener("click", () => activateTab("all"));
  if (btnPopular) btnPopular.addEventListener("click", () => activateTab("popular"));
}

function initBuySellList() {
  const container = document.getElementById("buy-sell-list");
  if (!container) return;
  container.replaceChildren(
    ...BUY_SELL_DATA.map((item, i) => createDirectoryCard(item, i, { rewardLabel: "Newbie Bonus", buttonText: " Download" }))
  );
}

/* ==========================================================================
   FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const questions = document.querySelectorAll(".faq-question");
  questions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (!item) return;
      const isActive = item.classList.contains("active");
      item.classList.toggle("active", !isActive);
      btn.setAttribute("aria-expanded", String(!isActive));
    });
  });
}

/* ==========================================================================
   FLOATING LEFT SHARE BAR (DESKTOP ONLY SO MOBILE STAYS CLEAN)
   ========================================================================== */
function initFloatingShare() {
  if (document.querySelector(".custom-floating-share")) return;

  const pageUrl = encodeURIComponent(window.location.href);
  const pageTitle = encodeURIComponent(document.title);

  const bar = document.createElement("div");
  bar.className = "custom-floating-share";
  bar.setAttribute("aria-label", "Quick Share");

  const links = [
    { href: `https://api.whatsapp.com/send?text=${pageTitle}%20${pageUrl}`, icon: "fa-brands fa-whatsapp", label: "Share on WhatsApp" },
    { href: `https://t.me/share/url?url=${pageUrl}&text=${pageTitle}`, icon: "fa-brands fa-telegram", label: "Share on Telegram" }
  ];

  links.forEach((item) => {
    const a = document.createElement("a");
    a.href = item.href;
    a.target = "_blank";
    a.rel = "noopener noreferrer nofollow";
    a.setAttribute("aria-label", item.label);
    const i = document.createElement("i");
    i.className = item.icon;
    a.appendChild(i);
    bar.appendChild(a);
  });

  const shareBtn = document.createElement("button");
  shareBtn.type = "button";
  shareBtn.setAttribute("aria-label", "Share Page");
  const shareIcon = document.createElement("i");
  shareIcon.className = "fa-solid fa-share-nodes";
  shareBtn.appendChild(shareIcon);
  shareBtn.addEventListener("click", async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url: window.location.href });
      } catch (err) {
        console.warn("Share cancelled:", err);
      }
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Page link copied to clipboard!", "success");
      } catch (err) {
        console.warn("Clipboard write failed:", err);
      }
    }
  });
  bar.appendChild(shareBtn);

  document.body.appendChild(bar);
}

/* ==========================================================================
   CONTACT FORM (FRONTEND ONLY)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("contact-form-status");
  if (!(form instanceof HTMLFormElement) || !statusEl) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    statusEl.textContent = "Thanks! Your message has been received.";
    statusEl.classList.remove("hidden");
    form.reset();
    showToast("Thanks! Your message has been received.", "success");
  });
}

/* ==========================================================================
   LEGAL MODALS (SHARED ACROSS ALL PAGES)
   ========================================================================== */
const LEGAL_CONTENT = {
  privacy: {
    title: "Privacy Policy",
    paragraphs: [
      "EarnX operates as an independent static informational directory without user accounts, login systems, or server-side databases.",
      "Your browser may store minimal session state (such as dismissing the welcome Telegram prompt) strictly on your device.",
      "When you click through to an external or partner app link, that destination app's own privacy policy governs any data you provide."
    ]
  },
  terms: {
    title: "Terms & Conditions",
    paragraphs: [
      "By browsing EarnX, you acknowledge that all listed tasks and bonuses are promotional previews linking to third-party app experiences.",
      "Eligibility, task verification, reward amounts, and redemption rules are determined exclusively by the destination application's official terms.",
      "Promotional offers are limited and subject to availability at the partner app's discretion."
    ]
  },
  disclaimer: {
    title: "Disclaimer",
    paragraphs: [
      "EarnX is an independent informational directory and does not operate any listed applications or process payments directly.",
      "We do not guarantee income, fixed earnings, or instant payouts. All promotional reward tiers are subject to the partner app's own eligibility and terms."
    ]
  }
};

function getLegalEntry(key) {
  if (!key) return null;
  const match = Object.entries(LEGAL_CONTENT).find(([entryKey]) => entryKey === key);
  return match ? match[1] : null;
}

function ensureLegalModal() {
  let modal = document.getElementById("legal-modal");
  if (modal) return modal;

  modal = document.createElement("div");
  modal.id = "legal-modal";
  modal.className = "fixed inset-0 z-[99999] hidden items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "legal-modal-title");

  const card = document.createElement("div");
  card.className = "relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xl";

  const closeBtn = document.createElement("button");
  closeBtn.id = "close-legal-modal";
  closeBtn.type = "button";
  closeBtn.setAttribute("aria-label", "Close modal");
  closeBtn.className = "absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition";
  const closeIcon = document.createElement("i");
  closeIcon.className = "fa-solid fa-xmark";
  closeBtn.appendChild(closeIcon);

  const title = document.createElement("h3");
  title.id = "legal-modal-title";
  title.className = "text-xl font-extrabold text-slate-900";

  const body = document.createElement("div");
  body.id = "legal-modal-body";
  body.className = "mt-4 space-y-3 text-sm text-slate-600 leading-relaxed max-h-[60vh] overflow-y-auto pr-1";

  card.append(closeBtn, title, body);
  modal.appendChild(card);
  document.body.appendChild(modal);
  return modal;
}

function initLegalModals() {
  const triggers = document.querySelectorAll("[data-legal]");
  if (!triggers.length) return;

  const modal = ensureLegalModal();
  const closeBtn = document.getElementById("close-legal-modal");
  const titleEl = document.getElementById("legal-modal-title");
  const bodyEl = document.getElementById("legal-modal-body");

  if (!titleEl || !bodyEl) return;

  function closeLegal() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = getLegalEntry(btn.getAttribute("data-legal"));
      if (!data) return;
      titleEl.textContent = data.title;
      const nodes = data.paragraphs.map((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        return p;
      });
      bodyEl.replaceChildren(...nodes);
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLegal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLegal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) closeLegal();
  });
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initHeaderNavigation();
  initDirectoryTabs();
  initBuySellList();
  initFaqAccordion();
  initTelegramPopup();
  bindConfiguredLinks();
  bindContactDetails();
  initContactForm();
  initLegalModals();
  initFloatingShare();
});
