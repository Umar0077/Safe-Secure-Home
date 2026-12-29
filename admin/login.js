(() => {
  // src/scripts/carousel.js
  document.addEventListener("DOMContentLoaded", () => {
    const hero = document.querySelector(".hero");
    if (!hero) return;
    const stories = hero.querySelectorAll(".story");
    const photos = hero.querySelectorAll(".hero-photos img");
    const form = hero.querySelector(".hero-form");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const interval = Number(hero.dataset.delay) || 3e3;
    let current = 0;
    let timer;
    let inView = true;
    let preload;
    function schedule() {
      clearTimeout(timer);
      clearTimeout(preload);
      if (!hero.isConnected || motion.matches || !inView || document.hidden || form.matches(":focus-within") || document.querySelector("dialog[open]")) return;
      preload = setTimeout(() => {
        const incoming = photos[(current + 1) % photos.length];
        incoming.classList.add("warm");
        incoming.decode().catch(() => {
        });
      }, Math.min(interval / 2, 1450));
      timer = setTimeout(advance, interval);
    }
    function advance() {
      const next = (current + 1) % photos.length;
      const nextPhoto = photos[next];
      if (!nextPhoto.complete || !nextPhoto.naturalWidth) {
        nextPhoto.classList.add("waiting");
        nextPhoto.addEventListener("load", () => nextPhoto.classList.remove("waiting"), { once: true });
      }
      photos.forEach((photo, i) => {
        photo.classList.remove("warm");
        photo.classList.toggle("previous", i === current);
        photo.classList.toggle("active", i === next);
        stories[i].classList.toggle("active", i === next);
        stories[i].setAttribute("aria-hidden", String(i !== next));
      });
      current = next;
      schedule();
    }
    motion.addEventListener("change", schedule);
    form.addEventListener("focusin", schedule);
    form.addEventListener("focusout", () => queueMicrotask(schedule));
    document.addEventListener("visibilitychange", schedule);
    document.querySelectorAll("dialog").forEach((dialog) => dialog.addEventListener("toggle", schedule));
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting !== inView) {
          inView = entry.isIntersecting;
          schedule();
        }
      }).observe(hero);
    }
    schedule();
  });

  // src/slides.mjs
  var slides = [
    ["home", "shield-check", "Home warranty coverage", "Home protection,", "made simple.", "Help cover the cost of unexpected repairs to the home systems and appliances you rely on every day."],
    ["kitchen", "house-plug", "Appliance coverage", "Your appliances,", "covered with care.", "Explore protection for the appliances that keep your household running, from the fridge to the dishwasher."],
    ["living", "thermometer-sun", "Heating & cooling", "A little more", "room to relax.", "See how a home warranty can help when your furnace or air conditioner breaks down."],
    ["laundry-room", "washing-machine", "Laundry coverage", "Laundry day,", "back on track.", "Explore washer and dryer coverage, from a drum that won\u2019t spin to a dryer that won\u2019t heat."],
    ["arrival", "wrench", "How it works", "When things break,", "know what\u2019s next.", "Learn what to expect from a service call, from reporting a breakdown to reviewing the repair options."],
    ["dusk", "house", "Coverage plans", "Your home,", "your choice.", "Compare sample plans for your home systems, kitchen appliances and laundry room."]
  ];

  // src/generated.mjs
  var symbols = { "activity": '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />\n</svg>', "arrow-left": '<path d="m12 19-7-7 7-7" />\n  <path d="M19 12H5" />\n</svg>', "arrow-right": '<path d="M5 12h14" />\n  <path d="m12 5 7 7-7 7" />\n</svg>', "arrow-up-right": '<path d="M7 7h10v10" />\n  <path d="M7 17 17 7" />\n</svg>', "book-open": '<path d="M12 5v16" />\n  <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />\n</svg>', "cable": '<path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />\n  <path d="M17 21v-2" />\n  <path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />\n  <path d="M21 21v-2" />\n  <path d="M3 5V3" />\n  <path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />\n  <path d="M7 5V3" />\n</svg>', "chart-no-axes-combined": '<path d="M12 16v5" />\n  <path d="M16 14.639V21" />\n  <path d="M20 10.656V21" />\n  <path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" />\n  <path d="M4 18.463V21" />\n  <path d="M8 14.656V21" />\n</svg>', "check": '<path d="M20 6 9 17l-5-5" />\n</svg>', "chevron-down": '<path d="m6 9 6 6 6-6" />\n</svg>', "chevron-right": '<path d="m9 18 6-6-6-6" />\n</svg>', "circle-alert": '<circle cx="12" cy="12" r="10" />\n  <line x1="12" x2="12" y1="8" y2="12" />\n  <line x1="12" x2="12.01" y1="16" y2="16" />\n</svg>', "circle-check": '<circle cx="12" cy="12" r="10" />\n  <path d="m16 9-5.5 5.5L8 12" />\n</svg>', "clock-3": '<circle cx="12" cy="12" r="10" />\n  <path d="M12 6v6h4" />\n</svg>', "columns-3": '<rect width="18" height="18" x="3" y="3" rx="2" />\n  <path d="M9 3v18" />\n  <path d="M15 3v18" />\n</svg>', "contact": '<path d="M16 2v2" />\n  <path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />\n  <path d="M8 2v2" />\n  <circle cx="12" cy="10" r="3" />\n  <rect x="3" y="3" width="18" height="18" rx="2" />\n</svg>', "cooking-pot": '<path d="M2 12h20" />\n  <path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />\n  <path d="m4 8 16-4" />\n  <path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8" />\n</svg>', "copy": '<rect width="14" height="14" x="8" y="8" rx="2" ry="2" />\n  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />\n</svg>', "database-backup": '<ellipse cx="12" cy="5" rx="9" ry="3" />\n  <path d="M3 12a9 3 0 0 0 5 2.69" />\n  <path d="M21 9.3V5" />\n  <path d="M3 5v14a9 3 0 0 0 6.47 2.88" />\n  <path d="M12 12v4h4" />\n  <path d="M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16" />\n</svg>', "download": '<path d="M12 15V3" />\n  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />\n  <path d="m7 10 5 5 5-5" />\n</svg>', "droplets": '<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05" />\n  <path d="M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />\n</svg>', "ellipsis": '<circle cx="12" cy="12" r="1" />\n  <circle cx="19" cy="12" r="1" />\n  <circle cx="5" cy="12" r="1" />\n</svg>', "external-link": '<path d="M15 3h6v6" />\n  <path d="M10 14 21 3" />\n  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />\n</svg>', "eye": '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />\n  <circle cx="12" cy="12" r="3" />\n</svg>', "eye-off": '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" />\n  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />\n  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />\n  <path d="m2 2 20 20" />\n</svg>', "file-check-2": '<path d="M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6" />\n  <path d="M14 2v5a1 1 0 0 0 1 1h5" />\n  <path d="m14 20 2 2 4-4" />\n</svg>', "file-pen-line": '<path d="M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z" />\n  <path d="M14.487 7.858A1 1 0 0 1 14 7V2" />\n  <path d="M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516" />\n  <path d="M8 18h1" />\n</svg>', "file-text": '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />\n  <path d="M14 2v5a1 1 0 0 0 1 1h5" />\n  <path d="M10 9H8" />\n  <path d="M16 13H8" />\n  <path d="M16 17H8" />\n</svg>', "files": '<path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" />\n  <path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z" />\n  <path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" />\n</svg>', "filter": '<path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" />\n</svg>', "flame": '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />\n</svg>', "folder-open": '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />\n</svg>', "globe": '<circle cx="12" cy="12" r="10" />\n  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />\n  <path d="M2 12h20" />\n</svg>', "grip-vertical": '<circle cx="9" cy="12" r="1" />\n  <circle cx="9" cy="5" r="1" />\n  <circle cx="9" cy="19" r="1" />\n  <circle cx="15" cy="12" r="1" />\n  <circle cx="15" cy="5" r="1" />\n  <circle cx="15" cy="19" r="1" />\n</svg>', "group": '<path d="M3 7V5c0-1.1.9-2 2-2h2" />\n  <path d="M17 3h2c1.1 0 2 .9 2 2v2" />\n  <path d="M21 17v2c0 1.1-.9 2-2 2h-2" />\n  <path d="M7 21H5c-1.1 0-2-.9-2-2v-2" />\n  <rect width="7" height="5" x="7" y="7" rx="1" />\n  <rect width="7" height="5" x="10" y="12" rx="1" />\n</svg>', "heading": '<path d="M18 20V4" />\n  <path d="M6 12h12" />\n  <path d="M6 20V4" />\n</svg>', "heart-pulse": '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />\n  <path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />\n</svg>', "heater": '<path d="M11 8c2-3-2-3 0-6" />\n  <path d="M15.5 8c2-3-2-3 0-6" />\n  <path d="M6 10h.01" />\n  <path d="M6 14h.01" />\n  <path d="M10 16v-4" />\n  <path d="M14 16v-4" />\n  <path d="M18 16v-4" />\n  <path d="M20 6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3" />\n  <path d="M5 20v2" />\n  <path d="M19 20v2" />\n</svg>', "home": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />\n  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />\n</svg>', "house": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />\n  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />\n</svg>', "house-plug": '<path d="M10 12V8.964" />\n  <path d="M14 12V8.964" />\n  <path d="M15 12a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1z" />\n  <path d="M8.5 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-2" />\n</svg>', "house-plus": '<path d="M12.35 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v2.35" />\n  <path d="M14.8 12.4a1 1 0 0 0-.8-.4h-4a1 1 0 0 0-1 1v8" />\n  <path d="M15 18h6" />\n  <path d="M18 15v6" />\n</svg>', "image": '<rect width="18" height="18" x="3" y="3" rx="2" ry="2" />\n  <circle cx="9" cy="9" r="2" />\n  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />\n</svg>', "images": '<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" />\n  <path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" />\n  <circle cx="13" cy="7" r="1" fill="currentColor" />\n  <rect x="8" y="2" width="14" height="14" rx="2" />\n</svg>', "inbox": '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />\n  <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />\n</svg>', "layers": '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />\n  <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />\n  <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />\n</svg>', "layout-dashboard": '<rect width="7" height="9" x="3" y="3" rx="1" />\n  <rect width="7" height="5" x="14" y="3" rx="1" />\n  <rect width="7" height="9" x="14" y="12" rx="1" />\n  <rect width="7" height="5" x="3" y="16" rx="1" />\n</svg>', "library": '<path d="m16 6 4 14" />\n  <path d="M12 6v14" />\n  <path d="M8 8v12" />\n  <path d="M4 4v16" />\n</svg>', "link": '<path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />\n  <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />\n  <path d="m9 15 6-6" />\n</svg>', "list": '<path d="M3 5h.01" />\n  <path d="M3 12h.01" />\n  <path d="M3 19h.01" />\n  <path d="M8 5h13" />\n  <path d="M8 12h13" />\n  <path d="M8 19h13" />\n</svg>', "list-checks": '<path d="M13 5h8" />\n  <path d="M13 12h8" />\n  <path d="M13 19h8" />\n  <path d="m3 17 2 2 4-4" />\n  <path d="m3 7 2 2 4-4" />\n</svg>', "list-filter": '<path d="M2 5h20" />\n  <path d="M6 12h12" />\n  <path d="M9 19h6" />\n</svg>', "lock-keyhole": '<circle cx="12" cy="16" r="1" />\n  <rect x="3" y="10" width="18" height="12" rx="2" />\n  <path d="M7 10V7a5 5 0 0 1 10 0v3" />\n</svg>', "log-out": '<path d="m16 17 5-5-5-5" />\n  <path d="M21 12H9" />\n  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />\n</svg>', "mail": '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />\n  <rect x="2" y="4" width="20" height="16" rx="2" />\n</svg>', "menu": '<path d="M4 5h16" />\n  <path d="M4 12h16" />\n  <path d="M4 19h16" />\n</svg>', "microwave": '<rect width="20" height="15" x="2" y="4" rx="2" />\n  <rect width="8" height="7" x="6" y="8" rx="1" />\n  <path d="M18 8v7" />\n  <path d="M6 19v2" />\n  <path d="M18 19v2" />\n</svg>', "minus": '<path d="M5 12h14" />\n</svg>', "monitor": '<rect width="20" height="14" x="2" y="3" rx="2" />\n  <line x1="8" x2="16" y1="21" y2="21" />\n  <line x1="12" x2="12" y1="17" y2="21" />\n</svg>', "move-down": '<path d="m8 18 4 4 4-4" />\n  <path d="M12 2v20" />\n</svg>', "move-up": '<path d="m8 6 4-4 4 4" />\n  <path d="M12 2v20" />\n</svg>', "newspaper": '<path d="M15 18h-5" />\n  <path d="M18 14h-8" />\n  <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2" />\n  <rect width="8" height="4" x="10" y="6" rx="1" />\n</svg>', "option": '<path d="M14 3h7" />\n  <path d="M3 3h5.28a1 1 0 0 1 .948.684l5.544 16.632a1 1 0 0 0 .949.684H21" />\n</svg>', "palette": '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />\n  <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />\n  <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />\n  <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />\n  <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />\n</svg>', "panel-left": '<rect width="18" height="18" x="3" y="3" rx="2" />\n  <path d="M9 3v18" />\n</svg>', "panel-top": '<rect width="18" height="18" x="3" y="3" rx="2" />\n  <path d="M3 9h18" />\n</svg>', "panels-top-left": '<rect width="18" height="18" x="3" y="3" rx="2" />\n  <path d="M3 9h18" />\n  <path d="M9 21V9" />\n</svg>', "pencil": '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />\n  <path d="m15 5 4 4" />\n</svg>', "phone": '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />\n</svg>', "phone-call": '<path d="M13 2a9 9 0 0 1 9 9" />\n  <path d="M13 6a5 5 0 0 1 5 5" />\n  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />\n</svg>', "plus": '<path d="M5 12h14" />\n  <path d="M12 5v14" />\n</svg>', "printer": '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />\n  <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />\n  <rect x="6" y="14" width="12" height="8" rx="1" />\n</svg>', "quote": '<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />\n  <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />\n</svg>', "radio": '<path d="M16.247 7.761a6 6 0 0 1 0 8.478" />\n  <path d="M19.075 4.933a10 10 0 0 1 0 14.134" />\n  <path d="M4.925 19.067a10 10 0 0 1 0-14.134" />\n  <path d="M7.753 16.239a6 6 0 0 1 0-8.478" />\n  <circle cx="12" cy="12" r="2" />\n</svg>', "refresh-cw": '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />\n  <path d="M21 3v5h-5" />\n  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />\n  <path d="M8 16H3v5" />\n</svg>', "refrigerator": '<path d="M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" />\n  <path d="M5 10h14" />\n  <path d="M15 7v6" />\n</svg>', "rotate-ccw": '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />\n  <path d="M3 3v5h5" />\n</svg>', "save": '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />\n  <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />\n  <path d="M7 3v4a1 1 0 0 0 1 1h7" />\n</svg>', "scan-search": '<path d="M3 7V5a2 2 0 0 1 2-2h2" />\n  <path d="M17 3h2a2 2 0 0 1 2 2v2" />\n  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />\n  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />\n  <circle cx="12" cy="12" r="3" />\n  <path d="m16 16-1.9-1.9" />\n</svg>', "scroll-text": '<path d="M15 12h-5" />\n  <path d="M15 8h-5" />\n  <path d="M19 17V5a2 2 0 0 0-2-2H4" />\n  <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />\n</svg>', "search": '<path d="m21 21-4.34-4.34" />\n  <circle cx="11" cy="11" r="8" />\n</svg>', "section": '<path d="M16 5a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 0" />\n  <path d="M8 19a4 3 0 0 0 8 0c0-4-8-3-8-7a4 3 0 0 1 8 0" />\n</svg>', "send": '<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />\n  <path d="M20.7 3.3 9.34 14.66" />\n</svg>', "settings": '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />\n  <circle cx="12" cy="12" r="3" />\n</svg>', "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />\n  <path d="m9 12 2 2 4-4" />\n</svg>', "smartphone": '<rect x="6" y="2" width="12" height="20" rx="2" ry="2" />\n  <path d="M12 18h.01" />\n</svg>', "snowflake": '<path d="m10 20-1.25-2.5L6 18" />\n  <path d="M10 4 8.75 6.5 6 6" />\n  <path d="m14 20 1.25-2.5L18 18" />\n  <path d="m14 4 1.25 2.5L18 6" />\n  <path d="m17 21-3-6h-4" />\n  <path d="m17 3-3 6 1.5 3" />\n  <path d="M2 12h6.5L10 9" />\n  <path d="m20 10-1.5 2 1.5 2" />\n  <path d="M22 12h-6.5L14 15" />\n  <path d="m4 10 1.5 2L4 14" />\n  <path d="m7 21 3-6-1.5-3" />\n  <path d="m7 3 3 6h4" />\n</svg>', "summary": '<path d="M15 4H7" />\n  <path d="m18 16 3 3-3 3" />\n  <path d="M3 4v13a2 2 0 0 0 2 2h16" />\n  <path d="M7 14h7" />\n  <path d="M7 9h12" />\n</svg>', "table": '<path d="M12 3v18" />\n  <rect width="18" height="18" x="3" y="3" rx="2" />\n  <path d="M3 9h18" />\n  <path d="M3 15h18" />\n</svg>', "text": '<path d="M21 5H3" />\n  <path d="M15 12H3" />\n  <path d="M17 19H3" />\n</svg>', "thermometer-sun": '<path d="M12 2v2" />\n  <path d="M12 8a4 4 0 0 0-1.645 7.647" />\n  <path d="M2 12h2" />\n  <path d="M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z" />\n  <path d="m4.93 4.93 1.41 1.41" />\n  <path d="m6.34 17.66-1.41 1.41" />\n</svg>', "timeline": '<path d="M4 12h.01" />\n  <path d="M4 16h.01" />\n  <path d="M4 20h.01" />\n  <path d="M4 4h.01" />\n  <path d="M4 8h.01" />\n  <path d="M9.414 13.414a2 2 0 0 0 1.414.586H19a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 12z" />\n  <path d="M9.414 21.414a2 2 0 0 0 1.414.586H19a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 20z" />\n  <path d="M9.414 5.414A2 2 0 0 0 10.828 6H19a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 4z" />\n</svg>', "trash-2": '<path d="M10 11v6" />\n  <path d="M14 11v6" />\n  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />\n  <path d="M3 6h18" />\n  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />\n</svg>', "type": '<path d="M12 4v16" />\n  <path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" />\n  <path d="M9 20h6" />\n</svg>', "undo-2": '<path d="M9 14 4 9l5-5" />\n  <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />\n</svg>', "upload": '<path d="M12 3v12" />\n  <path d="m17 8-5-5-5 5" />\n  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />\n</svg>', "utensils": '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />\n  <path d="M7 2v20" />\n  <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7" />\n</svg>', "wallet": '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />\n  <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />\n</svg>', "washing-machine": '<path d="M3 6h3" />\n  <path d="M17 6h.01" />\n  <rect width="18" height="20" x="3" y="2" rx="2" />\n  <circle cx="12" cy="13" r="5" />\n  <path d="M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5" />\n</svg>', "waves": '<path d="M2 12q2.5 2 5 0t5 0 5 0 5 0" />\n  <path d="M2 19q2.5 2 5 0t5 0 5 0 5 0" />\n  <path d="M2 5q2.5 2 5 0t5 0 5 0 5 0" />\n</svg>', "wind": '<path d="M12.8 19.6A2 2 0 1 0 14 16H2" />\n  <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />\n  <path d="M9.8 4.4A2 2 0 1 1 11 8H2" />\n</svg>', "wrench": '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />\n</svg>', "x": '<path d="M18 6 6 18" />\n  <path d="m6 6 12 12" />\n</svg>', "zap": '<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />\n</svg>' };
  var library = [{ "id": "ac", "alt": "An outdoor air conditioning condenser beside a sunlit home", "src": "assets/images/ac.webp", "bytes": 109266, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "ducts", "alt": "A white supply register on an exposed metal air duct above a den", "src": "assets/images/ducts.webp", "bytes": 57814, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "garage", "alt": "A ceiling-mounted garage door opener and drive rail in a finished garage", "src": "assets/images/garage.webp", "bytes": 28484, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "pool", "alt": "A backyard swimming pool with a raised spa beside a shaded patio", "src": "assets/images/pool.webp", "bytes": 160868, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "water-heater", "alt": "An electric storage water heater in a sunlit utility room", "src": "assets/images/water-heater.webp", "bytes": 35798, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "fridge", "alt": "A stainless steel French-door refrigerator surrounded by oak kitchen cabinets", "src": "assets/images/fridge.webp", "bytes": 49350, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "living", "alt": "A family shares a smile on a sunlit sofa as their golden retriever rests nearby", "src": "assets/images/living.webp", "bytes": 215250, "width": 1942, "height": 809, "category": "Panoramas", "data": "", "small": "assets/images/living-small.webp", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 1080 }, { "id": "laundry-room", "alt": "A washer and dryer beneath an oak counter in a sunlit laundry room", "src": "assets/images/laundry-room.webp", "bytes": 133820, "width": 1942, "height": 809, "category": "Panoramas", "data": "", "small": "assets/images/laundry-room-small.webp", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 1080 }, { "id": "dusk", "alt": "Porch lights glow on a blue Craftsman home at dusk", "src": "assets/images/dusk.webp", "bytes": 286612, "width": 1942, "height": 809, "category": "Panoramas", "data": "", "small": "assets/images/dusk-small.webp", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 1080 }, { "id": "home", "alt": "Sunlit Craftsman home with a covered porch and a curved walk through the front lawn", "src": "assets/images/home.webp", "bytes": 274184, "width": 1942, "height": 809, "category": "Panoramas", "data": "", "small": "assets/images/home-small.webp", "hero": "assets/images/home-hero.webp", "heroSmall": "assets/images/home-hero-small.webp", "heroSize": [1774, 887], "smallWidth": 1080 }, { "id": "laundry", "alt": "A front-loading washer and dryer in a sunlit laundry room", "src": "assets/images/laundry.webp", "bytes": 77670, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "kitchen", "alt": "A bright kitchen with stainless steel appliances and a natural oak island", "src": "assets/images/kitchen.webp", "bytes": 159184, "width": 1942, "height": 809, "category": "Panoramas", "data": "", "small": "assets/images/kitchen-small.webp", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 1080 }, { "id": "arrival", "alt": "A repair technician with a tool bag greeting a homeowner at the front door", "src": "assets/images/arrival.webp", "bytes": 105518, "width": 1942, "height": 809, "category": "Panoramas", "data": "", "small": "assets/images/arrival-small.webp", "hero": "assets/images/arrival-hero.webp", "heroSmall": "assets/images/arrival-hero-small.webp", "heroSize": [1729, 910], "smallWidth": 1080 }, { "id": "hvac", "alt": "A technician checks the filter on an indoor furnace", "src": "assets/images/hvac.webp", "bytes": 67236, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "plumbing", "alt": "A plumber inspects the drain under a bathroom sink", "src": "assets/images/plumbing.webp", "bytes": 46260, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "electrical", "alt": "An electrician uses a flashlight to inspect a circuit breaker panel", "src": "assets/images/electrical.webp", "bytes": 41366, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "homeowners", "alt": "A couple smiling at each other on a sofa in a sunlit living room", "src": "assets/images/homeowners.webp", "bytes": 165632, "width": 1200, "height": 800, "category": "People", "data": "", "small": "assets/images/homeowners-small.webp", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "support", "alt": "A customer support specialist wearing a headset at her desk", "src": "assets/images/support.webp", "bytes": 105260, "width": 1200, "height": 800, "category": "People", "data": "", "small": "assets/images/support-small.webp", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }];

  // src/sections/policies.mjs
  var policies = [
    {
      id: "dnc-policy",
      title: "DNC Policy",
      description: "Learn how Safe Secure Home handles phone numbers in its quote demo and what to do if you receive an unexpected sales call."
    },
    {
      id: "ccpa",
      title: "CCPA",
      description: "Read about California consumer privacy rights, how the demonstration handles personal information and what you can control in your browser."
    },
    {
      id: "opt-out",
      title: "Opt Out",
      description: "Manage optional analytics for this browser and learn how to clear sample details from a Safe Secure Home preview."
    },
    {
      id: "terms",
      title: "Terms and Conditions",
      description: "Understand the limits of the Safe Secure Home demonstration, including sample plans, quote previews and educational coverage guides."
    },
    {
      id: "privacy",
      title: "Privacy Policy",
      description: "Find out how Safe Secure Home uses sample form entries, when optional analytics may run and how to change your browser preferences."
    },
    {
      id: "partners",
      title: "Marketing Partners",
      description: "See who receives information from Safe Secure Home demo forms and how optional site analytics differ from marketing referrals."
    }
  ];

  // src/catalog.mjs
  var pages = {
    index: ["Home", "Safe Secure Home | Home Warranty Plans & Coverage", "Explore home warranty options for everyday appliances and essential home systems. Compare sample plans and try the Safe Secure Home quote demo."],
    "coverage-plans": ["Coverage Plans", "Compare Home Warranty Coverage Plans | Safe Secure Home", "Compare three example home warranty plans and see which appliances and systems each includes. Learn what to check in the fine print."],
    "how-it-works": ["How It Works", "How a Home Warranty Works | Safe Secure Home", "Learn how to choose coverage, request help for a breakdown and understand service decisions, from diagnosis to repair."],
    about: ["About Us", "About Safe Secure Home", "Meet the idea behind Safe Secure Home and see how plain language and side-by-side comparisons make home warranties easier to understand."],
    faqs: ["FAQs", "Home Warranty FAQs | Safe Secure Home", "Find answers about home warranty coverage, service calls, costs, exclusions and waiting periods."],
    contact: ["Contact Us", "Contact Us | Safe Secure Home", "Find answers to common home warranty questions and try the Safe Secure Home contact form demo."]
  };
  var plans = [
    { name: "Essential", icon: "house", focus: "Home systems", description: "Start with the systems that heat, cool and power your home." },
    { name: "Complete", icon: "house-plug", focus: "Systems & kitchen", description: "Add the appliances you use to store food, cook and clean up." },
    { name: "Premier", icon: "house-plus", focus: "Systems, kitchen & laundry", description: "Bring your laundry room into the picture with washer and dryer coverage." }
  ];
  var items = [
    { name: "Air conditioning", icon: "snowflake", level: 0, photo: "hvac", example: "A central air conditioner runs, but the air coming through the vents stays warm.", check: "Look for the compressor and fan motor in the parts list. Check for separate limits on refrigerant and ductwork." },
    { name: "Heating", icon: "flame", level: 0, photo: "hvac", example: "A furnace blower stops moving warm air through the house.", check: "Match your equipment type to the contract. A furnace, heat pump and boiler may each have different terms." },
    { name: "Plumbing", icon: "droplets", level: 0, photo: "plumbing", example: "An interior drain line starts to leak beneath a bathroom sink.", check: "Review the difference between repairing the pipe, opening a wall to reach it and fixing any water damage." },
    { name: "Electrical", icon: "zap", level: 0, photo: "electrical", example: "A circuit breaker fails and a group of outlets loses power.", check: "Check the parts list for breakers, outlets and interior wiring. Look for separate terms for panel upgrades." },
    { name: "Water heaters", icon: "heater", level: 0, photo: "plumbing", example: "The heating element in an electric water heater stops working.", check: "Check the tank size, fuel source and model type. Tankless equipment may have separate conditions." },
    { name: "Refrigerators", icon: "refrigerator", level: 1, photo: "kitchen", example: "The refrigerator light comes on, but the food compartment no longer stays cold.", check: "Check whether the contract lists the compressor, controls, ice maker and water dispenser separately." },
    { name: "Ovens & ranges", icon: "cooking-pot", level: 1, photo: "kitchen", example: "An oven will turn on but no longer holds its temperature.", check: "Look for heating elements, igniters and thermostats. Cosmetic damage to the cooktop may be excluded." },
    { name: "Dishwashers", icon: "utensils", level: 1, photo: "kitchen", example: "The dishwasher finishes a cycle with water still standing in the bottom.", check: "Check how the agreement treats a failed drain pump compared with a clogged filter or a blocked drain." },
    { name: "Built-in microwaves", icon: "microwave", level: 1, photo: "kitchen", example: "The turntable spins but the microwave no longer heats food.", check: "Confirm whether only built-in units qualify. Countertop models may fall outside the agreement." },
    { name: "Clothes washers", icon: "washing-machine", level: 2, photo: "laundry", example: "The washer fills and drains but the drum no longer spins.", check: "Look for the drive motor, belt and control board. Review any conditions for stacked sets." },
    { name: "Clothes dryers", icon: "wind", level: 2, photo: "laundry", example: "The dryer drum turns but the clothes stay damp after a full cycle.", check: "Check for heating elements or igniters and review the maintenance requirements for vent cleaning." }
  ];

  // src/context.mjs
  var keys = ["air-conditioning", "heating", "plumbing", "electrical", "water-heaters", "refrigerators", "ovens-ranges", "dishwashers", "microwaves", "clothes-washers", "clothes-dryers"];
  var policyIds = policies.map((p) => p.id);
  var core = {
    ...pages,
    guides: ["Coverage Guides", "Home System & Appliance Coverage Guides | Safe Secure Home", "Explore equipment by room and compare repair concerns, possible exclusions and questions about service."],
    resources: ["Resources", "Homeowner Learning Center | Safe Secure Home", "Find practical articles about comparing home warranties, requesting service, maintaining equipment and planning for repairs."],
    ...Object.fromEntries(policies.map(({ id, title, description }) => [id, [title, title + " | Safe Secure Home", description]]))
  };
  var planSeed = plans.map((plan, i) => ({ ...plan, id: plan.name.toLowerCase(), includes: keys.filter((k, j) => items[j].level <= i), optional: "", monthly: "", annual: "", fee: "", approved: false, disclaimer: "Illustrative plan. Subject to the applicable service contract." }));

  // src/ui.mjs
  function icon(name, size = 20) {
    if (!symbols[name]) throw new Error("Unknown icon " + name);
    return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${symbols[name]}`;
  }
  var closeButton = `<button class="round close" type="button" aria-label="Close dialog" data-close>${icon("x")}</button>`;

  // admin/session.mjs
  var hosted = false;
  var local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  var allowedOrigin = window.top === window && (hosted ? location.protocol === "https:" || location.protocol === "http:" && local && location.port === "8085" : local);
  var sessionKey = "safe-secure-home.admin.demo";
  function hasDemoSession() {
    try {
      return sessionStorage.getItem(sessionKey) === "active";
    } catch {
      return false;
    }
  }
  function startDemoSession() {
    sessionStorage.setItem(sessionKey, "active");
    location.reload();
  }

  // admin/login.mjs
  var demo = hosted ? null : { email: "admin@safesecurehome.test", password: "HomeDemo!26" };
  var shell = document.querySelector("#shell");
  function background() {
    return slides.map(([name], i) => {
      const photo = library.find((item) => item.id === name);
      const full = photo.hero || photo.src;
      const small = photo.heroSmall || photo.small;
      const compact = name === "home" ? "../assets/images/home-hero-compact.webp 840w, " : "";
      return `<img class="hero-${name}${i ? "" : " active"}" src="../${full}" alt=""
      srcset="${compact}../${small} 1080w, ../${full} ${photo.heroSize[0] || photo.width}w" sizes="100vw"
      ${i ? 'loading="lazy" decoding="async" fetchpriority="low"' : 'fetchpriority="high"'}>`;
    }).join("");
  }
  async function openHostedStudio(email, password) {
    if (!allowedOrigin) throw new Error("A secure connection is required.");
    const response = await fetch("/admin/studio.js", {
      headers: { Authorization: "Basic " + btoa(email + ":" + password) },
      cache: "no-store",
      credentials: "omit",
      mode: "same-origin",
      redirect: "error"
    });
    if (response.status === 401) return false;
    if (!response.ok || !/^(application|text)\/javascript\b/i.test(response.headers.get("Content-Type") || "")) {
      throw new Error("Admin Studio is unavailable.");
    }
    const url = URL.createObjectURL(await response.blob());
    const script = document.createElement("script");
    try {
      await new Promise((resolve, reject) => {
        script.onload = resolve;
        script.onerror = reject;
        script.src = url;
        document.head.append(script);
      });
      if (!document.querySelector("#work")) throw new Error("Failed to open the editor.");
      document.body.classList.remove("sign-in");
      document.querySelector(".skip").hidden = false;
      return true;
    } finally {
      URL.revokeObjectURL(url);
      script.remove();
    }
  }
  function showLogin() {
    const privateEntry = hosted && !allowedOrigin;
    document.body.classList.add("sign-in");
    shell.innerHTML = `<main class="hero login-screen" data-delay="3000">
    <div class="hero-photos" aria-hidden="true">${background()}</div>
    <div class="login-top">
      <a href="../" class="login-logo"><img src="../assets/safe-secure-home.webp" width="900" height="300" alt="Safe Secure Home"></a>
      <a href="../" class="login-back">${icon("arrow-left", 18)} Back to website</a>
    </div>
    <div class="login-layout">
      <div class="login-stories" aria-live="off">
        ${slides.map(([, symbol, category, title, emphasis], i) => `<div class="story${i ? "" : " active"}" aria-hidden="${i !== 0}">
          <div class="scene-label">${icon(symbol, 21)} ${category}</div>
          <p>${title} <em>${emphasis}</em></p>
        </div>`).join("")}
      </div>
      <form id="admin-login" class="hero-form" autocomplete="off" aria-labelledby="login-heading" novalidate>
        <div class="login-label">${icon("shield-check", 20)} Admin Studio</div>
        <h1 id="login-heading">Welcome back</h1>
        ${privateEntry ? `<p>Sign in to manage Safe Secure Home.</p>
        <div class="login-connection">
          ${icon("lock-keyhole", 21)}
          <div><strong>Private connection required</strong>
          <p>Open your SSH connection on this computer before signing in. This public page uses HTTP and cannot protect your password.</p></div>
        </div>
        <a class="login-submit" href="http://127.0.0.1:8085/admin/" rel="noreferrer">Open private sign-in ${icon("arrow-right", 20)}</a>
        <p class="login-note">The sign-in page opens on this computer at port 8085.</p>` : `
        <p>Sign in to manage Safe Secure Home.</p>
        <div class="login-field">
          <label for="admin-email">Email address</label>
          <div>${icon("mail", 19)}<input id="admin-email" type="email" autocomplete="${hosted ? "username" : "off"}" autocapitalize="none" spellcheck="false" required placeholder="${hosted ? "Email address" : "Demo email"}"></div>
        </div>
        <div class="login-field">
          <label for="admin-password">Password</label>
          <div>${icon("lock-keyhole", 19)}<input id="admin-password" type="password" autocomplete="${hosted ? "current-password" : "off"}" required placeholder="${hosted ? "Password" : "Demo password"}">
            <button type="button" id="password-view" aria-label="Show password" aria-controls="admin-password">${icon("eye", 20)}</button>
          </div>
        </div>
        <p id="login-error" role="alert"></p>
        <button type="submit" class="login-submit">Sign in ${icon("arrow-right", 20)}</button>
        ${hosted ? '<p class="login-note">Edits are saved in this browser. Sign in again after refreshing.</p>' : `<div class="login-sample">
          <div><strong>Demo credentials</strong><button id="fill-demo" type="button">Fill in details ${icon("arrow-up-right", 15)}</button></div>
          <dl><dt>Email</dt><dd>${demo.email}</dd><dt>Password</dt><dd>${demo.password}</dd></dl>
        </div>
        <p class="login-note">Local demo only. Use the sample account above.</p>`}
        `}
      </form>
    </div>
  </main>`;
    if (privateEntry) return;
    const form = document.querySelector("#admin-login");
    const email = form.querySelector("#admin-email");
    const password = form.querySelector("#admin-password");
    const error = form.querySelector("#login-error");
    const view = form.querySelector("#password-view");
    function clearError() {
      error.textContent = "";
      for (const input of [email, password]) {
        input.removeAttribute("aria-invalid");
        input.removeAttribute("aria-describedby");
      }
    }
    function invalid(input, message) {
      error.textContent = message;
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", error.id);
      input.focus();
    }
    form.addEventListener("input", clearError);
    view.onclick = () => {
      const reveal = password.type === "password";
      password.type = reveal ? "text" : "password";
      view.setAttribute("aria-label", reveal ? "Hide password" : "Show password");
      view.innerHTML = icon(reveal ? "eye-off" : "eye", 20);
    };
    if (!hosted) form.querySelector("#fill-demo").onclick = () => {
      clearError();
      email.value = demo.email;
      password.value = demo.password;
      form.querySelector("[type=submit]").focus();
    };
    form.onsubmit = async (event) => {
      event.preventDefault();
      clearError();
      if (!email.validity.valid) return invalid(email, "Enter a valid email address.");
      if (!password.value) return invalid(password, "Enter your password.");
      if (hosted) {
        const submit = form.querySelector("[type=submit]");
        if (submit.disabled) return;
        submit.disabled = true;
        submit.textContent = "Signing in\u2026";
        try {
          const result = openHostedStudio(email.value.trim().toLowerCase(), password.value);
          password.value = "";
          if (!await result) invalid(password, "Check your email address and password.");
        } catch {
          error.textContent = "Could not open Admin Studio. Please try again.";
        } finally {
          submit.disabled = false;
          submit.innerHTML = "Sign in " + icon("arrow-right", 20);
        }
        return;
      }
      if (email.value.trim().toLowerCase() !== demo.email || password.value !== demo.password) {
        password.value = "";
        return invalid(email.value.trim().toLowerCase() !== demo.email ? email : password, "Use the demo email and password shown below.");
      }
      try {
        form.reset();
        startDemoSession();
      } catch {
        error.textContent = "Allow browser storage to open the local demo.";
      }
    };
    window.addEventListener("pagehide", () => form.reset());
  }
  if (!allowedOrigin && (!hosted || window.top !== window || location.protocol !== "http:")) {
    shell.textContent = hosted ? "Open Admin Studio using its secure HTTPS address." : "Admin Studio is available on the local preview. Open http://localhost:3000/admin/ on your computer.";
  } else if (!hosted && hasDemoSession()) {
    document.querySelector(".skip").hidden = false;
    const script = document.createElement("script");
    script.src = "studio.js";
    script.onerror = () => {
      shell.textContent = "Could not load Admin Studio. Please refresh the page.";
    };
    document.head.append(script);
  } else {
    showLogin();
  }
})();
