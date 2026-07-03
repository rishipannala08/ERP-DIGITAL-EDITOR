document.addEventListener("DOMContentLoaded", () => {
    // 1. Sticky Navigation Scroll Effect
    const header = document.querySelector(".main-header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // 2. Navigation Active State on Scroll (Spy Scroll)
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 120) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("active");
            }
        });
    });

    // 3. Mobile Navigation Drawer Toggle
    const mobileNavToggle = document.getElementById("mobileNavToggle");
    const mobileDrawer = document.getElementById("mobileDrawer");
    const mobileDrawerClose = document.getElementById("mobileDrawerClose");
    const mobileDrawerLinks = document.querySelectorAll(".mobile-drawer-link");

    function openDrawer() {
        mobileDrawer.classList.add("open");
    }

    function closeDrawer() {
        mobileDrawer.classList.remove("open");
    }

    if (mobileNavToggle) {
        mobileNavToggle.addEventListener("click", openDrawer);
    }
    
    if (mobileDrawerClose) {
        mobileDrawerClose.addEventListener("click", closeDrawer);
    }

    mobileDrawerLinks.forEach(link => {
        link.addEventListener("click", closeDrawer);
    });

    // 4. Video Player Custom Play Logic
    const videoWrapper = document.getElementById("videoWrapper");
    const introVideo = document.getElementById("introVideo");
    const videoOverlay = document.getElementById("videoOverlay");

    if (videoWrapper && introVideo && videoOverlay) {
        videoWrapper.addEventListener("click", () => {
            if (introVideo.paused) {
                introVideo.play();
                introVideo.setAttribute("controls", "true");
                videoOverlay.classList.add("hidden");
            } else {
                introVideo.pause();
                introVideo.removeAttribute("controls");
                videoOverlay.classList.remove("hidden");
            }
        });

        introVideo.addEventListener("ended", () => {
            introVideo.removeAttribute("controls");
            videoOverlay.classList.remove("hidden");
            introVideo.load();
        });
    }

    // 5. Portfolio Category Filter Logic
    const filterButtons = document.querySelectorAll(".filter-btn");
    const portfolioItems = document.querySelectorAll(".portfolio-item");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            portfolioItems.forEach(item => {
                item.style.opacity = "0";
                item.style.transform = "scale(0.85)";
                
                setTimeout(() => {
                    if (filterValue === "all" || item.classList.contains(filterValue)) {
                        item.classList.remove("hidden");
                        setTimeout(() => {
                            item.style.opacity = "1";
                            item.style.transform = "scale(1)";
                        }, 50);
                    } else {
                        item.classList.add("hidden");
                    }
                }, 300);
            });
        });
    });

    // 6. Pricing Tab Layout Switching Logic
    const tabButtons = document.querySelectorAll(".pricing-tab-btn");
    const tabContents = document.querySelectorAll(".pricing-tab-content");

    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            tabButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const tabId = btn.getAttribute("data-tab");

            tabContents.forEach(content => {
                content.classList.remove("active");
                if (content.getAttribute("id") === tabId) {
                    content.classList.add("active");
                }
            });
        });
    });

    // 7. Trust Stats Numbers Count Animation
    const statsSection = document.getElementById("why-choose");
    const counterElements = document.querySelectorAll(".counter-number");
    let animated = false;

    function startCounting(el) {
        const target = parseInt(el.getAttribute("data-target"), 10);
        const duration = 2000;
        const stepTime = Math.max(Math.floor(duration / target), 15);
        let current = 0;

        const timer = setInterval(() => {
            current += Math.ceil(target / (duration / stepTime));
            if (current >= target) {
                el.innerText = target;
                clearInterval(timer);
            } else {
                el.innerText = current;
            }
        }, stepTime);
    }

    if (statsSection && counterElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    counterElements.forEach(el => startCounting(el));
                    animated = true;
                }
            });
        }, { threshold: 0.2 });

        observer.observe(statsSection);
    }
});
