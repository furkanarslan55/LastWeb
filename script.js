document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("nav1");
    if (!menuToggle || !nav) return;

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
});
