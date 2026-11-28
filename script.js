
/* =====================================================
   JOVIXA — DESIGN. DEVELOP. INSPIRE.
   Main JavaScript File
===================================================== */


/* =====================================================
   1. MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    // Close menu after clicking a navigation link

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });


    // Close menu when clicking outside

    document.addEventListener("click", event => {

        const clickedInsideMenu = navLinks.contains(event.target);

        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

    });


    // Close menu using Escape

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


/* =====================================================
   2. AUTOMATIC COPYRIGHT YEAR
===================================================== */

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* =====================================================
   3. PROJECT CATEGORY FILTERING
===================================================== */

const filterButtons = document.querySelectorAll(".filter-btn");

const projectCards = document.querySelectorAll(".project-card");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Get selected category

        const selectedCategory = button.dataset.filter;


        // Remove active class from all buttons

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        // Activate clicked button

        button.classList.add("active");


        // Show or hide projects

        projectCards.forEach(card => {

            const projectCategory = card.dataset.category;

            const shouldShow =
                selectedCategory === "all" ||
                selectedCategory === projectCategory;


            if (shouldShow) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


/* =====================================================
   4. PROJECT IMAGE LIGHTBOX
===================================================== */

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxCaption = document.getElementById("lightboxCaption");

const lightboxCounter = document.getElementById("lightboxCounter");

const lightboxClose = document.getElementById("lightboxClose");

const lightboxPrev = document.getElementById("lightboxPrev");

const lightboxNext = document.getElementById("lightboxNext");


const projectImages = document.querySelectorAll(".project-image");

let currentImageIndex = 0;

let visibleImages = [];

let previousFocusedElement = null;


/* Get images belonging to visible projects */

function getVisibleImages() {

    return Array.from(projectImages).filter(imageButton => {

        const projectCard = imageButton.closest(".project-card");

        return projectCard &&
            !projectCard.classList.contains("hidden") &&
            imageButton.querySelector("img");

    });

}


/* Update the lightbox */

function updateLightbox() {

    visibleImages = getVisibleImages();

    if (!visibleImages.length) return;


    const currentButton = visibleImages[currentImageIndex];

    const image = currentButton.querySelector("img");


    if (!image) return;


    // Display image

    lightboxImage.src = image.src;

    lightboxImage.alt = image.alt;


    // Display image caption

    lightboxCaption.textContent = image.alt || "JOVIXA Project";


    // Display image counter

    lightboxCounter.textContent =
        `${currentImageIndex + 1} / ${visibleImages.length}`;

}


/* Open lightbox */

function openLightbox(index) {

    visibleImages = getVisibleImages();

    if (!visibleImages.length) return;


    currentImageIndex = index;

    previousFocusedElement = document.activeElement;

    updateLightbox();


    lightbox.classList.add("active");

    lightbox.setAttribute("aria-hidden", "false");


    // Prevent background scrolling

    document.body.style.overflow = "hidden";


    lightboxClose.focus();

}


/* Close lightbox */

function closeLightbox() {

    if (!lightbox) return;


    lightbox.classList.remove("active");

    lightbox.setAttribute("aria-hidden", "true");


    // Restore background scrolling

    document.body.style.overflow = "";


    // Return focus to the previously selected image

    if (previousFocusedElement) {

        previousFocusedElement.focus();

    }

}


/* Show next image */

function showNextImage() {

    visibleImages = getVisibleImages();

    if (!visibleImages.length) return;


    currentImageIndex++;

    if (currentImageIndex >= visibleImages.length) {

        currentImageIndex = 0;

    }

    updateLightbox();

}


/* Show previous image */

function showPreviousImage() {

    visibleImages = getVisibleImages();

    if (!visibleImages.length) return;


    currentImageIndex--;

    if (currentImageIndex < 0) {

        currentImageIndex = visibleImages.length - 1;

    }

    updateLightbox();

}


/* Attach click events to project screenshots */

projectImages.forEach(imageButton => {

    imageButton.addEventListener("click", () => {

        const images = getVisibleImages();

        const index = images.indexOf(imageButton);

        if (index !== -1) {

            openLightbox(index);

        }

    });

});


/* Lightbox controls */

if (lightboxClose) {

    lightboxClose.addEventListener("click", closeLightbox);

}


if (lightboxNext) {

    lightboxNext.addEventListener("click", showNextImage);

}


if (lightboxPrev) {

    lightboxPrev.addEventListener("click", showPreviousImage);

}


/* Close when clicking outside the image */

if (lightbox) {

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });

}


