// Mobile side drawer
const menuButton = document.getElementById("mobileMenuButton");
const mainNav = document.getElementById("mainNav");
const closeMenuButton = document.getElementById("mobileMenuClose");

const closeMobileMenu = () => {
    if (!menuButton || !mainNav) return;
    mainNav.classList.remove("open");
    document.body.classList.remove("mobile-menu-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
    menuButton.textContent = "☰";
};

if (menuButton && mainNav) {
    menuButton.addEventListener("click", () => {
        const isOpen = !mainNav.classList.contains("open");
        mainNav.classList.toggle("open", isOpen);
        document.body.classList.toggle("mobile-menu-open", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
        menuButton.textContent = isOpen ? "×" : "☰";
    });

    if (closeMenuButton) closeMenuButton.addEventListener("click", closeMobileMenu);

    Array.from(mainNav.querySelectorAll("a")).forEach((link) => {
        link.addEventListener("click", () => {
            if (window.matchMedia("(max-width: 760px)").matches) closeMobileMenu();
        });
    });
}

// Search
const searchPanel = document.getElementById("searchPanel");
const searchInput = searchPanel ? searchPanel.getElementsByTagName("input")[0] : null;
const searchButton = document.getElementById("searchButton");
const closeSearchButton = document.getElementById("closeSearch");

const closeSearch = () => {
    if (!searchPanel) return;
    searchPanel.classList.remove("show");
    searchPanel.setAttribute("aria-hidden", "true");
    document.body.classList.remove("search-open");
};

const toggleSearch = () => {
    if (!searchPanel) return;
    const isOpen = searchPanel.classList.toggle("show");
    searchPanel.setAttribute("aria-hidden", !isOpen);
    document.body.classList.toggle("search-open", isOpen);
    if (isOpen && searchInput) searchInput.focus();
};

if (searchButton) searchButton.addEventListener("click", toggleSearch);
if (closeSearchButton) closeSearchButton.addEventListener("click", closeSearch);

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeSearch();
        closeMobileMenu();
    }
});

// Find an element by class inside a parent element
const getFirstByClass = (parent, className) => {
    if (!parent) return null;
    return parent.getElementsByClassName(className)[0] || null;
};

// Sliders
const startSlider = (element, isCampaign = false) => {
    if (!element || typeof Swiper === "undefined") return;

    const parent = isCampaign ? element : element.parentElement;
    const pagination = getFirstByClass(parent, "swiper-pagination");
    const pauseButton = getFirstByClass(parent, "slider-pause");
    const feature = isCampaign ? null : parent.parentElement;
    const heading = feature ? getFirstByClass(feature, "feature-heading") : null;
    const headingTitle = heading ? heading.getElementsByTagName("h2")[0] : null;
    const headingSubtitle = heading ? heading.getElementsByTagName("p")[0] : null;
    const previousButton = getFirstByClass(parent, isCampaign ? "campaign-prev" : "previous");
    const nextButton = getFirstByClass(parent, isCampaign ? "campaign-next" : "next");

    const updateHeading = (swiper) => {
        if (!heading) return;
        const slide = swiper.slides[swiper.activeIndex];
        if (!slide) return;

        if (headingTitle) headingTitle.textContent = slide.dataset.title || "";
        if (headingSubtitle) headingSubtitle.textContent = slide.dataset.subtitle || "";
        const leicaMark = heading ? heading.querySelector(".feature-leica-mark") : null;
        if (leicaMark) leicaMark.classList.toggle("is-visible", slide.dataset.leica === "true");
    };

    const slider = new Swiper(element, {
        loop: true,
        speed: 850,
        slidesPerView: 1,
        autoplay: { delay: 5500, disableOnInteraction: false },
        navigation: {
            prevEl: previousButton,
            nextEl: nextButton
        },
        pagination: {
            el: pagination,
            clickable: true,
            renderBullet: (index, className) =>
                '<button class="' + className + '" type="button" aria-label="Go to slide ' +
                (index + 1) + '"><span></span></button>'
        },
        on: {
            init: updateHeading,
            slideChange: (swiper) => {
                updateHeading(swiper);
                if (!pagination) return;

                Array.from(pagination.getElementsByClassName("swiper-pagination-bullet")).map((bullet) => {
                    const bar = bullet.getElementsByTagName("span")[0];
                    if (bar) bar.style.width = "0%";
                });
            },
            autoplayTimeLeft: (swiper, timeLeft, progress) => {
                if (!pagination) return;

                const bullets = pagination.getElementsByClassName("swiper-pagination-bullet-active");
                const activeBullet = bullets[0];
                const bar = activeBullet ? activeBullet.getElementsByTagName("span")[0] : null;
                if (bar) bar.style.width = ((1 - progress) * 100) + "%";
            }
        }
    });

    if (pauseButton) {
        pauseButton.addEventListener("click", () => {
            const paused = pauseButton.getAttribute("aria-pressed") === "true";

            if (paused) {
                slider.autoplay.start();
                pauseButton.textContent = "II";
                pauseButton.setAttribute("aria-label", "Pause slideshow");
            } else {
                slider.autoplay.stop();
                pauseButton.textContent = "▶";
                pauseButton.setAttribute("aria-label", "Resume slideshow");
            }

            pauseButton.setAttribute("aria-pressed", !paused);
        });
    }
};

