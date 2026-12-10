import { REMESA_CONFIG } from "./config.js";

const state = {
  amountUSD: 100,
  countryCode: REMESA_CONFIG.destinations[0].code,
  methodId: REMESA_CONFIG.incomingMethods[0].id,
  orderRef: generateOrderRef()
};

const els = {
  brandNames: document.querySelectorAll("[data-brand-name]"),
  menuToggle: document.getElementById("menu-toggle"),
  navLinks: document.getElementById("nav-links"),
  calcAmount: document.getElementById("calc-amount"),
  calcLimits: document.getElementById("calc-limits"),
  calcMethod: document.getElementById("calc-method"),
  calcCountry: document.getElementById("calc-country"),
  calcReceive: document.getElementById("calc-receive"),
  calcDeliveryTime: document.getElementById("calc-delivery-time"),
  calcRateText: document.getElementById("calc-rate-text"),
  calcFeeText: document.getElementById("calc-fee-text"),
  calcNetText: document.getElementById("calc-net-text"),
  calcUpdatedLabel: document.getElementById("calc-updated-label"),
  calcContinueBtn: document.getElementById("calc-continue-btn"),
  quickChips: document.querySelectorAll(".chip-btn"),
  ratesTableBody: document.getElementById("rates-table-body"),

  orderForm: document.getElementById("order-form"),
  orderAmount: document.getElementById("order-amount"),
  orderCountry: document.getElementById("order-country"),
  orderMethod: document.getElementById("order-method"),
  orderMethodHint: document.getElementById("order-method-hint"),
  senderName: document.getElementById("sender-name"),
  senderPhone: document.getElementById("sender-phone"),
  recipientName: document.getElementById("recipient-name"),
  recipientDoc: document.getElementById("recipient-doc"),
  recipientPayout: document.getElementById("recipient-payout"),
  recipientAccount: document.getElementById("recipient-account"),
  orderNotes: document.getElementById("order-notes"),
  recipientRequiredHint: document.getElementById("recipient-required-hint"),
  formStatus: document.getElementById("form-status"),

  orderRef: document.getElementById("order-ref"),
  sumSend: document.getElementById("sum-send"),
  sumMethod: document.getElementById("sum-method"),
  sumFee: document.getElementById("sum-fee"),
  sumCountry: document.getElementById("sum-country"),
  sumRate: document.getElementById("sum-rate"),
  sumRecipient: document.getElementById("sum-recipient"),
  sumReceive: document.getElementById("sum-receive"),
  sendWhatsappBtn: document.getElementById("send-whatsapp-btn"),
  copySummaryBtn: document.getElementById("copy-summary-btn"),
  summarySchedule: document.getElementById("summary-schedule"),
  footerSchedule: document.getElementById("footer-schedule"),
  faqItems: document.querySelectorAll(".faq-item"),
  langButtons: document.querySelectorAll(".lang-btn"),
  contactPhoneLink: document.getElementById("contact-phone-link"),
  contactPhoneText: document.getElementById("contact-phone-text"),
  contactWhatsappLink: document.getElementById("contact-whatsapp-link"),
  contactTelegramLink: document.getElementById("contact-telegram-link"),
  contactTelegramText: document.getElementById("contact-telegram-text")
};

function generateOrderRef() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `REM-${num}`;
}

function getDestination(code = state.countryCode) {
  return REMESA_CONFIG.destinations.find((d) => d.code === code) || REMESA_CONFIG.destinations[0];
}

function getMethod(id = state.methodId) {
  return REMESA_CONFIG.incomingMethods.find((m) => m.id === id) || REMESA_CONFIG.incomingMethods[0];
}

function formatNumber(value, decimals = 2) {
  return new Intl.NumberFormat("es-ES", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);
}

function calculateQuote() {
  const amount = Math.max(0, Number(state.amountUSD) || 0);
  const method = getMethod();
  const dest = getDestination();

  const fee = amount > 0 ? (amount * (method.feePercent / 100)) + method.feeFixed : 0;
  const netUSD = Math.max(0, amount - fee);
  const receiveAmount = netUSD * dest.ratePerUSD;

  return {
    amount,
    fee,
    netUSD,
    receiveAmount,
    method,
    dest
  };
}

