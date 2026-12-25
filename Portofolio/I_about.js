
document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       ABOUT - DOOM IMAGE EFFECT
    ========================================= */

    // DEKLARASIKAN ELEMEN TERLEBIH DAHULU
    const aboutPhoto = document.querySelector(".about-photo");
    const doomImage = document.querySelector(".doom-image");

    // BARU GUNAKAN VARIABELNYA
    if (aboutPhoto && doomImage) {

        console.log("DOOM EFFECT INITIALIZED");

        const radius = 110;

        function updateDoom(event) {

            const rect = doomImage.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const mask = `
                radial-gradient(
                    circle ${radius}px at ${x}px ${y}px,
                    black 0%,
                    black 35%,
                    transparent 100%
                )
            `;

            doomImage.style.webkitMaskImage = mask;
            doomImage.style.maskImage = mask;
        }

        function resetDoom() {

            const mask = `
                radial-gradient(
                    circle 0px at 50% 50%,
                    black 0%,
                    transparent 100%
                )
            `;

            doomImage.style.webkitMaskImage = mask;
            doomImage.style.maskImage = mask;
        }

        resetDoom();

        aboutPhoto.addEventListener("mousemove", updateDoom);

        aboutPhoto.addEventListener("mouseleave", resetDoom);

    } else {

        console.error("Elemen foto tidak ditemukan!");

    }

    /* =========================================
       ABOUT - EXPERIENCE POPUP
    ========================================= */

    const experienceCards = document.querySelectorAll(".experience-card");

    const modal = document.getElementById("experienceModal");
    const closeButton = document.getElementById("closeExperience");
    const aboutPage = document.getElementById("about");

    const modalTitle = document.getElementById("modalTitle");
    const modalRole = document.getElementById("modalRole");
    const modalDate = document.getElementById("modalDate");
    const modalDescription = document.getElementById("modalDescription");

    if (
        modal &&
        closeButton &&
        aboutPage &&
        modalTitle &&
        modalRole &&
        modalDate &&
        modalDescription
    ) {

        let savedScrollPosition = 0;
        let previousFocus = null;

        modal.setAttribute("role", "dialog");
        modal.setAttribute("aria-modal", "true");

        function restoreScroll() {
            aboutPage.scrollTop = savedScrollPosition;
        }

        function openExperience(card) {

            savedScrollPosition = aboutPage.scrollTop;
            previousFocus = document.activeElement;

            modalTitle.textContent = card.dataset.title || "";
            modalRole.textContent = card.dataset.role || "";
            modalDate.textContent = card.dataset.date || "";
            modalDescription.textContent =
                card.dataset.description || "";

            modal.classList.add("active");
            modal.setAttribute("aria-hidden", "false");

            closeButton.focus();

            requestAnimationFrame(restoreScroll);
        }

        function closeExperience() {

            modal.classList.remove("active");
            modal.setAttribute("aria-hidden", "true");

            requestAnimationFrame(function() {

                restoreScroll();

                if (previousFocus) {
                    previousFocus.focus();
                }

            });
        }

        experienceCards.forEach(function(card) {

            card.setAttribute("tabindex", "0");
            card.setAttribute("role", "button");

            card.addEventListener("click", function() {
                openExperience(card);
            });

            card.addEventListener("keydown", function(event) {

                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {

                    event.preventDefault();
                    openExperience(card);

                }

            });

        });

        closeButton.addEventListener("click", closeExperience);

        modal.addEventListener("click", function(event) {

            if (event.target === modal) {
                closeExperience();
            }

        });

        document.addEventListener("keydown", function(event) {

            if (
                event.key === "Escape" &&
                modal.classList.contains("active")
            ) {

                closeExperience();

            }

        });

    }

});
