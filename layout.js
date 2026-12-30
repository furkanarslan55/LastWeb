/* ORTAK LAYOUT: menü, bayrak ve footer bütün sayfalara buradan gelir.
   Sayfalarda <body> açılır açılmaz çağrılır:
   <script src="layout.js?v=1"></script>
   Bu satıra defer veya async ekleme, yoksa menü sonradan belirir. */

(function () {

    const HEADER = `
<header class="header">
<button class="menu-toggle" id="menu-toggle" type="button" aria-label="Toggle navigation" aria-controls="nav1" aria-expanded="false">&#9776;</button>
<nav id="nav1">
<a href="index.html">MY STORY</a>
<a href="social-media.html">SOCIAL MEDIA</a>
<a class="mywork-btn" href="https://portfoliofurkan5559-ejeydke9fcbkfva9.spaincentral-01.azurewebsites.net" target="_blank" aria-label="My Work">&gt; my_work</a>
<a href="content.html">CONTENT</a>
</nav>
</header>
<img class="bayrak2" src="images/bayrak.webp" alt="">`;

    const FOOTER = `
<footer>
<p>&copy;2025 FURKAN ARSLAN</p>
</footer>`;

    // Menü ve bayrak hemen, footer sayfa içeriği bitince eklenir
    document.body.insertAdjacentHTML("afterbegin", HEADER);
    document.addEventListener("DOMContentLoaded", function () {
        document.body.insertAdjacentHTML("beforeend", FOOTER);
    });

    /* MENÜ DAVRANIŞI (eski script.js) */
    const menuToggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("nav1");

    function setOpen(open) {
        nav.classList.toggle("show", open);
        document.body.classList.toggle("menu-open", open);
        menuToggle.setAttribute("aria-expanded", open);
    }

    menuToggle.addEventListener("click", function () {
        setOpen(!nav.classList.contains("show"));
    });

    // Bir linke basınca menüyü kapat
    nav.addEventListener("click", function (e) {
        if (e.target.closest("a")) setOpen(false);
    });

    // Esc tuşuyla kapat
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && nav.classList.contains("show")) {
            setOpen(false);
            menuToggle.focus();
        }
    });

    // Ekran genişleyince (telefonu yan çevirince) açık kalmasın
    window.matchMedia("(max-width: 768px)").addEventListener("change", function () {
        setOpen(false);
    });

    // Bulunduğun sayfayı menüde işaretle
    const page = location.pathname.split("/").pop() || "index.html";
    const current = nav.querySelector('a[href="' + page + '"]');
    if (current) current.setAttribute("aria-current", "page");
})();