function populateSelects() {
  els.brandNames.forEach((el) => {
    el.textContent = REMESA_CONFIG.brandName;
  });
  document.title = `${REMESA_CONFIG.brandName} — Remesas rápidas y directas`;

  els.calcLimits.textContent = `Mín. $${REMESA_CONFIG.minAmountUSD} · Máx. $${formatNumber(REMESA_CONFIG.maxAmountUSD, 0)}`;
  els.calcUpdatedLabel.textContent = REMESA_CONFIG.rateUpdatedLabel;
  els.summarySchedule.textContent = `Horario de atención: ${REMESA_CONFIG.scheduleText}`;
  els.footerSchedule.textContent = REMESA_CONFIG.scheduleText;

  // Direct contact channels
  const cleanPhone = REMESA_CONFIG.whatsappNumber.replace(/\D/g, "");
  if (els.contactPhoneLink && els.contactPhoneText) {
    els.contactPhoneLink.href = `tel:+${cleanPhone}`;
    els.contactPhoneText.textContent = REMESA_CONFIG.contactPhoneDisplay || `+${cleanPhone}`;
  }
  if (els.contactWhatsappLink) {
    els.contactWhatsappLink.href = `https://wa.me/${cleanPhone}`;
  }
  if (els.contactTelegramLink && els.contactTelegramText && REMESA_CONFIG.telegramHandle) {
    const handle = REMESA_CONFIG.telegramHandle.replace(/^@/, "");
    els.contactTelegramLink.href = `https://t.me/${handle}`;
    els.contactTelegramText.textContent = `@${handle} →`;
  }

  // Methods
  const methodOptions = REMESA_CONFIG.incomingMethods
    .map((m) => `<option value="${m.id}">${m.name} · 5%</option>`)
    .join("");
  els.calcMethod.innerHTML = methodOptions;
  els.orderMethod.innerHTML = methodOptions;

  // Countries
  els.calcCountry.innerHTML = REMESA_CONFIG.destinations
    .map((d) => `<option value="${d.code}">${d.currency} · ${d.country}</option>`)
    .join("");

  els.orderCountry.innerHTML = REMESA_CONFIG.destinations
    .map((d) => `<option value="${d.code}">${d.country} (${d.currency})</option>`)
    .join("");
}

function renderPayoutMethods() {
  const dest = getDestination();
  els.recipientPayout.innerHTML = dest.payoutMethods
    .map((p) => `<option value="${p}">${p}</option>`)
    .join("");
  els.recipientRequiredHint.textContent = `Datos sugeridos para ${dest.country}: ${dest.requiredFields}.`;
}

