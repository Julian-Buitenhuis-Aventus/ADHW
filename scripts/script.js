// =========================================================
// The Urban Barber – website-template
// Eén script voor alle pagina's. Elk onderdeel controleert
// eerst of het element op de pagina bestaat.
// =========================================================

// Openingstijden: maandag t/m zaterdag 10:00 – 20:00, zondag gesloten
const OPEN_HOUR = 10;
const CLOSE_HOUR = 20;

// ---------- Jaartal in de footer ----------
document.querySelectorAll(".year").forEach((el) => {
    el.textContent = new Date().getFullYear();
});

// ---------- Mobiel menu (hamburger) ----------
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");

if (toggle && nav) {
    toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open);
        toggle.setAttribute("aria-label", open ? "Menu sluiten" : "Menu openen");
    });
}

// ---------- Nu open / gesloten ----------
const status = document.querySelector(".open-status");
if (status) {
    const now = new Date();
    const day = now.getDay(); // 0 = zondag
    const hour = now.getHours() + now.getMinutes() / 60;
    const open = day !== 0 && hour >= OPEN_HOUR && hour < CLOSE_HOUR;

    status.textContent = open ? `Nu geopend, tot ${CLOSE_HOUR}:00` : "Nu gesloten";
    status.classList.add(open ? "is-open" : "is-closed");

    // Markeer de regel van vandaag in de tabel
    document.querySelectorAll(".hours tr").forEach((row) => {
        const days = row.dataset.days || "";
        const today = days === String(day) || (days === "1-6" && day >= 1 && day <= 6);
        row.classList.toggle("today", today);
    });
}

// ---------- Lightbox voor de galerij ----------
const items = document.querySelectorAll(".gallery__item");
if (items.length) {
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.hidden = true;
    lightbox.innerHTML = '<button class="lightbox__close" aria-label="Sluiten">&times;</button><img src="" alt="">';
    document.body.append(lightbox);
    const bigImg = lightbox.querySelector("img");

    items.forEach((item) => {
        item.tabIndex = 0;
        const openItem = () => {
            const img = item.querySelector("img");
            bigImg.src = img.src;
            bigImg.alt = img.alt;
            lightbox.hidden = false;
            lightbox.querySelector("button").focus();
        };
        item.addEventListener("click", openItem);
        item.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openItem(); }
        });
    });

    lightbox.addEventListener("click", (e) => {
        if (e.target !== bigImg) lightbox.hidden = true;
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") lightbox.hidden = true;
    });
}

// ---------- Formulieren ----------
const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

document.querySelectorAll("form.form").forEach((form) => {
    const msg = form.querySelector(".form__msg");

    form.addEventListener("input", (e) => e.target.classList.remove("invalid"));

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let ok = true;

        form.querySelectorAll("[required]").forEach((el) => {
            const value = el.value.trim();
            const bad = !value || (el.type === "email" && !validEmail(value));
            el.classList.toggle("invalid", bad);
            if (bad) ok = false;
        });

        msg.classList.remove("is-error", "is-ok");
        if (!ok) {
            msg.textContent = "Vul alle velden in (met een geldig e-mailadres).";
            msg.classList.add("is-error");
            return;
        }

        // Template: het bericht wordt nog nergens naartoe gestuurd
        msg.textContent = "Bedankt! We nemen zo snel mogelijk contact met je op.";
        msg.classList.add("is-ok");
        form.reset();
    });
});
