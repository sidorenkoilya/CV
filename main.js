(function () {
  "use strict";

  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

  // year
  const y = $("#year");
  if (y) y.textContent = new Date().getFullYear();

  // top button
  const toTop = $("#toTop");
  if (toTop) toTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

  // print
  const btnPrint = $("#btnPrint");
  if (btnPrint) btnPrint.addEventListener("click", () => window.print());

  // toast
  function toast(msg){
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("is-show"), 1400);
  }

  // copy contacts
  const copyBtn = $("#btnCopyContacts");
  if (copyBtn) copyBtn.addEventListener("click", async () => {
    const val = copyBtn.getAttribute("data-copy") || "";
    try {
      await navigator.clipboard.writeText(val);
      toast("Copied ✅");
    } catch(e){
      toast("Copy failed ❌");
    }
  });

  // copy cases
  const btnCopyCases = $("#btnCopyCases");
  if (btnCopyCases) btnCopyCases.addEventListener("click", async () => {
    const wrap = $("#cases");
    const txt = wrap ? wrap.innerText.trim() : "";
    try {
      await navigator.clipboard.writeText(txt);
      toast("Copied ✅");
    } catch(e){
      toast("Copy failed ❌");
    }
  });

  // modals
  function openModal(id){
    const dlg = document.getElementById(id);
    if (!dlg) return;
    dlg.showModal ? dlg.showModal() : dlg.setAttribute("open","open");
  }
  function closeModal(id){
    const dlg = document.getElementById(id);
    if (!dlg) return;
    dlg.close ? dlg.close() : dlg.removeAttribute("open");
  }

  const openApps = $("#openApps");
  if (openApps) openApps.addEventListener("click", () => openModal("modalApps"));

  const openCases = $("#openCases");
  const openCases2 = $("#openCases2");
  if (openCases) openCases.addEventListener("click", () => openModal("modalCases"));
  if (openCases2) openCases2.addEventListener("click", () => openModal("modalCases"));

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-close]");
    if (!el) return;
    closeModal(el.getAttribute("data-close"));
  });

  // mobile burger only — optional mobile nav markup
  const burger = $("#burger");
  const mobileNav = $("#mobileNav");
  if (burger && mobileNav){
    burger.addEventListener("click", () => {
      const open = burger.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
      mobileNav.classList.toggle("is-open", open);
      mobileNav.setAttribute("aria-hidden", String(!open));
    });
    $$(".mobileNav__link", mobileNav).forEach(a => a.addEventListener("click", () => {
      burger.classList.remove("is-open");
      burger.setAttribute("aria-expanded","false");
      mobileNav.classList.remove("is-open");
      mobileNav.setAttribute("aria-hidden","true");
    }));
  }

  // Smooth anchors
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({behavior:"smooth", block:"start"});
      history.replaceState(null, "", href);
    });
  });

  // Language switch (simple, can extend later)
  const dict = {
    uk: {},
    en: {} // heavy translation object kept in HTML inline previously; keep minimal here if needed
  };

  function setLang(code){
    document.documentElement.lang = code === "en" ? "en" : "uk";
    $("#langUA")?.classList.toggle("is-active", code !== "en");
    $("#langEN")?.classList.toggle("is-active", code === "en");
    localStorage.setItem("cv_lang", code);

    $$("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      const val = (dict[code] && dict[code][key]) || null;
      if (val) el.textContent = val;
    });
  }

  const saved = localStorage.getItem("cv_lang");
  setLang(saved === "en" ? "en" : "uk");

  $("#langUA")?.addEventListener("click", () => setLang("uk"));
  $("#langEN")?.addEventListener("click", () => setLang("en"));

})();