function renderRatesTable() {
  els.ratesTableBody.innerHTML = REMESA_CONFIG.destinations
    .map(
      (d) => `
      <tr>
        <td data-label="País destino">
          <div class="country-cell">
            <span class="country-code">${d.code}</span>
            <div>
              <div>${d.country}</div>
              <small style="color: var(--ink-muted); font-weight: 500;">${d.currencyName}</small>
            </div>
          </div>
        </td>
        <td class="rate-value tabular" data-label="Tasa (1 USD)">${formatNumber(d.ratePerUSD, d.decimals)} ${d.currency}</td>
        <td class="payout-tags" data-label="Métodos de entrega">${d.payoutMethods.join(" · ")}</td>
        <td class="tabular" data-label="Tiempo estimado">${d.deliveryTime}</td>
        <td class="rate-action-cell">
          <button type="button" class="btn btn-outline btn-sm" data-pick-country="${d.code}">
            Enviar aquí
          </button>
        </td>
      </tr>
    `
    )
    .join("");

  els.ratesTableBody.querySelectorAll("[data-pick-country]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.countryCode = btn.dataset.pickCountry;
      syncUI(true);
      document.getElementById("solicitud").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function syncUI(countryChanged = false) {
  const quote = calculateQuote();

  // Sync inputs without overwriting active typing unnecessarily
  if (document.activeElement !== els.calcAmount) {
    els.calcAmount.value = state.amountUSD;
  }
  if (document.activeElement !== els.orderAmount) {
    els.orderAmount.value = state.amountUSD;
  }

  els.calcCountry.value = state.countryCode;
  els.orderCountry.value = state.countryCode;
  els.calcMethod.value = state.methodId;
  els.orderMethod.value = state.methodId;

  if (countryChanged) {
    renderPayoutMethods();
  }

  // Quick chips active state
  els.quickChips.forEach((chip) => {
    chip.classList.toggle("active", Number(chip.dataset.amount) === Number(state.amountUSD));
  });

  // Calculator outputs
  els.calcReceive.value = formatNumber(quote.receiveAmount, quote.dest.decimals);
  els.calcDeliveryTime.textContent = quote.dest.deliveryTime;
  els.calcRateText.textContent = `1 USD = ${formatNumber(quote.dest.ratePerUSD, quote.dest.decimals)} ${quote.dest.currency}`;
  els.calcFeeText.textContent = `$${formatNumber(quote.fee, 2)} USD`;
  els.calcNetText.textContent = `$${formatNumber(quote.netUSD, 2)} USD`;

  // Form hints
  els.orderMethodHint.textContent = quote.method.instructions;

  // Order summary
  els.orderRef.textContent = state.orderRef;
  els.sumSend.textContent = `$${formatNumber(quote.amount, 2)} USD`;
  els.sumMethod.textContent = quote.method.name;
  els.sumFee.textContent = `$${formatNumber(quote.fee, 2)} USD`;
  els.sumCountry.textContent = quote.dest.country;
  els.sumRate.textContent = `${formatNumber(quote.dest.ratePerUSD, quote.dest.decimals)} ${quote.dest.currency}`;
  els.sumRecipient.textContent = els.recipientName.value.trim() || "Por completar";
  els.sumReceive.textContent = `${formatNumber(quote.receiveAmount, quote.dest.decimals)} ${quote.dest.currency}`;
}

function buildOrderMessage() {
  const quote = calculateQuote();
  const lines = [
    `*Nueva solicitud de remesa — ${REMESA_CONFIG.brandName}*`,
    `Referencia: ${state.orderRef}`,
    ``,
    `*1. Detalles del envío*`,
    `• Envío: $${formatNumber(quote.amount, 2)} USD`,
    `• Método de pago: ${quote.method.name}`,
    `• Tarifa del método: $${formatNumber(quote.fee, 2)} USD`,
    `• País destino: ${quote.dest.country}`,
    `• Tasa: 1 USD = ${formatNumber(quote.dest.ratePerUSD, quote.dest.decimals)} ${quote.dest.currency}`,
    `• Total a recibir: ${formatNumber(quote.receiveAmount, quote.dest.decimals)} ${quote.dest.currency}`,
    ``,
    `*2. Remitente*`,
    `• Nombre: ${els.senderName.value.trim()}`,
    `• WhatsApp: ${els.senderPhone.value.trim()}`,
    ``,
    `*3. Destinatario*`,
    `• Nombre: ${els.recipientName.value.trim()}`,
    `• Documento: ${els.recipientDoc.value.trim()}`,
    `• Banco / Billetera: ${els.recipientPayout.value}`,
    `• Cuenta / Teléfono: ${els.recipientAccount.value.trim()}`
  ];

  const notes = els.orderNotes.value.trim();
  if (notes) {
    lines.push(``, `*Nota:* ${notes}`);
  }

  return lines.join("\n");
}

function showStatus(message, type) {
  els.formStatus.textContent = message;
  els.formStatus.className = `form-status visible ${type}`;
}

function validateOrderForm() {
  const amount = Number(state.amountUSD);
  if (Number.isNaN(amount) || amount < REMESA_CONFIG.minAmountUSD || amount > REMESA_CONFIG.maxAmountUSD) {
    showStatus(
      `El monto debe estar entre $${REMESA_CONFIG.minAmountUSD} y $${REMESA_CONFIG.maxAmountUSD} USD.`,
      "error"
    );
    els.orderAmount.focus();
    return false;
  }

  const requiredFields = [
    { el: els.senderName, label: "tu nombre completo" },
    { el: els.senderPhone, label: "tu número de WhatsApp" },
    { el: els.recipientName, label: "el nombre de quien recibe" },
    { el: els.recipientDoc, label: "el documento del destinatario" },
    { el: els.recipientAccount, label: "la cuenta o teléfono destino" }
  ];

  for (const field of requiredFields) {
    if (!field.el.value.trim()) {
      showStatus(`Por favor completa ${field.label} para continuar.`, "error");
      field.el.focus();
      return false;
    }
  }

  els.formStatus.className = "form-status";
  return true;
}

function bindEvents() {
  // Mobile nav
  els.menuToggle.addEventListener("click", () => {
    const isOpen = els.navLinks.classList.toggle("open");
    els.menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  els.navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      els.navLinks.classList.remove("open");
      els.menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Amount inputs
  els.calcAmount.addEventListener("input", (e) => {
    state.amountUSD = Math.max(0, Number(e.target.value) || 0);
    els.orderAmount.value = e.target.value;
    syncUI(false);
  });

  els.orderAmount.addEventListener("input", (e) => {
    state.amountUSD = Math.max(0, Number(e.target.value) || 0);
    els.calcAmount.value = e.target.value;
    syncUI(false);
  });

  // Quick chips
  els.quickChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      state.amountUSD = Number(chip.dataset.amount);
      syncUI(false);
    });
  });

  // Country & method selects
  els.calcCountry.addEventListener("change", (e) => {
    state.countryCode = e.target.value;
    syncUI(true);
  });

  els.orderCountry.addEventListener("change", (e) => {
    state.countryCode = e.target.value;
    syncUI(true);
  });

  els.calcMethod.addEventListener("change", (e) => {
    state.methodId = e.target.value;
    syncUI(false);
  });

  els.orderMethod.addEventListener("change", (e) => {
    state.methodId = e.target.value;
    syncUI(false);
  });

  els.recipientName.addEventListener("input", () => {
    syncUI(false);
  });

  els.calcContinueBtn.addEventListener("click", () => {
    document.getElementById("solicitud").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => els.senderName.focus(), 350);
  });

  // WhatsApp submission
  els.sendWhatsappBtn.addEventListener("click", () => {
    if (!validateOrderForm()) return;
    const msg = encodeURIComponent(buildOrderMessage());
    const phone = REMESA_CONFIG.whatsappNumber.replace(/\D/g, "");
    const url = `https://wa.me/${phone}?text=${msg}`;
    showStatus("Orden lista. Se abrió WhatsApp con el resumen de tu envío.", "success");
    window.open(url, "_blank", "noopener,noreferrer");
  });

  // Copy summary
  els.copySummaryBtn.addEventListener("click", async () => {
    if (!validateOrderForm()) return;
    try {
      await navigator.clipboard.writeText(buildOrderMessage().replaceAll("*", ""));
      showStatus("Resumen copiado al portapapeles. Ya puedes pegarlo en WhatsApp o Telegram.", "success");
    } catch {
      showStatus("No se pudo copiar automáticamente. Usa el botón de WhatsApp.", "error");
    }
  });

  // FAQ accordion
  els.faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // Language pill switcher (Español (US) default / English (US))
  els.langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
    });
  });
}

