/* =========================================================
   LayarKit — script.js
   ---------------------------------------------------------
   PENGATURAN YANG PERLU DIISI ADA DI SINI.
   Cukup ganti teks di dalam tanda kutip.
   ========================================================= */

// Order lewat WhatsApp
const WHATSAPP = {
  // Nomor WA format internasional, TANPA "+" dan TANPA 0 di depan.
  // Contoh: 0812-3456-7890  →  "6281234567890"
  nomor: "6285974626340",

  // Isi pesan otomatis. {produk} dan {harga} diisi sendiri dari halaman.
  pesan: {
    order: "Halo LayarKit, saya mau order {produk}{harga}. Bagaimana cara pembayarannya?",
    kabari: "Halo LayarKit, tolong kabari saya saat {produk} sudah rilis ya.",
    tanya: "Halo LayarKit, saya mau tanya tentang UI kit.",
    request: "Halo LayarKit, saya mau request UI custom."
  }
};

// Link kontak di footer. Biarkan kosong ("") bila belum punya:
// link yang kosong otomatis disembunyikan dari website.
const LINKS = {
  instagram: "", // mis. "https://instagram.com/layarkit"
  tiktok: "",    // mis. "https://www.tiktok.com/@layarkit"
  email: ""      // mis. "halo@layarkit.id"
};