Array.from(document.getElementsByClassName("slider-window")).map((element) => {
    if (element.classList.contains("swiper")) startSlider(element);
});

Array.from(document.getElementsByClassName("campaign-slider")).map((element) => {
    if (element.classList.contains("swiper")) startSlider(element, true);
});

// Newsletter
const newsletter = document.getElementById("newsletterForm");
const formMessage = document.getElementById("formMessage");

if (newsletter && formMessage) {
    newsletter.addEventListener("submit", (event) => {
        event.preventDefault();
        formMessage.textContent = "Demo mode: your email was not sent or stored because no newsletter service is connected.";
        newsletter.reset();
    });
}

// Product lists used by the Mobile and Wearables menus
const mobileSets = {
    xiaomi: ["All Xiaomi Series", ["Xiaomi 18 Pro Max|p1.webp|new", "Xiaomi 18 Pro|p2.webp|new", "Xiaomi 17T Pro|p3.webp", "Xiaomi 17T|p4.webp", "Xiaomi 17 Ultra|p5.webp"]],
    redmi: ["All REDMI Series", ["REDMI Note 17 Pro Max 5G|p6.webp", "REDMI Note 17 Pro 5G|p7.webp", "REDMI 17 5G|p8.webp", "REDMI 17|p9.webp", "REDMI Note 15 Pro+ 5G|p10.webp"]],
    poco: ["All POCO Phones", ["POCO F9 Ultra|p11.webp", "POCO F9 Pro|p12.webp", "POCO M8 Pro 5G|p13.webp", "POCO X8 Pro Max|p14.webp", "POCO F8 Ultra|p15.webp"]],
    tablets: ["All Tablet", ["Xiaomi Pad 8 Pro|p16.webp", "Xiaomi Pad 6S Pro 12.4|p17.webp", "REDMI Pad 2 Pro 5G|p18.webp", "REDMI Pad 2 Play Bundle|p19.webp", "POCO Pad X1|p20.webp"]]
};

const wearableSets = {
    watches: ["All Smart Watch", true, ["Xiaomi Watch S5 41mm|f5b6285b7fa2c03b54fb5e2b525e1824.webp|new", "Xiaomi Watch S5 46mm|93e327630df9bd89b6e9052c0e69069b.webp", "REDMI Watch 6|c54f1f3cc8f6f053b1806f71981fc9ea.webp", "Xiaomi Watch 5|d426e0fe181595015a241ab10a47511a.webp", "Xiaomi Watch S4 41mm|f2ed8dfd0e96721d835ae98dc137308b.webp"]],
    bands: ["All Smart Band", true, ["Xiaomi Smart Band 11|7d96b2c69b64a9ae2227154100c4cd16.webp", "Xiaomi Smart Band 11 Active|cae13fabb95a37d05d11b3e0e6cdfdb9.webp", "Xiaomi Smart Band 10 Pro|10abf2cf71d6f8c31940950527813d85.webp", "Xiaomi Smart Band 10|f80b243d63b6d8096ab7551b0d8996b7.webp", "Xiaomi Smart Band 9 Pro|d0c5bef2427e9dc52f716e0e31ee93aa.webp"]],
    earphones: ["All TWS Earphone", false, ["Xiaomi Open Clip|fd9f389f12431adc22412eca9284575c.webp", "Xiaomi Buds 6|3e521e3c0bc36fd7b25e3a8e65c69929.webp", "Xiaomi Buds 6 Pro|535cc294bdd08b430b3fe9f0c52d3875.webp", "Xiaomi OpenWear Stereo Pro|99d223ecbbc1dc749bda85236dd18c16.webp", "REDMI Buds 6 Pro|1fbb1560d48118d7dbe5621d6ce39e51.webp"]],
    glasses: ["All Smart Audio Glasses", false, ["Mijia Smart Audio Glasses|104336778f92d5d27819a0f4761bc20f.webp", "Xiaomi Smart Audio Glasses Replacement Kit|53ea21f41c84fd2421a8cb369a9f143e.webp", "Xiaomi Smart Audio Glasses|95cd66f5fb390c34eaaacbab294389ed.webp"]]
};