/* =====================================================
   5. KEYBOARD NAVIGATION
===================================================== */

document.addEventListener("keydown", event => {

    if (!lightbox || !lightbox.classList.contains("active")) {

        return;

    }


    if (event.key === "Escape") {

        closeLightbox();

    }


    if (event.key === "ArrowRight") {

        showNextImage();

    }


    if (event.key === "ArrowLeft") {

        showPreviousImage();

    }

});


/* =====================================================
   6. MOBILE SWIPE NAVIGATION
===================================================== */

let touchStartX = 0;

let touchEndX = 0;


if (lightbox) {

    lightbox.addEventListener("touchstart", event => {

        touchStartX = event.changedTouches[0].screenX;

    }, { passive: true });


    lightbox.addEventListener("touchend", event => {

        touchEndX = event.changedTouches[0].screenX;

        const swipeDistance = touchEndX - touchStartX;

        const minimumSwipeDistance = 50;


        if (Math.abs(swipeDistance) < minimumSwipeDistance) {

            return;

        }


        if (swipeDistance < 0) {

            showNextImage();

        } else {

            showPreviousImage();

        }

    }, { passive: true });

}


/* =====================================================
   7. CONTACT FORM
===================================================== */

const contactForm = document.getElementById("contactForm");

const formNote = document.getElementById("formNote");


if (contactForm) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();


        // Collect form information

        const visitorName =
            document.getElementById("visitorName").value.trim();

        const visitorEmail =
            document.getElementById("visitorEmail").value.trim();

        const visitorSubject =
            document.getElementById("visitorSubject").value.trim();

        const visitorMessage =
            document.getElementById("visitorMessage").value.trim();


        // Validate fields

        if (
            !visitorName ||
            !visitorEmail ||
            !visitorSubject ||
            !visitorMessage
        ) {

            if (formNote) {

                formNote.textContent =
                    "Please complete all fields before sending.";

            }

            return;

        }


        // Validate email format

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!emailPattern.test(visitorEmail)) {

            if (formNote) {

                formNote.textContent =
                    "Please enter a valid email address.";

            }

            return;

        }


        // Prepare email

        const recipient = "insightwebinar91@gmail.com";

        const subject = encodeURIComponent(
            visitorSubject
        );


        const body = encodeURIComponent(

            "Hello JOVIXA,\n\n" +

            "My name is: " + visitorName + "\n" +

            "My email: " + visitorEmail + "\n\n" +

            "Message:\n" + visitorMessage + "\n\n" +

            "Sent through the JOVIXA portfolio website."

        );


        // Create email application link

        const emailLink =
            `mailto:${recipient}?subject=${subject}&body=${body}`;


        if (formNote) {

            formNote.textContent =
                "Opening your email application. Please send the prepared message there.";

        }


        // Open email application

        window.location.href = emailLink;

    });

}


/* =====================================================
   8. ACTIVE NAVIGATION SECTION
===================================================== */

const sections = document.querySelectorAll("main section[id]");

const navigationLinks =
    document.querySelectorAll(".nav-links a[href^='#']");


if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;


                const activeSection = entry.target.id;


                navigationLinks.forEach(link => {

                    const target = link.getAttribute("href");

                    link.classList.toggle(
                        "current-page",
                        target === `#${activeSection}`
                    );

                });

            });

        },

        {
            root: null,
            threshold: 0,
            rootMargin: "-25% 0px -65% 0px"
        }

    );


    sections.forEach(section => {

        sectionObserver.observe(section);

    });

}


/* =====================================================
   9. JOVIXA INITIALIZATION
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log(
        "%c JOVIXA ",
        "background:#142b50;color:#ffffff;font-size:20px;font-weight:bold;padding:8px;"
    );

    console.log(
        "%c DESIGN. DEVELOP. INSPIRE. ",
        "color:#ed3048;font-size:13px;font-weight:bold;"
    );

    console.log(
        "Welcome to JOVIXA. Creative web design and development."
    );

});
