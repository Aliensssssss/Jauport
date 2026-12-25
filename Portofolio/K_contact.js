
/* =========================================
   CONTACT JAVASCRIPT
========================================= */

// Menunggu halaman selesai dimuat
document.addEventListener("DOMContentLoaded", function () {

    // Mengambil semua social item
    const socialItems = document.querySelectorAll(
        "#contact .social-item"
    );

    // Efek ketika social media diklik
    socialItems.forEach(function (item) {

        item.addEventListener("click", function () {

            console.log(
                "Membuka social media:",
                item.querySelector("h3").textContent
            );

        });

    });


    // Animasi card saat halaman dibuka
    const contactCard = document.querySelector(
        "#contact .contact-card"
    );

    if (contactCard) {
        contactCard.style.opacity = "1";
    }

});
