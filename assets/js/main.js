/* ТЕМА — общий скрипт: шапка, подвал, каталог, проекты, формы, модальное окно */
(function () {
  var S = window.SITE;
  var ROOT = document.body.getAttribute("data-root") || "";
  var PAGE = document.body.getAttribute("data-page") || "";
  var WA = "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(S.waText);

  var ICON = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14"/><path d="m3 6 9 7 9-7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
    clip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"/></svg>',
    boiler: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><rect x="14" y="10" width="36" height="44"/><path d="M22 54v4M42 54v4M14 22h36"/><circle cx="32" cy="38" r="8"/><path d="M32 33c-2 3 2 4 0 7M20 16h6M38 16h6"/></svg>',
    bmk: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 52V26h40v26zM46 32h12v20H46M14 26V12h6v14"/><path d="M12 36h8v8h-8zM26 36h8v8h-8zM2 52h60"/></svg>',
    pump: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><circle cx="26" cy="34" r="14"/><circle cx="26" cy="34" r="4"/><path d="M40 28h16v12H40M26 20V8h-8M10 54h32M18 48l-4 6M34 48l4 6"/></svg>',
    fan: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="6" width="52" height="52"/><circle cx="32" cy="32" r="18"/><path d="M32 32c0-8 6-12 10-10s-2 10-10 10zm0 0c8 0 12 6 10 10s-10-2-10-10zm0 0c0 8-6 12-10 10s2-10 10-10zm0 0c-8 0-12-6-10-10s10 2 10 10z"/></svg>',
    fire: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><path d="M32 6c4 10 16 16 16 32a16 16 0 0 1-32 0c0-8 4-12 6-16 2 6 6 8 6 8 0-10 4-18 4-24z"/><path d="M32 54a6 6 0 0 1-6-6c0-5 6-8 6-12 2 4 6 7 6 12a6 6 0 0 1-6 6z"/></svg>',
    factory: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 56V30l14 8v-8l14 8v-8l14 8V10h10v46zM2 56h60"/><path d="M14 46h6M28 46h6M42 46h6"/></svg>',
    truck: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 16h34v30H4zM38 26h12l10 10v10H38"/><circle cx="16" cy="48" r="5"/><circle cx="48" cy="48" r="5"/></svg>',
    target: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><circle cx="32" cy="32" r="24"/><circle cx="32" cy="32" r="14"/><circle cx="32" cy="32" r="4"/><path d="M32 2v12M32 50v12M2 32h12M50 32h12"/></svg>',
    wrench: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><path d="M40 6a14 14 0 0 0-13 19L6 46l12 12 21-21A14 14 0 0 0 58 24l-8 8-10-2-2-10 8-8a14 14 0 0 0-6-6z"/></svg>',
    gauge: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 44a24 24 0 1 1 48 0"/><path d="M32 44l12-14M14 44h-6M56 44h-6M32 20v-6M16 28l-4-4M48 28l4-4"/><circle cx="32" cy="44" r="4"/></svg>',
    shield: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><path d="M32 4 8 12v18c0 16 10 26 24 30 14-4 24-14 24-30V12z"/><path d="m22 32 7 7 13-14"/></svg>',
    gear: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><circle cx="32" cy="32" r="9"/><path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6"/><circle cx="32" cy="32" r="20"/></svg>',
    map: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 14l18-8 20 8 18-8v44l-18 8-20-8-18 8zM22 6v44M42 14v44"/></svg>',
    leaf: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 54C10 24 30 10 56 8c0 28-16 44-42 44"/><path d="M10 54 34 30"/></svg>',
    handshake: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 22l10-6 12 4 8-4 10 2 20 4M2 22v18l8 2 14 14c2 2 5 2 6 0l14-14 18-4V24"/><path d="M24 20 14 32c2 3 6 3 8 0l6-6 10 10"/></svg>',
    photo: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="12" width="56" height="42"/><circle cx="22" cy="28" r="6"/><path d="M4 48 22 36l10 8 12-14 16 16"/></svg>'
  };
  window.ICON = ICON;
  var CAT_ICON = { kotly: "boiler", bmk: "bmk", nasosy: "pump", vent: "fan", pozhar: "fire" };

  function u(path) { return ROOT + path; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ph(img, icon, note) {
    var inner = img ? '<img src="' + u(img) + '" alt="" loading="lazy">' : ICON[icon || "photo"] + (note ? '<span class="ph-note">' + note + "</span>" : "");
    return inner;
  }

  /* ---------- Шапка ---------- */
  var links = [
    ["", "Главная", "home"], ["o-kompanii/", "О компании", "about"], ["produkciya/", "Продукция", "products"],
    ["uslugi/", "Услуги", "services"], ["proekty/", "Проекты", "projects"], ["kontakty/", "Контакты", "contacts"]
  ];
  var nav = links.map(function (l) {
    return '<a href="' + u(l[0]) + '"' + (PAGE === l[2] ? ' class="active"' : "") + ">" + l[1] + "</a>";
  }).join("");
  var header = document.getElementById("header");
  if (header) {
    header.className = "header";
    header.innerHTML = '<div class="wrap"><a class="logo" href="' + u("") + '" aria-label="ТЕМА — на главную"><img src="' + u("assets/img/logo.svg") + '" alt="ТЕМА — промышленное отопление" width="195" height="52"></a>' +
      '<nav class="nav" id="nav">' + nav + '<a class="nav-phone" href="tel:' + S.phoneRaw + '">' + S.phone + "</a></nav>" +
      '<a class="header-phone" href="tel:' + S.phoneRaw + '"><small>Работаем по всему Казахстану</small>' + S.phone + "</a>" +
      '<button class="burger" id="burger" aria-label="Меню"><span></span><span></span><span></span></button></div>';
    var burger = document.getElementById("burger"), navEl = document.getElementById("nav");
    burger.addEventListener("click", function () {
      navEl.classList.toggle("open"); burger.classList.toggle("x"); document.body.classList.toggle("menu-open", navEl.classList.contains("open"));
      document.body.style.overflow = navEl.classList.contains("open") ? "hidden" : "";
    });
  }

  /* ---------- Подвал ---------- */
  var footer = document.getElementById("footer");
  if (footer) {
    footer.className = "footer";
    footer.innerHTML = '<div class="wrap"><div class="footer-grid">' +
      '<div><a class="logo" href="' + u("") + '"><img src="' + u("assets/img/logo.svg") + '" alt="ТЕМА — промышленное отопление" loading="lazy"></a><p>Производство, поставка и монтаж промышленного отопительного оборудования по всему Казахстану.</p></div>' +
      "<div><h4>Разделы</h4><ul>" + links.map(function (l) { return '<li><a href="' + u(l[0]) + '">' + l[1] + "</a></li>"; }).join("") + "</ul></div>" +
      "<div><h4>Оборудование</h4><ul>" + window.CATEGORIES.map(function (c) { return '<li><a href="' + u("produkciya/#" + c.id) + '">' + c.name + "</a></li>"; }).join("") + "</ul></div>" +
      '<div><h4>Контакты</h4><ul><li><a href="tel:' + S.phoneRaw + '">' + S.phone + '</a></li><li><a href="mailto:' + S.email + '">' + S.email + '</a></li><li><a href="' + WA + '" target="_blank" rel="noopener">Написать в WhatsApp</a></li><li>Весь Казахстан</li></ul></div>' +
      '</div><div class="footer-bottom"><span>© ' + new Date().getFullYear() + " ТЕМА. Промышленное отопление.</span><span>Цены — по индивидуальному расчёту</span></div></div>";
  }

  /* ---------- Плавающая кнопка WhatsApp ---------- */
  var wa = document.createElement("a");
  wa.className = "wa-float"; wa.href = WA; wa.target = "_blank"; wa.rel = "noopener"; wa.setAttribute("aria-label", "Написать в WhatsApp");
  wa.innerHTML = ICON.wa; document.body.appendChild(wa);

  /* ---------- Подстановка контактов ---------- */
  document.querySelectorAll("[data-phone]").forEach(function (a) { a.href = "tel:" + S.phoneRaw; if (!a.textContent.trim()) a.textContent = S.phone; });
  document.querySelectorAll("[data-email]").forEach(function (a) { a.href = "mailto:" + S.email; if (!a.textContent.trim()) a.textContent = S.email; });
  document.querySelectorAll("[data-wa]").forEach(function (a) { a.href = WA; a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll("[data-icon]").forEach(function (el) { el.innerHTML = ICON[el.getAttribute("data-icon")] || ""; });

  /* ---------- Модальное окно «Запросить стоимость» ---------- */
  var modal = document.createElement("div");
  modal.className = "modal"; modal.id = "modal";
  modal.innerHTML = '<div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="m-title"><button class="modal-close" aria-label="Закрыть">×</button>' +
    '<h3 id="m-title">Запросить стоимость</h3><p id="m-text">Стоимость рассчитывается индивидуально под ваш объект. Позвоните или напишите нам — ответим в течение рабочего дня.</p>' +
    '<a class="modal-phone" href="tel:' + S.phoneRaw + '">' + S.phone + "</a>" +
    '<a class="btn" href="tel:' + S.phoneRaw + '">' + ICON.phone + "Позвонить</a>" +
    '<a class="btn btn-wa" id="m-wa" href="' + WA + '" target="_blank" rel="noopener">' + ICON.wa + "Написать в WhatsApp</a>" +
    '<a class="btn btn-ghost" style="color:var(--text);border-color:#cfd5d8" href="' + u("kontakty/#form") + '">Отправить заявку с файлом</a></div>';
  document.body.appendChild(modal);
  function openModal(item) {
    document.getElementById("m-text").textContent = item
      ? "«" + item + "» — стоимость рассчитывается индивидуально под ваш объект. Позвоните или напишите нам."
      : "Стоимость рассчитывается индивидуально под ваш объект. Позвоните или напишите нам — ответим в течение рабочего дня.";
    var text = item ? "Здравствуйте! Хочу узнать стоимость: " + item : S.waText;
    document.getElementById("m-wa").href = "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(text);
    modal.classList.add("open");
  }
  modal.addEventListener("click", function (e) { if (e.target === modal || e.target.classList.contains("modal-close")) modal.classList.remove("open"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") modal.classList.remove("open"); });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-price]");
    if (b) { e.preventDefault(); openModal(b.getAttribute("data-price")); }
  });

  /* ---------- Каталог ---------- */
  function productCard(p) {
    var cat = window.CATEGORIES.filter(function (c) { return c.id === p.cat; })[0];
    var specs = Object.keys(p.specs).map(function (k) { return "<div><dt>" + esc(k) + "</dt><dd>" + esc(p.specs[k]) + "</dd></div>"; }).join("");
    return '<article class="prod rv" data-cat="' + p.cat + '" id="' + p.id + '">' +
      '<div class="ph">' + ph(p.img, CAT_ICON[p.cat], p.img ? "" : "Фото оборудования") + '<span class="prod-cat">' + esc(cat ? cat.name : "") + "</span></div>" +
      '<div class="prod-body"><h3>' + esc(p.name) + "</h3><p>" + esc(p.desc) + '</p><dl class="specs">' + specs + "</dl>" +
      "<details><summary>Область применения</summary><ul>" + p.use.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></details>" +
      "<details><summary>Возможные комплектации</summary><ul>" + p.options.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></details>" +
      '<div class="prod-actions"><button class="btn btn-sm" data-price="' + esc(p.name) + '">Запросить стоимость</button></div></div></article>';
  }
  var catalogEl = document.getElementById("catalog");
  if (catalogEl) {
    var limit = parseInt(catalogEl.getAttribute("data-limit") || "0", 10);
    var items = limit ? window.CATALOG.slice(0, limit) : window.CATALOG;
    catalogEl.innerHTML = items.map(productCard).join("");
    var filters = document.getElementById("filters");
    if (filters) {
      filters.innerHTML = '<button class="on" data-f="all">Все</button>' + window.CATEGORIES.map(function (c) { return '<button data-f="' + c.id + '">' + c.name + "</button>"; }).join("");
      var apply = function (f) {
        filters.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-f") === f); });
        catalogEl.querySelectorAll(".prod").forEach(function (c) { c.style.display = f === "all" || c.getAttribute("data-cat") === f ? "" : "none"; });
      };
      filters.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) apply(b.getAttribute("data-f")); });
      var h = location.hash.slice(1);
      if (h && window.CATEGORIES.some(function (c) { return c.id === h; })) apply(h);
    }
  }

  /* ---------- Проекты ---------- */
  var projEl = document.getElementById("projects");
  if (projEl) {
    var compact = projEl.hasAttribute("data-compact");
    projEl.innerHTML = window.PROJECTS.map(function (p) {
      var main = ph(p.imgs[0], "factory", p.imgs[0] ? "" : "Фото объекта");
      var soon = p.imgs.length ? "" : '<span class="soon">Фото проекта будут добавлены</span>';
      if (compact) {
        return '<article class="proj-card rv"><div class="ph">' + main + '</div><div class="proj-body"><div class="proj-type">' + esc(p.type) + "</div><h3>" + esc(p.title) + '</h3><p style="color:var(--muted);font-size:15px">' + esc(p.task) + "</p>" + soon + "</div></article>";
      }
      var thumbs = [1, 2, 3].map(function (i) { return '<div class="ph">' + ph(p.imgs[i], "photo") + "</div>"; }).join("");
      return '<article class="proj rv"><div class="ph">' + main + '</div><div class="proj-body"><div class="proj-type">' + esc(p.type) + "</div><h3>" + esc(p.title) + "</h3>" +
        "<dl><div><dt>Задача</dt><dd>" + esc(p.task) + "</dd></div><div><dt>Выполненные работы</dt><dd>" + esc(p.works) + "</dd></div><div><dt>Оборудование</dt><dd>" + esc(p.equipment) + "</dd></div></dl>" +
        '<div class="proj-thumbs">' + thumbs + "</div>" + soon + "</div></article>";
    }).join("");
  }

  /* ---------- Формы ---------- */
  var SERVICES = ["Подбор оборудования", "Изготовление оборудования", "Поставка оборудования", "Монтаж и установка", "Пусконаладочные работы", "Техническое обслуживание", "Другое"];
  document.querySelectorAll("[data-form-slot]").forEach(function (slot) {
    slot.innerHTML = '<form class="form lead-form">' +
      "<h3>" + (slot.getAttribute("data-title") || "Оставить заявку") + "</h3><p>Перезвоним, уточним задачу и подготовим расчёт стоимости.</p>" +
      '<div class="row2"><div class="field"><label for="f-name">Имя</label><input id="f-name" name="Имя" required autocomplete="name" placeholder="Как к вам обращаться"></div>' +
      '<div class="field"><label for="f-phone">Телефон</label><input id="f-phone" name="Телефон" type="tel" required autocomplete="tel" placeholder="+7 ___ ___ __ __" pattern="[0-9+()\\-\\s]{10,}"></div></div>' +
      '<div class="row2"><div class="field"><label for="f-company">Компания</label><input id="f-company" name="Компания" autocomplete="organization" placeholder="Необязательно"></div>' +
      '<div class="field"><label for="f-email">E-mail</label><input id="f-email" name="email" type="email" autocomplete="email" placeholder="Необязательно"></div></div>' +
      '<div class="field"><label for="f-svc">Что требуется</label><select id="f-svc" name="Услуга">' + SERVICES.map(function (s) { return "<option>" + s + "</option>"; }).join("") + "</select></div>" +
      '<div class="field"><label for="f-msg">Описание объекта</label><textarea id="f-msg" name="Сообщение" placeholder="Тип объекта, площадь, город, требуемая мощность"></textarea></div>' +
      '<label class="file">' + ICON.clip + '<span class="file-name">Прикрепить чертёж, ТЗ или спецификацию (до 10 МБ)</span><input type="file" name="attachment" accept=".pdf,.doc,.docx,.xls,.xlsx,.dwg,.dxf,.jpg,.jpeg,.png,.zip,.rar"></label>' +
      '<p class="agree">Нажимая кнопку, вы соглашаетесь на обработку персональных данных.</p>' +
      '<div class="form-btns"><button class="btn" type="submit">' + ICON.mail + 'На почту</button>' +
      '<button class="btn btn-wa" type="button" data-wa-send>' + ICON.wa + 'В WhatsApp</button></div>' +
      '<p class="agree" style="margin:12px 0 0">Файл прикрепляется только при отправке на почту. В WhatsApp его можно добавить в чат после отправки.</p></form>';
  });
  document.querySelectorAll("form.lead-form").forEach(function (f) {
    f.action = S.formEndpoint;
    f.method = "POST";
    f.enctype = "multipart/form-data";
    var next = new URL(u("spasibo/"), location.href).href;
    var hidden = { _next: next, _subject: "Новая заявка с сайта ТЕМА", _template: "table", _captcha: "false" };
    Object.keys(hidden).forEach(function (k) {
      var i = document.createElement("input"); i.type = "hidden"; i.name = k; i.value = hidden[k]; f.appendChild(i);
    });
    var hp = document.createElement("input"); hp.type = "text"; hp.name = "_honey"; hp.style.display = "none"; hp.tabIndex = -1; hp.autocomplete = "off"; f.appendChild(hp);
    var page = document.createElement("input"); page.type = "hidden"; page.name = "Страница"; page.value = document.title; f.appendChild(page);
    var file = f.querySelector('input[type="file"]');
    if (file) {
      file.addEventListener("change", function () {
        var t = f.querySelector(".file-name"), fl = file.files[0];
        if (fl && fl.size > 10 * 1024 * 1024) { alert("Файл больше 10 МБ. Пожалуйста, выберите файл меньшего размера или отправьте его в WhatsApp."); file.value = ""; t.textContent = "Прикрепить чертёж, ТЗ или спецификацию (до 10 МБ)"; return; }
        t.textContent = fl ? fl.name : "Прикрепить чертёж, ТЗ или спецификацию (до 10 МБ)";
      });
    }
    var phone = f.querySelector('input[type="tel"]');
    if (phone) phone.addEventListener("focus", function () { if (!phone.value) phone.value = "+7 "; });
    var waBtn = f.querySelector("[data-wa-send]");
    if (waBtn) waBtn.addEventListener("click", function () {
      var name = f.querySelector('[name="Имя"]'), tel = f.querySelector('[name="Телефон"]');
      if (!name.reportValidity() || !tel.reportValidity()) return;
      var val = function (n) { var el = f.querySelector('[name="' + n + '"]'); return el && el.value.trim(); };
      var lines = ["Здравствуйте! Заявка с сайта ТЕМА", "Имя: " + val("Имя"), "Телефон: " + val("Телефон")];
      if (val("Компания")) lines.push("Компания: " + val("Компания"));
      if (val("email")) lines.push("E-mail: " + val("email"));
      lines.push("Что требуется: " + val("Услуга"));
      if (val("Сообщение")) lines.push("Объект: " + val("Сообщение"));
      window.open("https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
    f.addEventListener("submit", function () {
      var b = f.querySelector('button[type="submit"]'); if (b) { b.disabled = true; b.textContent = "Отправляем…"; }
    });
  });
  // Предвыбор услуги по ссылке ?service=
  var sp = new URLSearchParams(location.search).get("service");
  if (sp) { var sel = document.querySelector('select[name="Услуга"]'); if (sel) sel.value = sp; }

  /* ---------- Анимация появления ---------- */
  var rv = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add("in"); });
})();