const I18N = {
  "es-US": {
    nav_how: "Cómo funciona",
    nav_rates: "Tasas",
    nav_security: "Seguridad",
    nav_reviews: "Valoraciones",
    nav_contact: "Contacto",
    nav_cta: "Enviar dinero",
    hero_title: "Envíos globales seguros y directos.",
    hero_lead:
      "Operamos envíos directos hacia Colombia, Venezuela, Estados Unidos, Perú, España, Canadá y México. Envía tus fondos mediante canales locales verificados con tarifa única del 5% y entrega garantizada a tu destinatario.",
    hero_cta_primary: "Iniciar envío ahora",
    hero_cta_secondary: "Ver tasas y países",
    calc_title: "Calcula tu envío",
    calc_live: "Tasa del día",
    calc_send_label: "Tú envías",
    calc_method_label: "Cómo envías el dinero",
    calc_receive_label: "Tu destinatario recibe",
    calc_rate_label: "Tasa aplicada",
    calc_fee_label: "Comisión del servicio (5%)",
    calc_net_label: "Monto neto convertido",
    calc_continue: "Continuar con este envío",
    how_title: "Proceso operativo paso a paso",
    how_sub: "Claridad absoluta desde la cotización hasta la entrega del comprobante oficial en destino.",
    rates_title: "Tasas de hoy y corredores habilitados",
    rates_sub: "Consulta la tasa vigente por dólar y los métodos de entrega disponibles en nuestros 7 países.",
    sec_title: "Seguridad y garantías en cada operación",
    sec_sub: "Protocolos claros para que operes con total tranquilidad desde el primer envío.",
    rev_title: "Clientes que ya confían en nosotros",
    rev_sub: "Calificaciones verificadas de usuarios que envían dinero de forma regular entre nuestros 7 países.",
    contact_title: "Canales directos de contacto",
    contact_sub: "Escríbenos o llámanos directamente para cotizar, verificar una orden o resolver cualquier duda."
  },
  "en-US": {
    nav_how: "How it works",
    nav_rates: "Rates",
    nav_security: "Security",
    nav_reviews: "Reviews",
    nav_contact: "Contact",
    nav_cta: "Send money",
    hero_title: "Global transfers, safe and direct.",
    hero_lead:
      "We operate direct transfers to Colombia, Venezuela, the United States, Peru, Spain, Canada, and Mexico. Send via verified local channels with a flat 5% fee and guaranteed payout.",
    hero_cta_primary: "Start transfer now",
    hero_cta_secondary: "View rates & countries",
    calc_title: "Calculate your transfer",
    calc_live: "Today's rate",
    calc_send_label: "You send",
    calc_method_label: "How you pay",
    calc_receive_label: "Recipient receives",
    calc_rate_label: "Applied rate",
    calc_fee_label: "Service fee (5%)",
    calc_net_label: "Net converted amount",
    calc_continue: "Continue with this transfer",
    how_title: "How our transfer process works",
    how_sub: "Full transparency from your instant quote to the official payout receipt.",
    rates_title: "Today's rates & active corridors",
    rates_sub: "Check live rates per USD and payout methods across all 7 countries.",
    sec_title: "Security and guarantees on every transfer",
    sec_sub: "Clear verification protocols so you can send money with complete peace of mind.",
    rev_title: "Verified client reviews",
    rev_sub: "Real ratings from customers sending money regularly across our 7 corridors.",
    contact_title: "Direct support channels",
    contact_sub: "Call or message us directly to get a quote, track an order, or ask any question."
  }
};

