function Hamburger(){
    const btnMenu = document.getElementById("btn-menu");
    const navPhone = document.getElementById("navphone");
    btnMenu.addEventListener('click', ()=>{
        btnMenu.classList.toggle('active');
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

function Tildeffect(){
    const tiltEl = document.querySelector("[data-tilt]");
    const canTilt =
      matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (tiltEl && canTilt) {
      const MAX = 10; // kemiringan maksimum, dalam derajat
      let raf = 0;

      tiltEl.addEventListener("pointermove", (e) => {
        const r = tiltEl.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width; // 0 sampai 1
        const y = (e.clientY - r.top) / r.height; // 0 sampai 1

        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          tiltEl.style.setProperty("--ry", `${(x - 0.5) * 2 * MAX}deg`);
          tiltEl.style.setProperty("--rx", `${-(y - 0.5) * 2 * MAX}deg`);
          tiltEl.style.setProperty("--gx", `${x * 100}%`);
          tiltEl.style.setProperty("--gy", `${y * 100}%`);
        });
      });

      tiltEl.addEventListener("pointerleave", () => {
        cancelAnimationFrame(raf);
        tiltEl.style.setProperty("--rx", "0deg");
        tiltEl.style.setProperty("--ry", "0deg");
      });
    }
}

document.addEventListener('DOMContentLoaded', ()=>{
    Hamburger();
    Tildeffect();
});