/* ---------------------------------------------------------
   Di bawah ini tidak perlu diubah.
   --------------------------------------------------------- */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("has-js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function isPlaceholder(v) { return !v || v.indexOf("[") !== -1; }

  /* ---------- Pesan singkat (toast) ---------- */
  var toastEl = document.querySelector(".toast");
  var toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-show"); }, 3800);
  }

  /* ---------- 1. Tombol WhatsApp ---------- */
  function waMessage(el) {
    var type = el.getAttribute("data-wa");
    var tpl = WHATSAPP.pesan[type] || WHATSAPP.pesan.tanya;
    var produk = el.getAttribute("data-produk") || "";
    var harga = "";
    var key = el.getAttribute("data-harga");
    if (key) {
      var priceEl = document.querySelector('[data-price="' + key + '"]');
      var txt = priceEl ? priceEl.textContent.trim() : "";
      if (!isPlaceholder(txt) && /\d/.test(txt)) harga = " (" + txt + ")"; // hanya bila berisi angka harga
    }
    return tpl.replace("{produk}", produk).replace("{harga}", harga);
  }

  document.querySelectorAll("[data-wa]").forEach(function (el) {
    var nomor = WHATSAPP.nomor.replace(/[^\d\[\]A-Z-]/gi, "");
    if (!isPlaceholder(nomor)) {
      el.href = "https://wa.me/" + nomor.replace(/\D/g, "") + "?text=" + encodeURIComponent(waMessage(el));
    }
    el.addEventListener("click", function (e) {
      if (isPlaceholder(WHATSAPP.nomor)) {
        e.preventDefault();
        toast("Nomor WhatsApp belum diisi. Ganti WHATSAPP.nomor di script.js.");
      }
    });
  });

  /* ---------- 2. Link kontak ---------- */
  document.querySelectorAll("[data-link]").forEach(function (el) {
    var key = el.getAttribute("data-link");
    var url = (LINKS[key] || "").trim();
    if (isPlaceholder(url)) return; // belum diisi: tetap tersembunyi
    if (key === "email") {
      el.href = "mailto:" + url;
      var label = el.querySelector("[data-email-text]");
      if (label) label.textContent = url;
    } else {
      el.href = url;
    }
    var li = el.closest("li");
    if (li) li.hidden = false;
  });

  /* ---------- 2b. Form Request UI → pesan WhatsApp ---------- */
  var form = document.getElementById("form-request");
  if (form) {
    var errBox = document.getElementById("rq-error");
    var val = function (id) { var f = document.getElementById(id); return f ? f.value.trim() : ""; };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var missing = [];
      ["rq-nama", "rq-detail"].forEach(function (id) {
        var f = document.getElementById(id);
        var bad = !f.value.trim();
        f.setAttribute("aria-invalid", String(bad));
        if (bad) missing.push(f);
      });
      var ref = document.getElementById("rq-ref");
      if (ref.value.trim() && !ref.checkValidity()) {
        ref.setAttribute("aria-invalid", "true");
        missing.push(ref);
      } else {
        ref.removeAttribute("aria-invalid");
      }
      if (missing.length) {
        errBox.textContent = "Mohon lengkapi: " + missing.map(function (f) {
          return form.querySelector('label[for="' + f.id + '"]').firstChild.textContent.trim();
        }).join(", ") + ".";
        errBox.hidden = false;
        missing[0].focus();
        return;
      }
      errBox.hidden = true;

      var platform = form.querySelector('input[name="rq-platform"]:checked');
      var lines = [
        WHATSAPP.pesan.request,
        "",
        "Nama: " + val("rq-nama"),
        "Jenis: " + val("rq-jenis"),
        "Platform: " + (platform ? platform.value : "-"),
        "Jumlah layar: " + val("rq-layar"),
        "Dibutuhkan: " + val("rq-deadline")
      ];
      if (val("rq-gaya")) lines.push("Gaya/warna: " + val("rq-gaya"));
      if (val("rq-budget")) lines.push("Budget: " + val("rq-budget"));
      if (val("rq-ref")) lines.push("Referensi: " + val("rq-ref"));
      lines.push("", "Kebutuhan:", val("rq-detail"));

      var url = "https://wa.me/" + WHATSAPP.nomor.replace(/\D/g, "") + "?text=" + encodeURIComponent(lines.join("\n"));
      var win = window.open(url, "_blank");
      if (win) win.opener = null;
      else window.location.href = url; // bila pop-up diblokir
      toast("Membuka WhatsApp… tinggal tekan kirim.");
    });

    // Tombol/link yang mengarah ke form bisa memilih jenis otomatis: data-jenis="Toko online"
    document.querySelectorAll("[data-jenis]").forEach(function (a) {
      a.addEventListener("click", function () {
        var sel = document.getElementById("rq-jenis");
        if (sel) sel.value = a.getAttribute("data-jenis");
      });
    });
  }

  /* ---------- 3. Menu hamburger (HP) ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu-utama");
  if (toggle && nav) {
    toggle.hidden = false;
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      toggle.querySelector(".visually-hidden").textContent = open ? "Tutup menu" : "Menu";
    };
    toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setOpen(false); toggle.focus(); }
    });
    var desktop = window.matchMedia("(min-width: 900px)");
    if (desktop.addEventListener) desktop.addEventListener("change", function () { if (desktop.matches) setOpen(false); });
  }

  /* ---------- 4. Tandai menu sesuai section yang dilihat ---------- */
  var navLinks = document.querySelectorAll('.site-nav a[href^="#"]');
  if ("IntersectionObserver" in window && navLinks.length) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
        if (byId[entry.target.id]) byId[entry.target.id].setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------- 5. Demo interaktif di layar HP ---------- */
  var demo = document.getElementById("demo");
  if (demo) {
    // Data contoh untuk demo saja.
    var SERVICES = {
      Barbershop: [["Potong rambut", "30 menit", "Rp50.000"], ["Cukur jenggot", "15 menit", "Rp25.000"], ["Potong + cuci", "45 menit", "Rp70.000"]],
      Salon: [["Creambath", "60 menit", "Rp90.000"], ["Potong & blow", "45 menit", "Rp80.000"], ["Hair coloring", "120 menit", "Rp250.000"]],
      Lapangan: [["Futsal", "1 jam", "Rp120.000"], ["Badminton", "1 jam", "Rp60.000"], ["Mini soccer", "1 jam", "Rp300.000"]]
    };
    var PREFIX = { Barbershop: "B", Salon: "S", Lapangan: "L" };
    var TAB_FOR = { beranda: "beranda", layanan: "beranda", jadwal: "jadwal", antrean: "antrean", profil: "profil" };
    var state = { cat: null, service: null, day: "Sen", time: null, ticket: null };
    var screens = demo.querySelectorAll(".app-screen");
    var tabs = demo.querySelectorAll(".app-tabs button");
    var cta = demo.querySelector("[data-book]");

    var show = function (name, moveFocus) {
      screens.forEach(function (s) { s.hidden = s.getAttribute("data-screen") !== name; });
      tabs.forEach(function (t) {
        if (t.getAttribute("data-go") === TAB_FOR[name]) t.setAttribute("aria-current", "page");
        else t.removeAttribute("aria-current");
      });
      if (name === "jadwal") updateJadwal();
      if (name === "antrean") renderTicket();
      if (moveFocus) {
        var title = demo.querySelector('[data-screen="' + name + '"] .app-title');
        if (title) title.focus({ preventScroll: true });
      }
    };

    var renderServices = function () {
      var list = demo.querySelector("[data-services]");
      demo.querySelector("[data-cat-label]").textContent = state.cat ? "— " + state.cat : "";
      list.innerHTML = "";
      (SERVICES[state.cat] || []).forEach(function (s) {
        var li = document.createElement("li");
        var b = document.createElement("button");
        b.type = "button";
        b.className = "app-row";
        b.innerHTML = "<span>" + s[0] + "<small>" + s[1] + "</small></span><span class=\"price-tag\">" + s[2] + "</span>";
        b.addEventListener("click", function () { state.service = s[0]; state.time = null; show("jadwal", true); });
        li.appendChild(b);
        list.appendChild(li);
      });
    };

    var updateJadwal = function () {
      demo.querySelector("[data-service-label]").textContent = state.service ? state.cat + " · " + state.service : "Pilih layanan dulu di Beranda.";
      demo.querySelectorAll(".app-times .chip").forEach(function (c) { c.setAttribute("aria-pressed", String(c.textContent === state.time)); });
      if (!state.service) { cta.disabled = false; cta.textContent = "Pilih layanan dulu"; }
      else if (!state.time) { cta.disabled = true; cta.textContent = "Pilih jam dulu"; }
      else { cta.disabled = false; cta.textContent = "Booking " + state.day + ", " + state.time; }
    };

    var renderTicket = function () {
      var box = demo.querySelector("[data-ticket]");
      if (!state.ticket) {
        box.innerHTML = '<p class="app-sub">Belum ada booking.</p><button class="app-cta" type="button" data-go="beranda">Booking sekarang</button>';
        return;
      }
      var t = state.ticket;
      box.innerHTML =
        '<div class="ticket-card"><p class="app-sub">Nomor antreanmu</p>' +
        '<p class="ticket-no">' + t.no + "</p><p><strong>" + t.service + "</strong></p>" +
        '<p class="app-sub">' + t.cat + " · " + t.day + ", " + t.time + "</p></div>" +
        '<button class="app-cta" type="button" data-reset>Booking lagi</button>';
    };

    demo.addEventListener("click", function (e) {
      var go = e.target.closest("[data-go]");
      if (go) {
        if (go.hasAttribute("data-cat")) { state.cat = go.getAttribute("data-cat"); renderServices(); }
        var target = go.getAttribute("data-go");
        if (target === "layanan" && !state.cat) target = "beranda";
        show(target, !go.closest(".app-tabs"));
        return;
      }
      var chip = e.target.closest(".chip");
      if (chip) {
        var group = chip.parentElement;
        group.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
        if (group.classList.contains("app-days")) state.day = chip.textContent; else state.time = chip.textContent;
        updateJadwal();
        return;
      }
      if (e.target.closest("[data-book]")) {
        if (!state.service) { show("beranda", true); return; }
        var n = Math.floor(Math.random() * 20) + 1;
        state.ticket = { no: PREFIX[state.cat] + "-" + (n < 10 ? "0" + n : n), cat: state.cat, service: state.service, day: state.day, time: state.time };
        show("antrean", true);
        return;
      }
      if (e.target.closest("[data-reset]")) { state.service = null; state.time = null; show("beranda", true); }
    });
  }

  /* ---------- 6. Perbesar gambar preview (lightbox) ---------- */
  var dialog = document.querySelector(".lightbox");
  var shots = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  if (dialog && typeof dialog.showModal === "function" && shots.length) {
    var lbImg = dialog.querySelector("img");
    var lbCap = dialog.querySelector("figcaption");
    var current = 0;
    var openAt = function (i) {
      current = (i + shots.length) % shots.length;
      var link = shots[current];
      var img = link.querySelector("img");
      var cap = link.closest("figure").querySelector("figcaption");
      lbImg.src = link.getAttribute("href");
      lbImg.alt = img ? img.alt : "";
      lbCap.textContent = (cap ? cap.textContent : "") + " (" + (current + 1) + " dari " + shots.length + ")";
      if (!dialog.open) dialog.showModal();
    };
    shots.forEach(function (link, i) { link.addEventListener("click", function (e) { e.preventDefault(); openAt(i); }); });
    dialog.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-lb]");
      if (btn) {
        var act = btn.getAttribute("data-lb");
        if (act === "close") dialog.close(); else openAt(current + (act === "next" ? 1 : -1));
      } else if (e.target === dialog) { dialog.close(); }
    });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") openAt(current + 1);
      if (e.key === "ArrowLeft") openAt(current - 1);
    });
  }

  /* ---------- 7. Muncul halus saat di-scroll ---------- */
  if (!reduceMotion && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.remove("is-hidden"); observer.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add("is-hidden"); observer.observe(el); }
    });
  }

  /* ---------- 8. HP 3D + pita teks "scroll velocity" ---------- */
  if (reduceMotion) return; // pengguna memilih kurangi gerak: semua diam

  var hero = document.querySelector(".hero");
  var phone = document.getElementById("phone3d");
  var rows = Array.prototype.slice.call(document.querySelectorAll(".vel-row"));
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  // Gandakan isi pita supaya bisa berputar tanpa putus
  var marquees = rows.map(function (row) {
    var track = row.querySelector(".vel-track");
    var unit = track.innerHTML;
    var guard = 0;
    while (track.scrollWidth < row.clientWidth * 1.2 && guard++ < 8) track.innerHTML += unit;
    unit = track.innerHTML;
    track.innerHTML = unit + unit;
    return { row: row, track: track, dir: Number(row.getAttribute("data-vel")) || 1, x: 0, half: track.scrollWidth / 2 };
  });
  window.addEventListener("resize", function () {
    marquees.forEach(function (m) { m.half = m.track.scrollWidth / 2; });
  });

  // Kecepatan scroll (px per frame, dihaluskan)
  var lastY = window.scrollY, velocity = 0, scrollDir = 1;

  // Posisi kursor di hero (-0.5 .. 0.5)
  var px = 0, py = 0, onPhone = false;
  if (hero) {
    hero.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var r = hero.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width - 0.5;
      py = (e.clientY - r.top) / r.height - 0.5;
    });
    hero.addEventListener("pointerleave", function () { px = 0; py = 0; });
  }
  if (phone) {
    // Saat HP sedang dipakai (kursor/fokus di dalamnya), putaran dikurangi supaya mudah dipencet
    phone.addEventListener("pointerenter", function () { onPhone = true; });
    phone.addEventListener("pointerleave", function () { onPhone = false; });
    phone.addEventListener("focusin", function () { onPhone = true; });
    phone.addEventListener("focusout", function () { onPhone = false; });
  }

  // Hanya bekerja saat elemennya terlihat
  var visible = { hero: true, vel: true };
  if ("IntersectionObserver" in window) {
    var vis = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { visible[en.target === hero ? "hero" : "vel"] = en.isIntersecting; });
    });
    if (hero) vis.observe(hero);
    var velSection = document.querySelector(".velocity");
    if (velSection) vis.observe(velSection);
  }

  var rx = 6, ry = -16, lastT = performance.now();

  function frame(now) {
    var dt = Math.min((now - lastT) / 16.67, 3);
    lastT = now;

    var y = window.scrollY;
    var dy = y - lastY;
    lastY = y;
    velocity += (dy - velocity) * 0.2;
    if (Math.abs(velocity) > 0.3) scrollDir = velocity > 0 ? 1 : -1;

    // HP 3D: berputar mengikuti scroll, kursor, dan kecepatan scroll
    if (phone && hero && visible.hero) {
      var p = clamp(y / (hero.offsetHeight || 1), 0, 1);
      var calm = onPhone ? 0.35 : 1;
      var tRy = (-16 + p * 46 + px * 22) * calm;
      var tRx = (6 - p * 10 - py * 14 + clamp(velocity * 0.25, -8, 8)) * calm;
      rx += (tRx - rx) * 0.08 * dt;
      ry += (tRy - ry) * 0.08 * dt;
      phone.style.setProperty("--rx", rx.toFixed(2) + "deg");
      phone.style.setProperty("--ry", ry.toFixed(2) + "deg");
    }

    // Pita teks: jalan sendiri, makin cepat & miring saat di-scroll, arah ikut arah scroll
    if (visible.vel) {
      var boost = 1 + Math.min(Math.abs(velocity) * 0.35, 14);
      var skew = clamp(-velocity * 0.45, -12, 12);
      marquees.forEach(function (m) {
        if (!m.half) return;
        m.x -= 0.7 * m.dir * scrollDir * boost * dt;
        if (m.x <= -m.half) m.x += m.half;
        if (m.x > 0) m.x -= m.half;
        m.track.style.transform = "translate3d(" + m.x.toFixed(1) + "px,0,0) skewX(" + skew.toFixed(2) + "deg)";
      });
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
