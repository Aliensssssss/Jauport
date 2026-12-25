
document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       NAVIGATION SYSTEM
    ========================================= */

    const navLinks = document.querySelectorAll(".nav-link");

    // Daftar halaman website
    const pageRoutes = {
        home: "1_index.html",
        about: "2_about.html",
        portfolio: "3_portofolio.html",
        contact: "4_contact.html"
    };


    /* =========================================
       ACTIVE NAVIGATION
    ========================================= */

    function setActiveNavigation() {

        const currentFile = window.location.pathname
            .split("/")
            .pop()
            .toLowerCase();

        navLinks.forEach(function (link) {

            const pageName = link.dataset.page;
            const targetFile = pageRoutes[pageName];

            const isActive =
                currentFile === targetFile.toLowerCase();

            link.classList.toggle("active", isActive);

        });

    }

    setActiveNavigation();


    /* =========================================
       NAVIGATION BUTTON (DATA-GO)
    ========================================= */

    document.addEventListener("click", function (event) {

        const button = event.target.closest("[data-go]");

        if (!button) return;

        const destination = button.dataset.go;

        // Cari alamat halaman
        const targetPage = pageRoutes[destination];

        if (!targetPage) {
            console.error(
                "Halaman tujuan tidak ditemukan:",
                destination
            );
            return;
        }

        // Pindah ke halaman tujuan
        window.location.href = targetPage;

    });


    /* =========================================
       HOME PAGE CHECK
    ========================================= */

    console.log("Home JavaScript berhasil dimuat.");

});
