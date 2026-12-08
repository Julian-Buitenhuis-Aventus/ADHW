// ===== The Urban Barber – testwebsite =====
// Openingstijden: maandag t/m zaterdag 10:00 – 20:00, zondag gesloten.
const OPEN_HOUR = 10;
const CLOSE_HOUR = 20;
const SLOT_MINUTES = 30;

const pad = (n) => String(n).padStart(2, "0");
const isOpenDay = (date) => date.getDay() !== 0; // 0 = zondag

document.getElementById("year").textContent = new Date().getFullYear();

// ===== Mobiel menu =====
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");
toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Menu sluiten" : "Menu openen");
});
nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
    })
);

// ===== Nu open / gesloten =====
(function showOpenStatus() {
    const now = new Date();
    const row = document.querySelector(`.hours tr[data-day="${now.getDay()}"]`);
    if (row) row.classList.add("today");

    const status = document.getElementById("open-status");
    const hour = now.getHours() + now.getMinutes() / 60;
    const open = isOpenDay(now) && hour >= OPEN_HOUR && hour < CLOSE_HOUR;
    status.textContent = open ? `Nu geopend, tot ${CLOSE_HOUR}:00` : "Nu gesloten";
    status.classList.add(open ? "is-open" : "is-closed");
})();

// ===== Modal =====
const modal = document.getElementById("modal");
function showModal(title, html) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = html;
    modal.hidden = false;
    document.getElementById("modal-close").focus();
}
function closeModal() { modal.hidden = true; }
document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

// ===== Lightbox galerij =====
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");
document.querySelectorAll(".gallery__item").forEach((item) =>
    item.addEventListener("click", () => {
        const img = item.querySelector("img");
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.hidden = false;
    })
);
lightbox.addEventListener("click", (e) => { if (e.target !== lightboxImg) lightbox.hidden = true; });

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeModal(); lightbox.hidden = true; }
});

// ===== Formulier hulpjes =====
const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function checkRequired(form) {
    let ok = true;
    form.querySelectorAll("[required]").forEach((el) => {
        const bad = !el.value.trim() || (el.type === "email" && !validEmail(el.value.trim()));
        el.classList.toggle("invalid", bad);
        if (bad) ok = false;
    });
    return ok;
}
document.querySelectorAll(".form input, .form select, .form textarea").forEach((el) =>
    el.addEventListener("input", () => el.classList.remove("invalid"))
);

// ===== Afspraak maken =====
const dateInput = document.getElementById("b-date");
const timeSelect = document.getElementById("b-time");

function toISODate(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
const today = new Date();
dateInput.min = toISODate(today);
const maxDate = new Date(); maxDate.setDate(maxDate.getDate() + 60);
dateInput.max = toISODate(maxDate);

function fillTimes() {
    timeSelect.innerHTML = "";
    const errorEl = document.getElementById("booking-error");
    errorEl.textContent = "";
    if (!dateInput.value) {
        timeSelect.add(new Option("Kies eerst een datum", ""));
        return;
    }
    const chosen = new Date(dateInput.value + "T00:00");
    if (!isOpenDay(chosen)) {
        timeSelect.add(new Option("Gesloten op zondag", ""));
        errorEl.textContent = "Op zondag zijn we gesloten. Kies een dag van maandag t/m zaterdag.";
        return;
    }
    const now = new Date();
    const isToday = toISODate(chosen) === toISODate(now);
    timeSelect.add(new Option("Kies een tijd", ""));
    let count = 0;
    for (let m = OPEN_HOUR * 60; m < CLOSE_HOUR * 60; m += SLOT_MINUTES) {
        if (isToday && m <= now.getHours() * 60 + now.getMinutes()) continue;
        const label = `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
        timeSelect.add(new Option(label, label));
        count++;
    }
    if (count === 0) {
        timeSelect.innerHTML = "";
        timeSelect.add(new Option("Geen tijden meer vandaag", ""));
    }
}
dateInput.addEventListener("change", fillTimes);

document.getElementById("booking-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    const errorEl = document.getElementById("booking-error");
    if (!checkRequired(form)) {
        errorEl.textContent = "Vul alle verplichte velden in (met een geldig e-mailadres).";
        return;
    }
    const chosen = new Date(dateInput.value + "T00:00");
    if (!isOpenDay(chosen)) {
        errorEl.textContent = "Op zondag zijn we gesloten. Kies een andere dag.";
        return;
    }
    errorEl.textContent = "";

    const data = Object.fromEntries(new FormData(form));
    const dateText = chosen.toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    showModal("Afspraak bevestigd", `
        <p>Bedankt ${escapeHtml(data.name)}! We zien je graag in de zaak.</p>
        <dl>
            <dt>Behandeling</dt><dd>${escapeHtml(data.service)}</dd>
            <dt>Datum</dt><dd>${escapeHtml(dateText)}</dd>
            <dt>Tijd</dt><dd>${escapeHtml(data.time)}</dd>
            <dt>Adres</dt><dd>Laan van Mensenrechten 500</dd>
        </dl>
        <p class="note">Testwebsite: er is nog geen echte boeking gemaakt en er wordt geen e-mail verstuurd.</p>
    `);
    form.reset();
    fillTimes();
});

// ===== Contactformulier =====
document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    const errorEl = document.getElementById("contact-error");
    if (!checkRequired(form)) {
        errorEl.textContent = "Vul je naam, een geldig e-mailadres en je bericht in.";
        return;
    }
    errorEl.textContent = "";
    const name = form.querySelector("#c-name").value.trim();
    showModal("Bericht verstuurd", `
        <p>Bedankt ${escapeHtml(name)}, we hebben je vraag ontvangen en reageren zo snel mogelijk.</p>
        <p class="note">Testwebsite: het bericht wordt nog nergens naartoe gestuurd.</p>
    `);
    form.reset();
});
