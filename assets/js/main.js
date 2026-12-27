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

document.addEventListener('DOMContentLoaded', ()=>{
    Hamburger();
});


