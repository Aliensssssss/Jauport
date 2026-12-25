
document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       1. PORTFOLIO DATA
    ========================================= */

    const portfolioData = {

        projects: {
            title: "My Projects",
            description: "Projects that I have worked on",

            items: [
                {
                    title: "Controlling 10 Mode LED using Andoroid Apk",
                    description: "Designing an LED light control system on a vehicle using an Android app with a microcontroller connection. This system can control the LED lights and choose from 10 different modes through the app.",
                    image: "Project/pj2.png"
                },
                {
                    title: "GPS tracking device",
                    description: "Designing and making a GPS Tracking Device based on the Esp32 microcontroller by using a GPS module to get location data and a GSM module to send location information periodically",
                    image: "Project/pj.png"
                },
                {
                    title: "Robot ARM 4 DOF",
                    description: "Designing and building a 4-DOF robotic arm using Artificial Neural Network methods to optimize the packaging process. This project involves microcontroller programming, sensor integration, and controlling the robot's movements so that object handling and packaging can run automatically.",
                    image: "Project/pj4.png"
                }
            ]
        },
            certificates: {
                title: "My Certificates",
                description: "Some certificates that I have received",

                items: [
                    {
                        title: "Certificate 01",
                        description: "My Certificate 01",
                        image: "Sertifikat/Sertif1.JPG"
                    },
                    {
                        title: "Certificate 02",
                        description: "My Certificate 02",
                        image: "Sertifikat/Sertif2.jpg"
                    },
                    {
                        title: "Certificate 03",
                        description: "My Certificate 03",
                        image: "Sertifikat/Sertif3.JPG"
                    },
                    {
                        title: "Certificate 04",
                        description: "My Certificate 04",
                        image: "Sertifikat/Sertif4.png"
                    },
                    {
                        title: "Certificate 05",
                        description: "My Certificate 05",
                        image: "Sertifikat/Sertif5.png"
                    },
                    {
                        title: "Certificate 06",
                        description: "My Certificate 06",
                        image: "Sertifikat/Sertif6.png"
                    },
                    {
                        title: "Certificate 07",
                        description: "My Certificate 07",
                        image: "Sertifikat/Sertif7.png"
                    },
                    {
                        title: "Certificate 08",
                        description: "My Certificate 08",
                        image: "Sertifikat/Sertif8.png"
                    },
                    {
                        title: "Certificate 09",
                        description: "My Certificate 09",
                        image: "Sertifikat/Sertif9.jpeg"
                    }
                ]
            },

            awards: {
                title: "Documentation of activities",
                description: "Here you can see a little bit of my college activities",

                items: [
                    {
                        title: "Model Student",
                        description: "group photo of students wearing workshop clothes in preparation for practical classes",
                        image: "Dokumentasi/dok1.jpeg"
                    },
                    {
                        title: "Automation Engineering B class assignment",
                        description: "doing PLC & HMI practice assignments in the PLC applications subject",
                        image: "Dokumentasi/dok2.jpg"
                    },
                    {
                        title: "Futsal Tournament",
                        description: "representing Automation Engineering in participating in a futsal tournament outside the campus organized by IPMKR Surabaya",
                        image: "Dokumentasi/dok3.jpeg"
                    },
                    {
                        title: "Robot Competition",
                        description: "participating in the national level robot competition organized by Puspresnas",
                        image: "Dokumentasi/dok4.jpeg"
                    },
                    {
                        title: "Last day of KRI",
                        description: "bringing home 1 trophy back to campus along with 2 cute robots",
                        image: "Dokumentasi/dok5.jpeg"
                    },
                    {
                        title: "Intership at PT Eyro Digital",
                        description: "working on a GPS device based on a microcontroller",
                        image: "Dokumentasi/dok6.jpeg"
                    },
                    {
                        title: "GPS Tracking Device PCB Production",
                        description: "completed the production of 500 GPS Tracking Device, including component assembly, inspection and functional testing",
                        image: "Dokumentasi/dok7.jpeg"
                    },
                    {
                        title: "Inter department event committee",
                        description: "organize an inter batch futsal tournament within the department",
                        image: "Dokumentasi/dok8.jpg"
                    },
                    {
                        title: "First day as on Intern",
                        description: "group photo on the way to the Grasberg mine",
                        image: "Dokumentasi/dok9.jpg"
                    },
                    {
                        title: "Last Day as on Intern",
                        description: "final internship project presentation and farewell greetings with electrical technicians",
                        image: "Dokumentasi/dok10.png"
                    },
                    {
                        title: "Graduation Celebration",
                        description: "celebrating the graduation moment together with Artship members, capturing friendship, teamwork and unforgettable memories throughout our college journey",
                        image: "Dokumentasi/dok11.jpeg"
                    }
                ]
            }

    };


    /* =========================================
       2. ELEMENT SELECTORS
    ========================================= */

    const folderItems = document.querySelectorAll(
        "#portfolio .folder-item"
    );

    const portfolioModal = document.getElementById(
        "portfolio-modal"
    );

    const modalTitle = document.getElementById(
        "modal-title"
    );

    const modalDescription = document.getElementById(
        "modal-description"
    );

    const portfolioGallery = document.getElementById(
        "portfolio-gallery"
    );

    const modalClose = document.getElementById(
        "modal-close"
    );

    const documentPreview = document.getElementById(
        "document-preview"
    );

    const previewClose = document.getElementById(
        "preview-close"
    );

    const previewContent = document.getElementById(
        "preview-content"
    );

    const galleryPrev = document.getElementById(
        "gallery-prev"
    );

    const galleryNext = document.getElementById(
        "gallery-next"
    );

    const galleryCounter = document.getElementById(
        "gallery-counter"
    );


    /* =========================================
       3. CHECK REQUIRED HTML ELEMENTS
    ========================================= */

    if (
        !portfolioModal ||
        !modalTitle ||
        !modalDescription ||
        !portfolioGallery ||
        !modalClose ||
        !documentPreview ||
        !previewClose ||
        !previewContent
    ) {

        console.error(
            "Portfolio error: Periksa kembali ID HTML bagian Portfolio."
        );

        return;
    }


    /* =========================================
       4. GLOBAL VARIABLES
    ========================================= */

    let currentFolder = "";
    let currentItems = [];

    let previousBodyOverflow = "";

    let resizeTimeout = null;


    /* =========================================
       5. BODY SCROLL CONTROL
    ========================================= */

    function lockBodyScroll() {

        if (
            !portfolioModal.classList.contains("active") &&
            !documentPreview.classList.contains("active")
        ) {

            previousBodyOverflow = document.body.style.overflow;

        }

        document.body.style.overflow = "hidden";

    }


    function restoreBodyScroll() {

        if (
            portfolioModal.classList.contains("active") ||
            documentPreview.classList.contains("active")
        ) {

            document.body.style.overflow = "hidden";

        } else {

            document.body.style.overflow = previousBodyOverflow;

        }

    }


    /* =========================================
       6. OPEN PORTFOLIO FOLDER
    ========================================= */

    function openPortfolioFolder(folderName) {

        const folderData = portfolioData[folderName];

        if (!folderData) {

            console.error(
                "Portfolio folder tidak ditemukan:",
                folderName
            );

            return;

        }


        currentFolder = folderName;
        currentItems = folderData.items;


        /* UPDATE MODAL HEADER */

        modalTitle.textContent = folderData.title;

        modalDescription.textContent =
            folderData.description;


        /* RESET GALLERY */

        portfolioGallery.innerHTML = "";

        portfolioGallery.className = "portfolio-gallery";

        portfolioGallery.scrollLeft = 0;


        /* SET GALLERY CATEGORY */

        if (folderName === "projects") {

            portfolioGallery.classList.add(
                "projects-gallery"
            );

        } else {

            portfolioGallery.classList.add(
                "slider-gallery"
            );

            if (folderName === "certificates") {

                portfolioGallery.classList.add(
                    "certificates-gallery"
                );

            }

            if (folderName === "awards") {

                portfolioGallery.classList.add(
                    "awards-gallery"
                );

            }

        }


        /* GENERATE GALLERY ITEMS */

        folderData.items.forEach(function (item) {

            const galleryItem = document.createElement("div");

            galleryItem.className = "gallery-item";


            /* IMAGE CONTAINER */

            const imageContainer = document.createElement("div");

            imageContainer.className = "gallery-image";


            const image = document.createElement("img");

            image.src = item.image;

            image.alt = item.title;

            image.loading = "lazy";


            /* IMAGE ERROR FALLBACK */

            image.addEventListener("error", function () {

                imageContainer.innerHTML =
                    '<i class="bi bi-file-earmark-image"></i>';

            }, { once: true });


            imageContainer.appendChild(image);

            galleryItem.appendChild(imageContainer);



                /* PROJECTS AND AWARDS CARD CONTENT */

                if (
                    folderName === "projects" ||
                    folderName === "awards"
                ) {

                    const title = document.createElement("h3");

                    title.textContent = item.title;


                    const description = document.createElement("p");

                    description.textContent = item.description || "";


                    galleryItem.appendChild(title);

                    galleryItem.appendChild(description);

                }
            /* OPEN DOCUMENT PREVIEW */

                // AWARDS: DISABLE IMAGE PREVIEW / ZOOM
                if (folderName !== "awards") {

                    galleryItem.addEventListener("click", function () {

                        openDocument(item);

                    });

}


            portfolioGallery.appendChild(galleryItem);

        });


        /* RESET GALLERY NAVIGATION */

        if (galleryPrev) {

            galleryPrev.classList.remove("visible");

        }

        if (galleryNext) {

            galleryNext.classList.remove("visible");

        }


        if (galleryCounter) {

            galleryCounter.textContent = "";

        }


        /* OPEN MODAL */

        portfolioModal.classList.add("active");

        portfolioModal.setAttribute("aria-hidden", "false");

        lockBodyScroll();


        /* UPDATE GALLERY AFTER RENDER */

        requestAnimationFrame(function () {

            portfolioGallery.scrollLeft = 0;

            updateGalleryNavigation();

            updateGalleryCounter();

        });

    }


    /* =========================================
       7. FOLDER CLICK & KEYBOARD
    ========================================= */

    folderItems.forEach(function (folder) {

        folder.addEventListener("click", function () {

            const folderName = this.dataset.folder;

            openPortfolioFolder(folderName);

        });


        folder.addEventListener("keydown", function (e) {

            if (
                e.key === "Enter" ||
                e.key === " "
            ) {

                e.preventDefault();

                const folderName = this.dataset.folder;

                openPortfolioFolder(folderName);

            }

        });

    });


    /* =========================================
       8. GALLERY LEFT & RIGHT NAVIGATION
    ========================================= */

    function scrollGallery(direction) {

        const firstItem = portfolioGallery.querySelector(
            ".gallery-item"
        );

        if (!firstItem) return;


        const styles = getComputedStyle(portfolioGallery);

        const gap = parseFloat(styles.columnGap) ||
                    parseFloat(styles.gap) ||
                    0;


        const scrollAmount =
            firstItem.getBoundingClientRect().width + gap;


        portfolioGallery.scrollBy({

            left: direction * scrollAmount,

            behavior: "smooth"

        });

    }


    if (galleryNext) {

        galleryNext.addEventListener("click", function (e) {

            e.preventDefault();

            e.stopPropagation();

            scrollGallery(1);

        });

    }


    if (galleryPrev) {

        galleryPrev.addEventListener("click", function (e) {

            e.preventDefault();

            e.stopPropagation();

            scrollGallery(-1);

        });

    }


    /* =========================================
       9. GALLERY NAVIGATION STATE
    ========================================= */

    function updateGalleryNavigation() {

        if (!galleryPrev || !galleryNext) return;


        /* PROJECTS USE GRID */

        if (currentFolder === "projects") {

            galleryPrev.classList.remove("visible");

            galleryNext.classList.remove("visible");

            return;

        }


        const maxScroll = Math.max(
            0,
            portfolioGallery.scrollWidth -
            portfolioGallery.clientWidth
        );


        /* SHOW ARROWS ONLY IF SCROLLABLE */

        const canScroll = maxScroll > 3;


        galleryPrev.classList.toggle(
            "visible",
            canScroll
        );

        galleryNext.classList.toggle(
            "visible",
            canScroll
        );


        if (!canScroll) {

            galleryPrev.disabled = true;

            galleryNext.disabled = true;

            return;

        }


        /* UPDATE BUTTON DISABLED STATE */

        galleryPrev.disabled =
            portfolioGallery.scrollLeft <= 2;


        galleryNext.disabled =
            portfolioGallery.scrollLeft >= maxScroll - 2;

    }


    /* =========================================
       10. GALLERY COUNTER
    ========================================= */

    function updateGalleryCounter() {

        if (!galleryCounter) return;


        if (currentFolder === "projects") {

            galleryCounter.textContent = "";

            return;

        }


        const total = currentItems.length;

        const firstItem = portfolioGallery.querySelector(
            ".gallery-item"
        );


        if (!firstItem || total === 0) {

            galleryCounter.textContent = "";

            return;

        }


        const styles = getComputedStyle(portfolioGallery);

        const gap = parseFloat(styles.columnGap) ||
                    parseFloat(styles.gap) ||
                    0;


        const itemWidth =
            firstItem.getBoundingClientRect().width + gap;


        if (itemWidth <= 0) return;


        const currentPosition = Math.round(
            portfolioGallery.scrollLeft / itemWidth
        );


        const currentNumber = Math.min(
            currentPosition + 1,
            total
        );


        galleryCounter.textContent =
            `${currentNumber} / ${total}`;

    }


    /* =========================================
       11. GALLERY SCROLL EVENT
    ========================================= */

    portfolioGallery.addEventListener("scroll", function () {

        updateGalleryNavigation();

        updateGalleryCounter();

    });


    /* =========================================
       12. WINDOW RESIZE EVENT
    ========================================= */

    window.addEventListener("resize", function () {

        clearTimeout(resizeTimeout);

        resizeTimeout = setTimeout(function () {

            updateGalleryNavigation();

            updateGalleryCounter();

        }, 150);

    });


    /* =========================================
       13. CLOSE PORTFOLIO MODAL
    ========================================= */

    function closePortfolioModal() {

        portfolioModal.classList.remove("active");

        portfolioModal.setAttribute("aria-hidden", "true");


        /* CLOSE PREVIEW TOO */

        documentPreview.classList.remove("active");

        documentPreview.setAttribute("aria-hidden", "true");

        previewContent.innerHTML = "";


        restoreBodyScroll();

    }


    modalClose.addEventListener("click", function (e) {

        e.preventDefault();

        e.stopPropagation();

        closePortfolioModal();

    });


    /* CLICK OUTSIDE MODAL */

    portfolioModal.addEventListener("click", function (e) {

        if (e.target === portfolioModal) {

            closePortfolioModal();

        }

    });


    /* =========================================
       14. OPEN DOCUMENT PREVIEW
    ========================================= */

    function openDocument(item) {

        previewContent.innerHTML = "";


        const image = document.createElement("img");

        image.src = item.image;

        image.alt = item.title;


        /* IMAGE ERROR FALLBACK */

        image.addEventListener("error", function () {

            const fallback = document.createElement("div");

            fallback.className = "preview-text";


            const icon = document.createElement("i");

            icon.className = "bi bi-file-earmark-image";


            const heading = document.createElement("h2");

            heading.textContent = item.title;


            const message = document.createElement("p");

            message.textContent =
                "Image file not found. Please check the image location.";


            fallback.appendChild(icon);

            fallback.appendChild(heading);

            fallback.appendChild(message);


            previewContent.innerHTML = "";

            previewContent.appendChild(fallback);

        }, { once: true });


        previewContent.appendChild(image);


        /* OPEN PREVIEW */

        documentPreview.classList.add("active");

        documentPreview.setAttribute("aria-hidden", "false");


        lockBodyScroll();

    }

    /* =========================================
       15. CLOSE DOCUMENT PREVIEW
    ========================================= */

    function closeDocumentPreview() {

        documentPreview.classList.remove("active");

        documentPreview.setAttribute("aria-hidden", "true");


        previewContent.innerHTML = "";


        restoreBodyScroll();

    }


    previewClose.addEventListener("click", function (e) {

        e.preventDefault();

        e.stopPropagation();

        closeDocumentPreview();

    });


    /* CLICK OUTSIDE PREVIEW */

    documentPreview.addEventListener("click", function (e) {

        if (e.target === documentPreview) {

            closeDocumentPreview();

        }

    });


    /* =========================================
       16. ESCAPE KEY
    ========================================= */

    document.addEventListener("keydown", function (e) {

        if (e.key !== "Escape") return;


        if (documentPreview.classList.contains("active")) {

            closeDocumentPreview();

        } else if (
            portfolioModal.classList.contains("active")
        ) {

            closePortfolioModal();

        }

    });


    /* =========================================
       17. INITIALIZATION
    ========================================= */

    portfolioModal.setAttribute("aria-hidden", "true");

    documentPreview.setAttribute("aria-hidden", "true");


    if (galleryPrev) {

        galleryPrev.classList.remove("visible");

    }

    if (galleryNext) {

        galleryNext.classList.remove("visible");

    }


    console.log(
        "Portfolio Folder System Loaded Successfully!"
    );

});