// Build a product card from one simple text row
const makeProductCards = (rows, cardClass, linkTarget) => {
    return rows.map((row) => {
        const parts = row.split("|");
        const name = parts[0];
        const image = parts[1];
        const isNew = parts[2] === "new";

        return '<a class="' + cardClass + '" href="#' + linkTarget + '">' +
            (isNew ? '<span class="new-label">New</span>' : "") +
            '<img src="img/' + image + '" alt="' + name + '"><p>' + name + '</p></a>';
    }).join("");
};

// Mobile menu categories
const mobileMenu = document.getElementById("mega-menu");

if (mobileMenu) {
    const mobileProducts = document.getElementById("menuProducts");
    const mobileLabel = document.getElementById("allSeriesLabel");

    const showMobileCategory = (category) => {
        const set = mobileSets[category];
        if (!set || !mobileProducts) return;

        mobileProducts.innerHTML = makeProductCards(set[1], "menu-product-card", "mobile");
        if (mobileLabel) mobileLabel.textContent = set[0];
        mobileMenu.classList.toggle("tablets-active", category === "tablets");
        mobileMenu.classList.toggle("phones-active", category !== "tablets");

        Array.from(mobileMenu.getElementsByClassName("menu-category-title"))
            .concat(Array.from(mobileMenu.getElementsByClassName("menu-category-link")))
            .map((button) => {
                button.classList.toggle("active", button.dataset.category === category);
            });
    };

    Array.from(mobileMenu.getElementsByClassName("menu-category-title"))
        .concat(Array.from(mobileMenu.getElementsByClassName("menu-category-link")))
        .map((button) => {
            ["mouseenter", "focus", "click"].map((eventName) => {
                button.addEventListener(eventName, () => {
                    showMobileCategory(button.dataset.category);
                });
            });
        });
}

// Wearables menu categories
const wearablesMenu = document.getElementById("wearables-menu");

if (wearablesMenu) {
    const wearableProducts = document.getElementById("wearableProducts");
    const bottomLinks = getFirstByClass(wearablesMenu, "menu-bottom-links");

    const showWearableCategory = (category) => {
        const set = wearableSets[category];
        if (!set || !wearableProducts) return;

        wearableProducts.innerHTML = makeProductCards(set[2], "product-card", "wearables");

        if (bottomLinks) {
            bottomLinks.innerHTML =
                (set[1] ? '<a href="#wearables"><i class="fa-solid fa-plug" aria-hidden="true"></i> Accessories</a>' : "") +
                '<a href="#wearables"><i class="fa-solid fa-table-cells-large" aria-hidden="true"></i> ' +
                set[0] + '</a>';
        }

        Array.from(wearablesMenu.getElementsByClassName("wearable-category")).map((button) => {
            button.classList.toggle("active", button.dataset.wearable === category);
        });
    };

    Array.from(wearablesMenu.getElementsByClassName("wearable-category")).map((button) => {
        ["mouseenter", "focus", "click"].map((eventName) => {
            button.addEventListener(eventName, () => {
                showWearableCategory(button.dataset.wearable);
            });
        });
    });
}


/* Site-wide search: show matching navigation links and content sections. */
const searchResults = document.getElementById("searchResults");

if (searchInput && searchResults) {
    const searchableItems = Array.from(document.querySelectorAll(
        ".main-nav a[href^='#'], .right-nav a[href^='#'], main h1, main h2, main h3, .support-item"
    )).map((element) => {
        const link = element.matches("a") ? element : element.closest("a");
        const label = (element.textContent || "").replace(/\s+/g, " ").trim();
        const href = link ? link.getAttribute("href") : (element.closest("section[id]") ? "#" + element.closest("section[id]").id : "");
        return { label, href };
    }).filter((item) => item.label && item.href && item.href !== "#");

    const renderSearchResults = () => {
        const query = searchInput.value.trim().toLocaleLowerCase();
        searchResults.replaceChildren();

        if (!query) {
            searchResults.textContent = "Type a product or section name to search.";
            return;
        }

        const matches = [];
        const seen = new Set();
        searchableItems.forEach((item) => {
            const key = item.href + "|" + item.label.toLocaleLowerCase();
            if (item.label.toLocaleLowerCase().includes(query) && !seen.has(key)) {
                seen.add(key);
                matches.push(item);
            }
        });

        if (!matches.length) {
            searchResults.textContent = "No matching products or sections found.";
            return;
        }

        matches.slice(0, 8).forEach((item) => {
            const resultLink = document.createElement("a");
            resultLink.href = item.href;
            resultLink.textContent = item.label;
            resultLink.addEventListener("click", closeSearch);
            searchResults.appendChild(resultLink);
        });
    };

    searchInput.addEventListener("input", renderSearchResults);
    const searchForm = searchPanel.querySelector("form");
    if (searchForm) {
        searchForm.addEventListener("submit", (event) => {
            event.preventDefault();
            renderSearchResults();
        });
    }
    renderSearchResults();
}
