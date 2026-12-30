
/* ==========================================================
   ONE POINT PLUMBING & MAINTENANCE
   WEBSITE INTERACTIONS & ANIMATIONS
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =================================
       01. PAGE LOADER
    ================================= */

    const pageLoader = document.getElementById("pageLoader");

    const hideLoader = () => {
        if (pageLoader) {
            pageLoader.classList.add("loaded");
        }
    };

    window.addEventListener("load", () => {
        setTimeout(hideLoader, 700);
    });

    // Safety fallback if an image takes too long to load.
    setTimeout(hideLoader, 3000);


    /* =================================
       02. HEADER SCROLL EFFECT
    ================================= */

    const siteHeader = document.getElementById("siteHeader");

    const updateHeader = () => {
        if (!siteHeader) return;

        if (window.scrollY > 50) {
            siteHeader.classList.add("scrolled");
        } else {
            siteHeader.classList.remove("scrolled");
        }
    };

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    /* =================================
       03. MOBILE NAVIGATION
    ================================= */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");

    const closeMenu = () => {
        if (!menuToggle || !navLinks) return;

        menuToggle.classList.remove("active");
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        document.body.classList.remove("menu-open");
    };

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            document.body.classList.toggle("menu-open", isOpen);

        });

        // Close menu when a navigation link is selected.
        navItems.forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        // Close menu when clicking outside it.
        document.addEventListener("click", event => {

            const clickedInsideMenu = navLinks.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMenu();
            }

        });

        // Close menu when Escape is pressed.
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        // Reset navigation when switching back to desktop.
        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });

    }


    /* =================================
       04. SCROLL REVEAL ANIMATIONS
    ================================= */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    /* =================================
       05. STAGGERED SERVICE ANIMATIONS
    ================================= */

    const serviceCards = document.querySelectorAll(".service-card");

    serviceCards.forEach((card, index) => {

        card.style.transitionDelay = `${(index % 3) * 100}ms`;

    });


    /* =================================
       06. ACTIVE NAVIGATION LINK
    ================================= */

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const sectionId = entry.target.getAttribute("id");

                        navItems.forEach(link => {

                            const target = link.getAttribute("href");

                            link.classList.toggle(
                                "active",
                                target === `#${sectionId}`
                            );

                        });

                    }

                });

            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }


    /* =================================
       07. PROJECT IMAGE HOVER EFFECT
    ================================= */

    const projectItems = document.querySelectorAll(".project-item");

    projectItems.forEach(item => {

        const projectImage = item.querySelector(".project-image");

        if (!projectImage) return;

        item.addEventListener("mouseenter", () => {
            projectImage.style.filter = "brightness(1.12)";
        });

        item.addEventListener("mouseleave", () => {
            projectImage.style.filter = "brightness(1)";
        });

    });


    /* =================================
       08. BUTTON INTERACTION
    ================================= */

    const buttons = document.querySelectorAll(
        ".button, .nav-cta, .footer-cta"
    );

    buttons.forEach(button => {

        button.addEventListener("mouseenter", () => {
            button.style.willChange = "transform";
        });

        button.addEventListener("mouseleave", () => {
            button.style.willChange = "auto";
        });

    });


    /* =================================
       09. QUOTATION FORM
    ================================= */

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm && formStatus) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            /*
             * The business WhatsApp number and email
             * have not yet been confirmed.
             *
             * Do not pretend that an enquiry was sent.
             * The form will be connected once the
             * business contact details are available.
             */

            formStatus.textContent =
                "Your details are ready, but online enquiry submission has not been connected yet.";

            formStatus.style.color = "#42a5ff";

        });

    }


    /* =================================
       10. CURRENT YEAR
    ================================= */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* =================================
       11. SMOOTH INTERNAL NAVIGATION
    ================================= */

    const internalLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    internalLinks.forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (!targetElement) return;

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    /* =================================
       12. PAGE READY
    ================================= */

    document.body.classList.add("website-ready");

    console.log(
        "%c ONE POINT PLUMBING & MAINTENANCE ",
        "background:#168bff;color:white;padding:10px;font-weight:bold;"
    );

    console.log("Website interactions successfully initialised.");

});