function applyLanguage(lang) {
  const normalized = I18N[lang] ? lang : "es-US";
  const dict = I18N[normalized];
  document.documentElement.lang = normalized;
  els.langButtons.forEach((btn) => {
    const isActive = btn.dataset.lang === normalized;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
  try {
    localStorage.setItem("nexoglobal_lang", normalized);
  } catch {}
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
}

function initScrollEffects() {
  const progress = document.getElementById("scroll-progress");
  if (progress) {
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progress.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  const revealEls = document.querySelectorAll("[data-reveal]");
  if (!revealEls.length) return;

  if (typeof IntersectionObserver !== "function") {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add("is-visible");
        }, delay);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function initIntroSplash() {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  window.scrollTo(0, 0);

  const splash = document.getElementById("intro-splash");
  const markReady = () => {
    document.body.classList.add("intro-ready");
  };

  if (!splash) {
    markReady();
    return;
  }

  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    splash.classList.add("done");
    markReady();
    return;
  }

  const dismiss = () => {
    splash.classList.add("done");
    requestAnimationFrame(() => {
      setTimeout(markReady, 140);
    });
  };

  splash.addEventListener("click", dismiss, { once: true });
  setTimeout(dismiss, 980);
}

function initMouseEffects() {
  const canHover = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (!canHover || reduced) return;

  const glow = document.getElementById("cursor-glow");
  let targetX = -500;
  let targetY = -500;
  let currentX = -500;
  let currentY = -500;
  let rafId = null;

  const tick = () => {
    currentX += (targetX - currentX) * 0.16;
    currentY += (targetY - currentY) * 0.16;
    if (glow) {
      glow.style.transform = `translate3d(${currentX - 220}px, ${currentY - 220}px, 0)`;
    }
    if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  };

  window.addEventListener(
    "mousemove",
    (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(tick);
    },
    { passive: true }
  );

  const cards = document.querySelectorAll(
    ".calc-card, .step-panel, .security-card, .review-card, .contact-card, .order-form-card"
  );
  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });
}

// Init
initIntroSplash();
populateSelects();
renderPayoutMethods();
renderRatesTable();
syncUI(true);
bindEvents();
initScrollEffects();
initMouseEffects();

try {
  const savedLang = localStorage.getItem("nexoglobal_lang");
  if (savedLang && I18N[savedLang]) {
    applyLanguage(savedLang);
  }
} catch {}
