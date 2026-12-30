function Hamburger() {
  const btnMenu = document.getElementById("btn-menu");
  const navPhone = document.getElementById("navphone");
  if (!btnMenu || !navPhone) return;

  btnMenu.addEventListener("click", () => {
    btnMenu.classList.toggle("active");
    // buka
    navPhone.classList.toggle("opacity-100");
    navPhone.classList.toggle("scale-100");
    navPhone.classList.toggle("pointer-events-auto");
    // tutup
    navPhone.classList.toggle("opacity-0");
    navPhone.classList.toggle("scale-95");
    navPhone.classList.toggle("pointer-events-none");
  });
}

function Tildeffect() {
  const canTilt =
    matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!canTilt) return;

  document.querySelectorAll("[data-tilt]").forEach((el) => {
    const max = Number(el.dataset.tiltMax) || 10;
    let raf = 0;

    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;

      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--ry", `${(x - 0.5) * 2 * max}deg`);
        el.style.setProperty("--rx", `${-(y - 0.5) * 2 * max}deg`);
        el.style.setProperty("--gx", `${x * 100}%`);
        el.style.setProperty("--gy", `${y * 100}%`);
      });
    });

    el.addEventListener("pointerleave", () => {
      cancelAnimationFrame(raf);
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  });
}

function Terminal() {
  const term = document.getElementById("term");
  if (!term) return;

  const cmdEl = document.getElementById("term-cmd");
  const replayBtn = document.getElementById("term-replay");
  const lines = [...term.querySelectorAll(".term-line")];
  const COMMAND = "cat profile.json";
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  let running = false;

  async function playTerminal() {
    if (running) return;
    running = true;
    replayBtn.disabled = true;

    cmdEl.textContent = "";
    lines.forEach((line) => line.classList.add("is-hidden"));

    for (const ch of COMMAND) {
      cmdEl.textContent += ch;
      await wait(45);
    }
    await wait(250);

    for (const line of lines) {
      line.classList.remove("is-hidden");
      await wait(90);
    }

    replayBtn.disabled = false;
    running = false;
  }

  if (reduceMotion) {
    replayBtn.hidden = true;
  } else {
    replayBtn.addEventListener("click", playTerminal);

    const watcher = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          watcher.disconnect();
          playTerminal();
        }
      },
      { threshold: 0.4 },
    );
    watcher.observe(term);
  }
}

// data gambar & fungsi
const CERTS = [
  {
    judul: "Intermediate Machine Learning",
    gambar: "assets/images/sertifikat-1.PNG",
  },
  {
    judul: "Toefl GO Indonesia",
    gambar: "assets/images/sertifikat-2.jpg",
  },
  {
    judul: "RBPI Certificate",
    gambar: "assets/images/sertifikat-3.jpg",
  },
];

function CertCards() {
  document.querySelectorAll("[data-cert-open]").forEach((btn) => {
    const cert = CERTS[Number(btn.dataset.certOpen)];
    if (!cert) return;

    const label = btn.querySelector("[data-cert-label]");
    const img = btn.querySelector("img");

    if (label) label.textContent = cert.judul;
    if (!img || !cert.gambar) return;

    const applyFit = () => {
      const isPortrait = img.naturalHeight > img.naturalWidth;
      img.classList.toggle("object-contain", isPortrait);
      img.classList.toggle("p-1", isPortrait);
      img.classList.toggle("object-cover", !isPortrait);
    };

    img.addEventListener("load", applyFit, { once: true });
    img.src = cert.gambar;
    img.alt = `Sertifikat ${cert.judul}`;
    img.hidden = false;

    // Jika gambar sudah ada di cache browser
    if (img.complete && img.naturalWidth > 0) applyFit();
  });
}

function CertModal() {
  const dialog = document.getElementById("cert-dialog");
  if (!dialog) return;

  const titleEl = document.getElementById("cert-title");
  const imgEl = document.getElementById("cert-img");
  const emptyEl = document.getElementById("cert-empty");
  const closeBtn = document.getElementById("cert-close");

  document.querySelectorAll("[data-cert-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const label = btn.querySelector("[data-cert-label]")?.textContent.trim();
      const cardImg = btn.querySelector("img");
      const src = cardImg?.getAttribute("src")?.trim();

      titleEl.textContent = label || "Sertifikat";

      if (src) {
        imgEl.src = src;
        imgEl.alt = cardImg.alt || titleEl.textContent;
        imgEl.hidden = false;
        emptyEl.hidden = true;
      } else {
        imgEl.hidden = true;
        imgEl.removeAttribute("src");
        emptyEl.hidden = false;
      }

      dialog.showModal();
    });
  });

  closeBtn?.addEventListener("click", () => dialog.close());

  // Klik di area gelap luar kotak untuk menutup
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  Hamburger();
  Tildeffect();
  Terminal();
  CertCards();
  CertModal();
});
