/* ==========================================================================
   Rantau UK — interaction layer
   No backend, no storage, no tracking. Demo interactions only.
   ========================================================================== */

(function () {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  /* Toast ----------------------------------------------------------------- */
  const toast = $("#toast");
  let toastTimer;

  function announce(message) {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 4200);
  }

  /* Mobile menu ------------------------------------------------------------ */
  const menuDialog = $("#mobile-menu");
  const menuToggle = $(".menu-toggle");

  function openMenu() {
    if (!menuDialog || !menuToggle) return;
    menuDialog.showModal();
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
  }

  function closeMenu() {
    if (!menuDialog) return;
    if (menuDialog.open) menuDialog.close();
  }

  if (menuToggle && menuDialog) {
    menuToggle.addEventListener("click", () => {
      if (menuDialog.open) closeMenu();
      else openMenu();
    });
    menuDialog.addEventListener("close", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
    });
    $$("[data-close-menu]", menuDialog).forEach((button) => {
      button.addEventListener("click", closeMenu);
    });
    $$("a[href^='#']", menuDialog).forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  /* Header: active section ------------------------------------------------ */
  const navLinks = $$(".nav-list a");
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            const active = link.getAttribute("href") === id;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  /* Scroll reveals -------------------------------------------------------- */
  const revealItems = $$("[data-reveal]");
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-revealed"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* Tagline word illumination --------------------------------------------- */
  const tagline = $("[data-word-reveal]");

  function splitWords(element) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach((node) => {
      if (!node.textContent.trim()) return;
      const fragment = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          fragment.appendChild(document.createTextNode(part));
        } else {
          const span = document.createElement("span");
          span.className = "word";
          span.textContent = part;
          fragment.appendChild(span);
        }
      });
      node.parentNode.replaceChild(fragment, node);
    });
  }

  if (tagline) {
    splitWords(tagline);
    const words = $$(".word", tagline);
    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      words.forEach((word) => word.classList.add("is-lit"));
    } else {
      const wordObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-lit");
            wordObserver.unobserve(entry.target);
          });
        },
        { rootMargin: "-58% 0px -30% 0px", threshold: 0 }
      );
      words.forEach((word) => wordObserver.observe(word));
    }
  }

  /* Chapter explorer ------------------------------------------------------ */
  const chapterInfo = {
    "London & South East":
      "Where six students started a mailing list in 1998. Home chapter of the President and the Festival Director.",
    Midlands:
      "The family programme was built here from scratch, led by our Vice President.",
    "North West":
      "A solicitor keeps 42 associations talking, and parents say the festival feels like balik kampung.",
    "Yorkshire & North East":
      "The Arrival Buddy scheme is run from here by the student who once signed up to it.",
    Scotland:
      "Community iftars and a treasurer who makes every pound count.",
    Wales:
      "An NHS nurse organises the volunteer helpline rota from Cardiff.",
    "South West":
      "A Sarawak marketing manager makes sure East Malaysia is always on the stage.",
  };

  const chapterName = $("#chapter-name");
  const chapterBody = $("#chapter-body");
  const chapterNodes = $$(".map-node");
  const chapterChips = $$(".chapter-list [data-chapter]");

  function selectChapter(name) {
    if (!chapterInfo[name]) return;
    if (chapterName) chapterName.textContent = name;
    if (chapterBody) chapterBody.textContent = chapterInfo[name];
    chapterNodes.forEach((node) => {
      node.classList.toggle("is-active", node.dataset.chapter === name);
    });
    chapterChips.forEach((chip) => {
      const active = chip.dataset.chapter === name;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
  }

  chapterChips.forEach((chip) => {
    chip.addEventListener("click", () => selectChapter(chip.dataset.chapter));
  });
  chapterNodes.forEach((node) => {
    node.addEventListener("click", () => selectChapter(node.dataset.chapter));
  });
  selectChapter("London & South East");

  /* Committee filter ------------------------------------------------------ */
  const memberFilters = $$("[data-member-filter]");
  const members = $$(".member[data-chapter]");
  const memberCount = $("#committee-count");

  memberFilters.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.memberFilter;
      memberFilters.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      let visible = 0;
      members.forEach((member) => {
        const show =
          filter === "all" || member.dataset.chapter === filter;
        member.hidden = !show;
        if (show) visible += 1;
      });
      if (memberCount) {
        memberCount.textContent =
          filter === "all"
            ? "Showing all 8 members"
            : `Showing ${visible} member${visible === 1 ? "" : "s"} in ${filter}`;
      }
    });
  });

  /* History rail ---------------------------------------------------------- */
  const milestones = $$(".milestone");
  const yearLinks = $$(".year-link");
  const railProgress = $("[data-rail-progress]");

  if (milestones.length && "IntersectionObserver" in window) {
    const historyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = milestones.indexOf(entry.target);
          yearLinks.forEach((link, i) => {
            link.classList.toggle("is-active", i === index);
          });
          if (railProgress) {
            railProgress.style.width = `${((index + 1) / milestones.length) * 100}%`;
          }
        });
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: 0 }
    );
    milestones.forEach((milestone) => historyObserver.observe(milestone));
  }
  if (yearLinks.length) yearLinks[0].classList.add("is-active");

  /* Countdown ------------------------------------------------------------- */
  const countdown = $("[data-countdown]");
  if (countdown) {
    const target = Date.parse(countdown.dataset.countdown);
    const units = {
      days: $("[data-cd='days']", countdown),
      hours: $("[data-cd='hours']", countdown),
      mins: $("[data-cd='mins']", countdown),
      secs: $("[data-cd='secs']", countdown),
    };
    const toggle = $("[data-countdown-toggle]", countdown);
    const toggleLabel = $("[data-countdown-toggle-label]", countdown);
    let paused = false;
    let timer = null;

    const pad = (value, length) => String(value).padStart(length, "0");

    function renderCountdown() {
      const remaining = Math.max(0, target - Date.now());
      const days = Math.floor(remaining / 86400000);
      const hours = Math.floor((remaining % 86400000) / 3600000);
      const mins = Math.floor((remaining % 3600000) / 60000);
      const secs = Math.floor((remaining % 60000) / 1000);
      if (units.days) units.days.textContent = pad(days, 3);
      if (units.hours) units.hours.textContent = pad(hours, 2);
      if (units.mins) units.mins.textContent = pad(mins, 2);
      if (units.secs) units.secs.textContent = pad(secs, 2);
      if (remaining === 0 && toggle) {
        toggle.disabled = true;
        toggle.setAttribute("aria-pressed", "true");
        if (toggleLabel) toggleLabel.textContent = "Open";
      }
    }

    function startCountdown() {
      if (timer || paused) return;
      renderCountdown();
      timer = window.setInterval(renderCountdown, 1000);
    }

    function stopCountdown() {
      window.clearInterval(timer);
      timer = null;
    }

    if (toggle) {
      toggle.addEventListener("click", () => {
        paused = !paused;
        toggle.setAttribute("aria-pressed", String(paused));
        const use = $("use", toggle);
        if (toggleLabel) toggleLabel.textContent = paused ? "Resume" : "Pause";
        if (use) use.setAttribute("href", paused ? "#i-play" : "#i-pause");
        if (paused) stopCountdown();
        else startCountdown();
      });
    }

    renderCountdown();
    if (!reducedMotion.matches) startCountdown();
    else {
      paused = true;
      if (toggle) {
        toggle.setAttribute("aria-pressed", "true");
        const use = $("use", toggle);
        if (toggleLabel) toggleLabel.textContent = "Resume";
        if (use) use.setAttribute("href", "#i-play");
      }
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopCountdown();
      else if (!paused) startCountdown();
    });
  }

  /* Venue map ------------------------------------------------------------- */
  const venue = $("#venue");
  if (venue) {
    const zones = $$(".zone", venue);
    const lightButtons = $$("[data-light]", venue);
    const zoneTitle = $("#zone-title");
    const zoneMeta = $("#zone-meta");
    const zoneBody = $("#zone-body");
    const lightNote = $("[data-light-note]", venue);
    if (lightNote) lightNote.setAttribute("aria-live", "polite");

    function setLight(mode) {
      venue.dataset.light = mode;
      lightButtons.forEach((button) => {
        const active = button.dataset.light === mode;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      if (lightNote) {
        const use = $("use", lightNote);
        if (use) use.setAttribute("href", mode === "night" ? "#i-moon" : "#i-sun");
        const label = $("span", lightNote);
        if (label) {
          label.textContent =
            mode === "night"
              ? "Pasar Malam preview. Stalls, lanterns and string lights are on."
              : "Daylight preview. Switch to 18:00 to see the pasar malam light up.";
        }
      }
    }

    zones.forEach((zone) => {
      zone.addEventListener("click", () => {
        zones.forEach((item) => {
          const active = item === zone;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        if (zoneTitle) zoneTitle.textContent = zone.dataset.zoneTitle || "";
        if (zoneMeta) zoneMeta.textContent = zone.dataset.zoneMeta || "";
        if (zoneBody) zoneBody.textContent = zone.dataset.zoneBody || "";
        if (zone.dataset.zone === "pasar") setLight("night");
      });
    });

    lightButtons.forEach((button) => {
      button.addEventListener("click", () => setLight(button.dataset.light));
    });
  }

  /* Programme tabs -------------------------------------------------------- */
  const tabs = $$("[role='tab']");
  if (tabs.length) {
    function activateTab(tab, moveFocus = false) {
      tabs.forEach((item) => {
        const selected = item === tab;
        item.setAttribute("aria-selected", String(selected));
        item.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(item.getAttribute("aria-controls"));
        if (!panel) return;
        if (selected) panel.hidden = false;
        else panel.hidden = "until-found";
      });
      if (moveFocus) tab.focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab));
      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft")
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = tabs.length - 1;
        if (nextIndex === null) return;
        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      });
      const panel = document.getElementById(tab.getAttribute("aria-controls"));
      if (panel) {
        panel.addEventListener("beforematch", () => activateTab(tab));
      }
    });
  }

  /* Festival plan --------------------------------------------------------- */
  const saveButtons = $$("[data-save]");
  const planBar = $("#plan-bar");
  const planCount = $("[data-plan-count]");
  const planDialog = $("#plan-dialog");
  const planList = $("[data-plan-list]");
  const plan = new Map();

  function planKey(button) {
    return `${button.dataset.day}__${button.dataset.time}`;
  }

  function updatePlanBar() {
    if (!planBar) return;
    planBar.hidden = plan.size === 0;
    if (planCount) planCount.textContent = String(plan.size);
  }

  function setSaveState(button, saved) {
    button.setAttribute("aria-pressed", String(saved));
    const label = $("span", button);
    if (label) label.textContent = saved ? "Saved" : "Save";
    const use = $("use", button);
    if (use) use.setAttribute("href", saved ? "#i-check" : "#i-plus");
  }

  function renderPlan() {
    if (!planList) return;
    if (plan.size === 0) {
      planList.innerHTML =
        '<p class="plan-empty">Nothing saved yet. Add events from the programme.</p>';
      return;
    }
    const items = Array.from(plan.entries())
      .map(([key, value]) => ({ key, ...value }))
      .sort((a, b) => {
        const dayOrder = a.day === b.day ? 0 : a.day < b.day ? -1 : 1;
        return dayOrder || a.time.localeCompare(b.time);
      });
    planList.innerHTML = items
      .map(
        (item) =>
          `<div class="plan-row">
            <p class="plan-row__when">${item.day.replace(" June", "")}<br>${item.time}</p>
            <p class="plan-row__title">${item.title}</p>
            <button class="plan-row__remove" type="button" data-plan-remove="${item.key}" aria-label="Remove ${item.title}">
              <svg class="icon" aria-hidden="true"><use href="#i-x"></use></svg>
            </button>
          </div>`
      )
      .join("");
  }

  function toggleSave(button) {
    const key = planKey(button);
    if (plan.has(key)) {
      plan.delete(key);
      setSaveState(button, false);
    } else {
      plan.set(key, {
        day: button.dataset.day,
        time: button.dataset.time,
        title: button.dataset.title,
      });
      setSaveState(button, true);
    }
    updatePlanBar();
    if (planDialog && planDialog.open) renderPlan();
  }

  saveButtons.forEach((button) => {
    button.addEventListener("click", () => toggleSave(button));
  });

  if (planDialog) {
    $$("[data-plan-view]").forEach((button) => {
      button.addEventListener("click", () => {
        renderPlan();
        planDialog.showModal();
      });
    });
    $$("[data-plan-close]").forEach((button) => {
      button.addEventListener("click", () => planDialog.close());
    });
    const clearButton = $("[data-plan-clear]", planDialog);
    if (clearButton) {
      clearButton.addEventListener("click", () => {
        plan.clear();
        saveButtons.forEach((button) => setSaveState(button, false));
        updatePlanBar();
        renderPlan();
      });
    }
    planList.addEventListener("click", (event) => {
      const button = event.target.closest("[data-plan-remove]");
      if (!button) return;
      const key = button.dataset.planRemove;
      plan.delete(key);
      const source = saveButtons.find((save) => planKey(save) === key);
      if (source) setSaveState(source, false);
      updatePlanBar();
      renderPlan();
    });
  }
  updatePlanBar();

  /* Light dismiss fallback for dialogs ------------------------------------ */
  function enableLightDismiss(dialog) {
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    let pressedOutside = false;
    const outside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };
    dialog.addEventListener("pointerdown", (event) => {
      pressedOutside = outside(event);
    });
    dialog.addEventListener("pointerup", (event) => {
      if (pressedOutside && outside(event)) dialog.close();
      pressedOutside = false;
    });
  }

  /* Action dialog --------------------------------------------------------- */
  const actionDialog = $("#action-dialog");
  const panels = $$("[data-panel]", actionDialog || document);
  const kicker = $("[data-dialog-kicker]", actionDialog || document);
  const modalOpeners = $$(".js-modal[data-modal]");

  const modalCopy = {
    tickets: "Festival Rantau 2027 · demo checkout",
    join: "Rantau UK · free membership",
    participate: "Rantau UK · get involved",
  };

  const modeHelp = {
    volunteer: "Help at the festival, mentor a student or join the helpline rota.",
    stall: "Food, craft or community stall at Festival Rantau 2027. 60 stalls are planned for Jalan Makan.",
    affiliate: "Campus society or regional group? Join the 42 associations already in the network.",
    partner: "Sponsor the festival or a community programme, in the UK or back home.",
  };

  function panelFor(name) {
    return panels.find((panel) => panel.dataset.panel === name);
  }

  function resetPanel(panel) {
    if (!panel) return;
    const form = $("form", panel);
    const success = $("[data-form-success]", panel);
    const status = $("[data-form-status]", panel);
    if (form) {
      form.reset();
      form.hidden = false;
    }
    if (success) success.hidden = true;
    if (status) status.textContent = "";
  }

  function updateTierTotal(panel) {
    if (!panel) return;
    const form = $("form", panel);
    if (!form) return;
    const selected = form.querySelector("input[name='tier']:checked");
    const qtyInput = form.querySelector("input[name='qty']");
    if (!selected || !qtyInput) return;
    const price = Number(selected.dataset.price);
    const qty = clamp(Number(qtyInput.value) || 1, 1, 9);
    qtyInput.value = String(qty);
    const total = panel.querySelector("[data-total]");
    if (total) total.textContent = `£${price * qty}`;
  }

  function setModeHelp(panel, mode) {
    const help = $("[data-mode-help]", panel);
    if (help) help.textContent = modeHelp[mode] || modeHelp.volunteer;
  }

  function showPanel(name) {
    if (!actionDialog) return;
    const target = panelFor(name);
    if (!target) return;
    panels.forEach((panel) => {
      const active = panel === target;
      panel.hidden = !active;
      if (active) resetPanel(panel);
    });
    actionDialog.setAttribute("aria-labelledby", `${name}-title`);
    if (kicker) kicker.textContent = modalCopy[name] || modalCopy.tickets;
  }

  function openActionDialog(name, options = {}) {
    if (!actionDialog) return;
    showPanel(name);
    const panel = panelFor(name);
    if (panel) {
      if (name === "tickets") {
        const tier = options.tier || "early";
        const radio = panel.querySelector(
          `input[name='tier'][value='${tier}']`
        );
        const qty = panel.querySelector("input[name='qty']");
        if (radio) radio.checked = true;
        if (qty) qty.value = tier === "family" ? "1" : "2";
        updateTierTotal(panel);
      }
      if (name === "participate") {
        const mode = options.mode || "volunteer";
        const radio = panel.querySelector(
          `input[name='mode'][value='${mode}']`
        );
        if (radio) radio.checked = true;
        setModeHelp(panel, mode);
      }
    }
    actionDialog.showModal();
    actionDialog.scrollTop = 0;
    if (name !== "tickets") {
      const field = panel && panel.querySelector("input[type='text']");
      if (field) window.setTimeout(() => field.focus(), 60);
    }
  }

  modalOpeners.forEach((button) => {
    button.addEventListener("click", () => {
      openActionDialog(button.dataset.modal, {
        tier: button.dataset.tier,
        mode: button.dataset.mode,
      });
    });
  });

  if (actionDialog) {
    enableLightDismiss(actionDialog);
    $$("[data-dialog-close]", actionDialog).forEach((button) => {
      button.addEventListener("click", () => actionDialog.close());
    });

    panels.forEach((panel) => {
      const form = $("form", panel);
      if (!form) return;
      const name = panel.dataset.panel;

      if (name === "tickets") {
        $$("input[name='tier'], input[name='qty']", panel).forEach((input) => {
          input.addEventListener("input", () => updateTierTotal(panel));
          input.addEventListener("change", () => updateTierTotal(panel));
        });
        $$("[data-qty]", panel).forEach((button) => {
          button.addEventListener("click", () => {
            const qty = $("input[name='qty']", panel);
            if (!qty) return;
            qty.value = String(
              clamp((Number(qty.value) || 1) + Number(button.dataset.qty), 1, 9)
            );
            updateTierTotal(panel);
          });
        });
      }

      if (name === "participate") {
        $$("input[name='mode']", panel).forEach((input) => {
          input.addEventListener("change", () => setModeHelp(panel, input.value));
        });
      }

      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const status = $("[data-form-status]", panel);
        if (!form.checkValidity()) {
          form.reportValidity();
          if (status) status.textContent = "Please complete the required fields.";
          return;
        }
        if (status) status.textContent = "";

        const success = $("[data-form-success]", panel);
        const successText = $("[data-success-text]", panel);
        const data = new FormData(form);

        if (name === "tickets") {
          const tier = form.querySelector("input[name='tier']:checked");
          const tierLabel = tier
            ? tier.closest("label").querySelector(".tier-option__name").textContent
            : "pass";
          const price = tier ? Number(tier.dataset.price) : 0;
          const qty = clamp(Number(data.get("qty")) || 1, 1, 9);
          const total = price * qty;
          const code = `RT27-DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
          if (successText) {
            successText.textContent =
              total === 0
                ? `${code}. Under 12s are free, so no pass is issued. Nothing was charged or stored.`
                : `${code}. ${qty} × ${tierLabel} · £${total}. No ticket was issued and no payment was taken.`;
          }
        }

        if (name === "join") {
          const fullName = String(data.get("name") || "").trim();
          const firstName = fullName.split(" ")[0] || "friend";
          const chapter = String(data.get("chapter") || "");
          if (successText) {
            successText.textContent = `Thanks, ${firstName}. Your demo chapter is ${chapter}. No details were sent or stored.`;
          }
        }

        if (name === "participate") {
          const mode = String(data.get("mode") || "volunteer");
          const labels = {
            volunteer: "volunteer",
            stall: "stall",
            affiliate: "association",
            partner: "partnership",
          };
          const fullName = String(data.get("name") || "").trim();
          const firstName = fullName.split(" ")[0] || "friend";
          if (successText) {
            successText.textContent = `Thanks, ${firstName}. Your demo ${labels[mode] || "get involved"} enquiry was noted. Nothing was sent, and no one will reply.`;
          }
        }

        form.hidden = true;
        if (success) {
          success.hidden = false;
          if (actionDialog) actionDialog.scrollTop = 0;
          const heading = $("h3", success);
          if (heading) {
            heading.setAttribute("tabindex", "-1");
            heading.focus({ preventScroll: true });
          }
          success.scrollIntoView({ block: "nearest", behavior: reducedMotion.matches ? "auto" : "smooth" });
        }
      });
    });
  }

  /* Glossary -------------------------------------------------------------- */
  const glossPop = $("#glossary-pop");
  const glossTerm = $("[data-gloss-term]", glossPop || document);
  const glossDef = $("[data-gloss-def]", glossPop || document);
  const glossClose = $("[data-gloss-close]", glossPop || document);
  let activeGloss = null;
  let glossOpenedAt = 0;

  function openGloss(button) {
    if (!glossPop) return;
    activeGloss = button;
    glossOpenedAt = Date.now();
    if (glossTerm) glossTerm.textContent = button.dataset.term || "";
    if (glossDef) glossDef.textContent = button.dataset.def || "";
    if (typeof glossPop.showPopover === "function") {
      if (!glossPop.matches(":popover-open")) glossPop.showPopover();
    } else {
      glossPop.classList.add("is-open");
    }
    glossPop.style.visibility = "hidden";
    const rect = button.getBoundingClientRect();
    const popRect = glossPop.getBoundingClientRect();
    const width = Math.min(300, window.innerWidth - 24);
    glossPop.style.left = `${clamp(rect.left, 12, window.innerWidth - width - 12)}px`;
    let top = rect.bottom + 8;
    if (top + popRect.height > window.innerHeight - 12) {
      top = rect.top - popRect.height - 8;
    }
    glossPop.style.top = `${Math.max(12, top)}px`;
    glossPop.style.visibility = "visible";
    glossPop.focus({ preventScroll: true });
  }

  function closeGloss() {
    if (!glossPop) return;
    const trigger = activeGloss;
    if (typeof glossPop.hidePopover === "function") {
      if (glossPop.matches(":popover-open")) glossPop.hidePopover();
    }
    glossPop.classList.remove("is-open");
    activeGloss = null;
    if (trigger) trigger.focus({ preventScroll: true });
  }

  $$(".gloss").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      openGloss(button);
    });
  });
  if (glossClose) glossClose.addEventListener("click", closeGloss);
  document.addEventListener("click", (event) => {
    if (!activeGloss) return;
    if (event.target.closest(".gloss") || event.target.closest("#glossary-pop")) return;
    closeGloss();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && activeGloss) closeGloss();
  });
  window.addEventListener("scroll", () => {
    if (activeGloss && Date.now() - glossOpenedAt > 300) closeGloss();
  }, { passive: true });
  window.addEventListener("resize", () => { if (activeGloss) closeGloss(); });

  /* Demo newsletter -------------------------------------------------------- */
  $$("[data-demo-newsletter]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const data = new FormData(form);
      const firstName = String(data.get("name") || "").trim().split(" ")[0] || "friend";
      const status = $(".newsletter__status", form);
      if (status) {
        status.textContent = `Thank you, ${firstName}. This is a demo — nothing was sent or stored.`;
      }
      form.reset();
      form.classList.add("is-sent");
    });
  });

  /* Photo viewer ---------------------------------------------------------- */
  const photoDialog = $("#photo-dialog");
  const photoDialogImage = $(".photo-dialog__image", photoDialog || document);
  const photoDialogCaption = $(".photo-dialog__caption", photoDialog || document);
  const photoClose = $("[data-photo-close]", photoDialog || document);
  let activePhoto = null;

  function openPhoto(button) {
    if (!photoDialog || !photoDialogImage) return;
    const image = $("img", button);
    if (!image) return;
    activePhoto = button;
    photoDialogImage.src = image.currentSrc || image.src;
    photoDialogImage.alt = image.alt || "";
    if (photoDialogCaption) photoDialogCaption.textContent = button.dataset.caption || image.alt || "";
    const rect = button.getBoundingClientRect();
    const targetMax = Math.min(window.innerWidth * 0.92, 1040);
    const maxImageHeight = window.innerHeight * 0.72;
    const sourceWidth = Number(image.getAttribute("width")) || image.naturalWidth || 4;
    const sourceHeight = Number(image.getAttribute("height")) || image.naturalHeight || 5;
    const aspect = sourceWidth / sourceHeight;
    let imageWidth = targetMax - 24;
    let imageHeight = imageWidth / aspect;
    if (imageHeight > maxImageHeight) {
      imageHeight = maxImageHeight;
      imageWidth = imageHeight * aspect;
    }
    const frameWidth = Math.min(targetMax, imageWidth + 24);
    const frame = $(".photo-dialog__frame", photoDialog);
    if (frame) frame.style.width = `${frameWidth}px`;
    photoDialog.style.setProperty("--photo-dx", `${(rect.left + rect.width / 2) - window.innerWidth / 2}px`);
    photoDialog.style.setProperty("--photo-dy", `${(rect.top + rect.height / 2) - window.innerHeight / 2}px`);
    photoDialog.style.setProperty("--photo-scale", `${Math.max(0.3, Math.min(1, rect.width / frameWidth))}`);
    photoDialog.showModal();
    if (frame) frame.scrollTop = 0;
    if (photoClose) photoClose.focus({ preventScroll: true });
  }

  $$("[data-photo]").forEach((button) => {
    button.addEventListener("click", () => openPhoto(button));
  });

  if (photoDialog) {
    enableLightDismiss(photoDialog);
    if (photoClose) photoClose.addEventListener("click", () => photoDialog.close());
    photoDialog.addEventListener("close", () => {
      const trigger = activePhoto;
      activePhoto = null;
      if (trigger && typeof trigger.focus === "function") {
        trigger.focus({ preventScroll: true });
      }
    });
  }

  /* Demo links ------------------------------------------------------------ */
  $$("[data-demo-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const label = link.dataset.demoLink;
      announce(`Demo link: ${label} is fictional. This site does not leave the demo.`);
    });
  });

  /* Make sure the festival plan dialog also light dismisses ----------------- */
  enableLightDismiss(planDialog);
})();
