document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("nav1");

    menuToggle.addEventListener("click", function () {
        nav.classList.toggle("show");

        const isOpen = nav.classList.contains("show");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

});