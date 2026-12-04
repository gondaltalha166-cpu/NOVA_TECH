// ==========================================
// NOVATECH - Main Interactive Script
// ==========================================

const FALLBACK_PRODUCTS = [
    {
        id: "nt-101", name: "RTX Gaming Laptop", price: 185000, category: "laptop", brand: "asus", inStock: true, featured: true, image: "/images/f-img 1.jpg",
        description: "High-performance gaming and creator laptop engineered with dedicated RTX graphics, ultra-fast NVMe storage, and dual-fan thermal cooling.",
        uses: ["AAA Gaming & High-FPS Esports", "4K Video Editing & Motion Graphics", "3D Modeling, Blender & CAD Work", "Heavy Multitasking & Programming"],
        specs: ["16GB DDR5 RAM", "1TB NVMe SSD", "144Hz FHD Display"]
    },
    {
        id: "nt-102", name: "Pro Business Laptop", price: 142000, category: "laptop", brand: "hp", inStock: true, featured: false, image: "/images/laptop.jpg",
        description: "Sleek, lightweight business laptop built for all-day battery backup, crisp conference calls, and smooth office workflows.",
        uses: ["Office Productivity & Spreadsheets", "Online Classes & Remote Work", "Web Development & Coding", "Daily Travel & Presentations"],
        specs: ["16GB RAM", "512GB SSD", "10-Hour Battery"]
    },
    {
        id: "nt-103", name: "UltraBook Creator Laptop", price: 165000, category: "laptop", brand: "dell", inStock: true, featured: false, image: "/images/hero-image.jpg",
        description: "Slim aluminum ultrabook featuring a color-accurate display, rapid USB-C charging, and quiet fan performance.",
        uses: ["Graphic Design & UI/UX", "Photo Editing & Content Creation", "University & Research Work", "4K Media Streaming"],
        specs: ["16GB RAM", "512GB NVMe", "100% sRGB Screen"]
    },
    {
        id: "nt-104", name: "Pro Gaming Desktop PC", price: 215000, category: "computers", brand: "asus", inStock: true, featured: true, image: "/images/f-img 1.jpg",
        description: "Custom-tuned desktop computer built for maximum cooling airflow, easy future upgrades, and lag-free gaming performance.",
        uses: ["Competitive Gaming & Live Streaming", "Game Development (Unity / Unreal)", "Video Rendering & Color Grading", "Multi-Monitor Productivity Setup"],
        specs: ["32GB RAM", "1TB NVMe + 1TB HDD", "650W 80+ Bronze"]
    },
    {
        id: "nt-105", name: "Creator Workstation PC", price: 195000, category: "computers", brand: "lenovo", inStock: true, featured: false, image: "/images/monitor.jpg",
        description: "Reliable desktop computer system designed for architecture, data analysis, studio editing, and long-hour professional workloads.",
        uses: ["AutoCAD, Revit & 3D Architecture", "Software Engineering & Virtual Machines", "Business Accounting & Data Processing", "Home Office & Studio Setup"],
        specs: ["32GB DDR4 RAM", "1TB Gen4 SSD", "Silent Airflow Case"]
    },
    {
        id: "nt-106", name: "Wireless Headphones", price: 12500, category: "headphones", brand: "lenovo", inStock: true, featured: true, image: "/images/f-img-2.jpg",
        description: "Premium wireless over-ear headphones delivering punchy bass, balanced vocals, and comfortable memory-foam earcups.",
        uses: ["Music Listening & Movies", "Zoom / Teams Calls & Podcasts", "Gaming & Voice Chat", "Focus Work in Noisy Rooms"],
        specs: ["Bluetooth 5.3", "30h Battery", "Built-in Mic"]
    },
    {
        id: "nt-107", name: "Studio Pro Headset", price: 15800, category: "headphones", brand: "asus", inStock: true, featured: false, image: "/images/Headphone c.jpg",
        description: "Low-latency studio headset with crisp spatial audio and noise-canceling boom microphone for clear team communication.",
        uses: ["Esports & Footstep Tracking", "Voiceovers & Streaming", "Audio Mixing & Video Editing", "Long Gaming Marathons"],
        specs: ["50mm Drivers", "Noise-Cancel Mic", "USB + 3.5mm"]
    },
    {
        id: "nt-108", name: "RGB Mechanical Keyboard", price: 8500, category: "keyboards", brand: "hp", inStock: true, featured: true, image: "/images/f-img-3.jpg",
        description: "Tactile RGB backlit keyboard built with durable keycaps, anti-ghosting keys, and vibrant customizable lighting modes.",
        uses: ["Fast Coding & Daily Typing", "Competitive Gaming", "Nighttime Desk Work with Backlight", "Custom RGB Desk Setups"],
        specs: ["Anti-Ghosting", "12 RGB Modes", "Braided USB Cable"]
    },
    {
        id: "nt-109", name: "Compact Wireless Keyboard", price: 7200, category: "keyboards", brand: "lenovo", inStock: true, featured: false, image: "/images/Keyboard-c.jpg",
        description: "Minimalist wireless keyboard with quiet low-profile keys and multi-device pairing for clean, clutter-free desks.",
        uses: ["Clean Minimalist Office Setup", "Laptop, Tablet & Smart TV Typing", "Quiet Late-Night Writing", "Portable Travel Workspace"],
        specs: ["2.4GHz + Bluetooth", "Rechargeable", "Ultra-Slim"]
    },
    {
        id: "nt-110", name: "Mechanical Pro Keyboard", price: 11200, category: "keyboards", brand: "dell", inStock: true, featured: false, image: "/images/f-keyboard.jpg",
        description: "Heavy-duty mechanical keyboard featuring hot-swappable switches, aluminum top plate, and crisp key feedback.",
        uses: ["Full-Time Software Development", "Esports & Fast Key Combos", "Content Writing & Data Entry", "Long-Term Heavy Typing"],
        specs: ["Hot-Swap Switches", "Aluminum Frame", "Detachable USB-C"]
    },
    {
        id: "nt-111", name: "RGB Gaming Mouse", price: 4500, category: "mouse", brand: "asus", inStock: true, featured: true, image: "/images/f-img-4.jpg",
        description: "Ergonomic high-precision RGB gaming mouse with instant DPI switching and textured side grips for total control.",
        uses: ["FPS & MOBA Gaming", "Precision Photo & Vector Editing", "Fast Multi-Screen Navigation", "RGB Gaming Desk Setups"],
        specs: ["12,000 DPI Sensor", "7 Programmable Buttons", "RGB Strip"]
    },
    {
        id: "nt-112", name: "Pro Esports Mouse", price: 5600, category: "mouse", brand: "hp", inStock: true, featured: false, image: "/images/mouse-c.jpg",
        description: "Ultra-lightweight esports mouse engineered for zero-lag flick shots and effortless wrist comfort.",
        uses: ["Competitive Shooter Games", "Graphic Design & CAD Control", "High-Speed Cursor Precision", "Daily Gaming & Work"],
        specs: ["68g Lightweight", "PTFE Skates", "1000Hz Polling"]
    },
    {
        id: "nt-113", name: "Wireless Ergonomic Mouse", price: 3800, category: "mouse", brand: "lenovo", inStock: true, featured: false, image: "/images/f-mouse.jpg",
        description: "Sculpted wireless mouse with whisper-quiet clicks and long battery life for comfortable everyday productivity.",
        uses: ["All-Day Office & Study Work", "Laptop Travel & Meetings", "Quiet Library or Shared Spaces", "Browsing & Document Editing"],
        specs: ["Silent Clicks", "2.4GHz Wireless", "12-Month Battery"]
    },
    {
        id: "nt-114", name: "4K HDR Gaming Monitor", price: 64000, category: "accessories", brand: "dell", inStock: true, featured: false, image: "/images/f-img-5.jpg",
        description: "Ultra-sharp 4K HDR gaming monitor with vivid contrast, ultra-thin bezels, and smooth motion clarity.",
        uses: ["4K Console & PC Gaming", "Color-Accurate Video Editing", "Split-Screen Coding & Design", "4K HDR Movies & Entertainment"],
        specs: ["27-inch 4K IPS", "144Hz Refresh", "HDMI 2.1 + DP"]
    },
    {
        id: "nt-115", name: "Full HD Office Monitor", price: 29900, category: "accessories", brand: "hp", inStock: true, featured: false, image: "/images/monitor.jpg",
        description: "Crisp 24-inch Full HD IPS monitor with low-blue-light eye protection for comfortable multi-hour work.",
        uses: ["Programming & Dual-Window Coding", "Office Spreadsheets & Dashboards", "Online Learning & Trading", "Everyday Home Computer Display"],
        specs: ["24-inch FHD IPS", "75Hz Anti-Glare", "Eye-Care Mode"]
    },
    {
        id: "nt-116", name: "F Speaker Stereo", price: 9500, category: "accessories", brand: "dell", inStock: true, featured: false, image: "/images/f-speaker.jpg",
        description: "Compact 2.0 stereo desktop speaker delivering rich room-filling audio with convenient front volume control.",
        uses: ["Desktop Movies & Music", "Casual Gaming Without Headsets", "Online Video Lectures", "Clean Studio Desk Audio"],
        specs: ["Dual 10W Drivers", "USB Powered", "3.5mm Aux"]
    },
    {
        id: "nt-117", name: "Fast NVMe SSD 1TB", price: 14500, category: "accessories", brand: "hp", inStock: false, featured: false, image: "/images/ssd.jpg",
        description: "High-speed PCIe NVMe solid state drive for instant OS boot times, faster game loading, and rapid file transfers.",
        uses: ["Upgrading Slow Laptops & PCs", "Fast Windows & App Booting", "4K Video Project Scratch Disk", "Large Game Library Storage"],
        specs: ["1TB Capacity", "3500 MB/s Read", "M.2 2280 NVMe"]
    }
];

const IS_LOCAL_HOST = ["localhost", "127.0.0.1"].includes(window.location.hostname);
const API_BASE = window.location.port === "5000" ? "" : (IS_LOCAL_HOST ? "http://localhost:5000" : null);
const ASSET_PREFIX = window.location.pathname.includes("/frontend/") ? "../" : "/";

function resolveAsset(assetPath) {
    if (!assetPath) return "";
    if (assetPath.startsWith("http") || assetPath.startsWith("data:") || assetPath.startsWith("../")) return assetPath;
    return ASSET_PREFIX + assetPath.replace(/^\/+/, "");
}

let cachedProducts = null;

async function loadProducts() {
    if (cachedProducts) return cachedProducts;
    const sources = [
        API_BASE !== null ? `${API_BASE}/api/products` : null,
        "../data/products.json",
        "/data/products.json"
    ].filter(Boolean);

    for (const url of sources) {
        try {
            const res = await fetch(url);
            if (!res.ok) continue;
            const data = await res.json();
            if (Array.isArray(data) && data.length > 0) {
                cachedProducts = data.map((p) => ({ ...p, image: resolveAsset(p.image) }));
                return cachedProducts;
            }
        } catch {
            // Try next source
        }
    }
    cachedProducts = FALLBACK_PRODUCTS.map((p) => ({ ...p, image: resolveAsset(p.image) }));
    return cachedProducts;
}

document.addEventListener("DOMContentLoaded", async () => {
    initPageTitle();
    initNavbar();
    initNavigationLinks();
    initToastContainer();
    initHeroTyping();

    const products = await loadProducts();
    initGlobalSearch(products);
    initOrdersModal();
    initHomeInteractions(products);
    initShopInteractions(products);

    initCartSystem(products);
    initWishlistSystem(products);
    initCompareSystem(products);
    initQuickView(products);
    initAboutStats();
    initReviewsEnhancements();
    initForms();
    initContactCards();
    initBackToTop();
    initScrollProgress();
    initScrollReveal();
    initCardTilt();
});

// ------------------------------------------
// 0. Dynamic Page Titles
// ------------------------------------------
function initPageTitle() {
    if (document.title && document.title !== "Document") return;
    const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    const titles = {
        "index.html": "NOVATECH | Buy Gaming Laptops, Computers & Tech Accessories in Pakistan",
        "shop.html": "Shop Laptops, Gaming PCs, Monitors & Accessories | NOVATECH Pakistan",
        "about.html": "About NOVATECH | Trusted Computer & Electronics Store in Pakistan",
        "custumerreviews.html": "Customer Reviews & Ratings (4.8/5) | NOVATECH Pakistan",
        "contact.html": "Contact NOVATECH | Computer & Laptop Store Karachi, Pakistan",
        "404.html": "NOVATECH - 404 Page Not Found",
        "admin.html": "NOVATECH - Admin Dashboard"
    };
    if (titles[currentPage]) {
        document.title = titles[currentPage];
    }
}

// ------------------------------------------
// 1. Premium Navbar, Actions & Active Link
// ------------------------------------------
function initNavbar() {
    const navbar = document.querySelector(".navbar");
    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".navlinks");
    const navLogo = document.querySelector(".nav-logo");

    // Inject right-side premium actions (Search, Favorites, Cart)
    if (navbar && !navbar.querySelector(".nav-actions")) {
        const actions = document.createElement("div");
        actions.className = "nav-actions";

        const searchBtn = document.createElement("button");
        searchBtn.type = "button";
        searchBtn.className = "nav-icon-btn";
        searchBtn.title = "Search Products (Ctrl+K)";
        searchBtn.setAttribute("aria-label", "Search Products");
        searchBtn.innerHTML = `<i class="fa-solid fa-magnifying-glass"></i>`;
        searchBtn.addEventListener("click", () => {
            window.dispatchEvent(new Event("novatech:open-search"));
        });

        const ordersBtn = document.createElement("button");
        ordersBtn.type = "button";
        ordersBtn.id = "nav-orders-btn";
        ordersBtn.className = "nav-icon-btn";
        ordersBtn.title = "My Orders";
        ordersBtn.setAttribute("aria-label", "My Orders");
        ordersBtn.innerHTML = `<i class="fa-solid fa-box"></i><span class="nav-badge" id="nav-orders-count">0</span>`;
        ordersBtn.addEventListener("click", () => {
            window.dispatchEvent(new Event("novatech:open-orders"));
        });

        const wishBtn = document.createElement("button");
        wishBtn.type = "button";
        wishBtn.id = "nav-wish-btn";
        wishBtn.className = "nav-icon-btn";
        wishBtn.title = "Favorites";
        wishBtn.setAttribute("aria-label", "Favorites");
        wishBtn.innerHTML = `<i class="fa-solid fa-heart"></i><span class="nav-badge" id="nav-wish-count">0</span>`;
        wishBtn.addEventListener("click", () => {
            window.dispatchEvent(new Event("novatech:open-wishlist"));
        });

        const cartBtn = document.createElement("button");
        cartBtn.type = "button";
        cartBtn.id = "nav-cart-btn";
        cartBtn.className = "nav-cart-btn";
        cartBtn.setAttribute("aria-label", "Open Cart");
        cartBtn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i><span class="nav-cart-label">Cart</span><span class="nav-cart-count" id="nav-cart-count">0</span>`;
        cartBtn.addEventListener("click", () => {
            window.dispatchEvent(new Event("novatech:open-cart"));
        });

        actions.append(searchBtn, ordersBtn, wishBtn, cartBtn);
        if (navToggle) {
            navbar.insertBefore(actions, navToggle);
        } else {
            navbar.appendChild(actions);
        }
    }

    if (navToggle && navLinks) {
        navToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            navToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                navToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    if (navLogo) {
        navLogo.style.cursor = "pointer";
        navLogo.addEventListener("click", () => {
            window.location.href = "index.html";
        });
    }

    if (navbar) {
        let ticking = false;
        const onScrollNav = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    navbar.classList.toggle("scrolled", window.scrollY > 25);
                    ticking = false;
                });
                ticking = true;
            }
        };
        window.addEventListener("scroll", onScrollNav, { passive: true });
        onScrollNav();
    }

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    if (navLinks) {
        navLinks.querySelectorAll("a").forEach((link) => {
            const target = getPageTarget(link.textContent.trim(), link.getAttribute("href"));
            if (target && target.toLowerCase() === currentPage.toLowerCase()) {
                link.classList.add("active");
            }
        });
    }
}

function getPageTarget(label, href) {
    if (href && href !== "#" && !href.startsWith("http")) {
        return href;
    }
    const map = {
        "home": "index.html",
        "shop": "shop.html",
        "about": "about.html",
        "custumer reviews": "CustumerReviews.html",
        "customer reviews": "CustumerReviews.html",
        "contact us": "contact.html",
        "laptop": "shop.html?category=laptop",
        "laptops": "shop.html?category=laptop",
        "computers": "shop.html?category=computers",
        "headphone": "shop.html?category=headphones",
        "headphones": "shop.html?category=headphones",
        "keyboard": "shop.html?category=keyboards",
        "keyboards": "shop.html?category=keyboards",
        "mouse": "shop.html?category=mouse",
        "accessories": "shop.html?category=accessories"
    };
    return map[label.toLowerCase()] || null;
}

function initNavigationLinks() {
    const validPages = new Set(["index.html", "shop.html", "about.html", "custumerreviews.html", "contact.html", "404.html", "admin.html"]);

    document.querySelectorAll(".navlinks a, .Quicklinks a").forEach((link) => {
        const href = link.getAttribute("href");
        const text = link.textContent.trim();

        if (!href || href === "#") {
            if (/^\+?\d[\d\s-]{6,}$/.test(text)) {
                link.setAttribute("href", `tel:${text.replace(/\s+/g, "")}`);
                return;
            }
            if (text.includes("@")) {
                link.setAttribute("href", `mailto:${text}`);
                return;
            }
            if (text.toLowerCase().includes("karachi")) {
                link.addEventListener("click", (e) => {
                    e.preventDefault();
                    showToast("Store Location: Karachi, Pakistan");
                });
                return;
            }

            const target = getPageTarget(text, href);
            if (target) {
                link.addEventListener("click", (e) => {
                    e.preventDefault();
                    window.location.href = target;
                });
            }
        } else if (href.endsWith(".html") && !href.startsWith("http")) {
            const base = href.split("/").pop().split("?")[0].toLowerCase();
            if (!validPages.has(base)) {
                link.addEventListener("click", (e) => {
                    e.preventDefault();
                    window.location.href = "404.html";
                });
            }
        }
    });

    document.querySelectorAll(".social-links a").forEach((link) => {
        const href = link.getAttribute("href");
        if (!href || href === "#") {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                showToast("Follow NOVATECH on social media!");
            });
        }
    });

    document.querySelectorAll(".shop-text p, .about-area h6, .r-text h6, .contact-header h6").forEach((el) => {
        if (el.textContent.trim().toLowerCase().startsWith("home")) {
            el.style.cursor = "pointer";
            el.title = "Go to Home";
            el.addEventListener("click", () => {
                window.location.href = "index.html";
            });
        }
    });
}

// ------------------------------------------
// 2. Toast Notifications
// ------------------------------------------
let toastContainer = null;

function initToastContainer() {
    toastContainer = document.createElement("div");
    Object.assign(toastContainer.style, {
        position: "fixed",
        top: "76px",
        right: "20px",
        zIndex: "9999",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        maxWidth: "320px",
        pointerEvents: "none"
    });
    document.body.appendChild(toastContainer);
}

function showToast(message, isError = false) {
    if (!toastContainer) return;

    while (toastContainer.children.length >= 3) {
        toastContainer.firstElementChild.remove();
    }

    const toast = document.createElement("div");
    toast.textContent = message;
    Object.assign(toast.style, {
        backgroundColor: "#101827",
        color: "#FFFFFF",
        border: `1px solid ${isError ? "#FF4D4F" : "#00D9FF"}`,
        boxShadow: `0 4px 16px ${isError ? "rgba(255, 77, 79, 0.25)" : "rgba(0, 217, 255, 0.25)"}`,
        padding: "12px 16px",
        borderRadius: "10px",
        fontSize: "14px",
        fontFamily: "Arial, Helvetica, sans-serif",
        opacity: "0",
        transform: "translateY(-8px)",
        transition: "opacity 0.25s ease, transform 0.25s ease",
        pointerEvents: "auto"
    });

    toastContainer.appendChild(toast);
    requestAnimationFrame(() => {
        toast.style.opacity = "1";
        toast.style.transform = "translateY(0)";
    });

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(-8px)";
        setTimeout(() => toast.remove(), 250);
    }, 2600);
}

// ------------------------------------------
// 3. Hero Typing & Home Page Interactions
// ------------------------------------------
function initHeroTyping() {
    const heroHeading = document.querySelector(".hero-text h2");
    if (!heroHeading) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const phrases = [
        "Power Meets Performance",
        "Gaming & Creator Gear",
        "Next-Gen Tech Store"
    ];

    heroHeading.style.minHeight = "1.35em";
    heroHeading.textContent = "";
    const textSpan = document.createElement("span");
    const cursor = document.createElement("span");
    cursor.className = "typing-cursor";
    cursor.textContent = "|";
    heroHeading.append(textSpan, cursor);

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
        const current = phrases[phraseIndex];
        if (!deleting) {
            charIndex++;
            textSpan.textContent = current.slice(0, charIndex);
            if (charIndex === current.length) {
                deleting = true;
                setTimeout(tick, 1800);
                return;
            }
            setTimeout(tick, 60);
        } else {
            charIndex--;
            textSpan.textContent = current.slice(0, charIndex);
            if (charIndex === 0) {
                deleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                setTimeout(tick, 320);
                return;
            }
            setTimeout(tick, 32);
        }
    }

    tick();
}

function initHomeInteractions(products) {
    const heroBtn = document.querySelector(".hero-text .btn1");
    if (heroBtn) {
        heroBtn.addEventListener("click", () => {
            window.location.href = "shop.html?category=laptop";
        });
    }

    const categoryMap = {
        ".c-img1": "laptop",
        ".c-img2": "headphones",
        ".c-img3": "keyboards",
        ".c-img4": "accessories"
    };

    Object.entries(categoryMap).forEach(([selector, category]) => {
        const card = document.querySelector(selector);
        if (card) {
            card.style.cursor = "pointer";
            card.addEventListener("click", () => {
                window.location.href = `shop.html?category=${category}`;
            });
        }
    });

    const featuredSection = document.querySelector(".Featured-Product");
    if (featuredSection && !featuredSection.querySelector(".featured-grid-js")) {
        const featuredItems = products.filter((p) => p.featured).slice(0, 4);

        const grid = document.createElement("div");
        grid.className = "featured-grid-js";
        Object.assign(grid.style, {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "24px",
            maxWidth: "1320px",
            margin: "32px auto 0"
        });

        featuredItems.forEach((item) => {
            const card = document.createElement("div");
            Object.assign(card.style, {
                backgroundColor: "#142238",
                border: "1px solid #263B52",
                borderRadius: "16px",
                padding: "14px",
                display: "flex",
                flexDirection: "column",
                cursor: "pointer",
                transition: "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease"
            });

            card.addEventListener("mouseenter", () => { card.style.borderColor = "#00D9FF"; });
            card.addEventListener("mouseleave", () => { card.style.borderColor = "#263B52"; });

            const openDetails = () => {
                window.dispatchEvent(new CustomEvent("novatech:quick-view", {
                    detail: { ...item, fromHome: true }
                }));
            };
            card.addEventListener("click", openDetails);

            const img = document.createElement("img");
            img.src = item.image;
            img.alt = item.name;
            Object.assign(img.style, {
                width: "100%",
                aspectRatio: "4 / 3",
                objectFit: "cover",
                borderRadius: "12px"
            });

            const tag = document.createElement("span");
            tag.textContent = `${item.category.toUpperCase()} · ${item.brand.toUpperCase()}`;
            Object.assign(tag.style, {
                color: "#94A3B8",
                fontSize: "11px",
                letterSpacing: "0.8px",
                marginTop: "12px"
            });

            const title = document.createElement("h3");
            title.textContent = item.name;
            Object.assign(title.style, {
                color: "#FFFFFF",
                fontSize: "20px",
                marginTop: "6px"
            });

            const price = document.createElement("p");
            price.textContent = `Rs. ${item.price.toLocaleString()}`;
            Object.assign(price.style, {
                color: "#00D9FF",
                fontSize: "18px",
                fontWeight: "600",
                marginTop: "8px"
            });

            const addBtn = document.createElement("button");
            addBtn.type = "button";
            addBtn.textContent = item.inStock ? "Add to Cart" : "Out of Stock";
            addBtn.disabled = !item.inStock;
            Object.assign(addBtn.style, {
                marginTop: "14px",
                width: "100%",
                height: "38px",
                border: "none",
                borderRadius: "8px",
                backgroundColor: item.inStock ? "#00B1D0" : "#263B52",
                color: item.inStock ? "#EDEDED" : "#8C98A8",
                fontWeight: "700",
                cursor: item.inStock ? "pointer" : "not-allowed"
            });

            if (item.inStock) {
                addBtn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    addToCartItem({ name: item.name, price: item.price, image: item.image }, 1);
                    addBtn.textContent = "Added ✓";
                    setTimeout(() => { addBtn.textContent = "Add to Cart"; }, 1000);
                });
            }

            card.append(img, tag, title, price, addBtn);
            grid.appendChild(card);
        });

        featuredSection.appendChild(grid);
    }
}

// ------------------------------------------
// 4. Shop Page (JSON Render, Search, Filters & Sort)
// ------------------------------------------
function initShopInteractions(products) {
    const shopGrid = document.querySelector(".shop-img");
    if (!shopGrid) return;

    if (Array.isArray(products) && products.length > 0) {
        shopGrid.innerHTML = "";
        products.forEach((product, idx) => {
            const card = document.createElement("div");
            card.className = `shop-p-img${(idx % 6) + 1}`;
            card.style.cursor = "pointer";
            card.dataset.index = String(idx);
            card.dataset.name = product.name.toLowerCase();
            card.dataset.price = String(product.price);
            card.dataset.category = product.category.toLowerCase();
            card.dataset.brand = product.brand.toLowerCase();
            card.dataset.inStock = String(Boolean(product.inStock));

            const img = document.createElement("img");
            img.src = product.image;
            img.alt = product.name;
            img.loading = "lazy";

            const metaLine = document.createElement("div");
            metaLine.textContent = `${product.category.toUpperCase()} · ${product.brand.toUpperCase()} · Click for specs & uses`;
            Object.assign(metaLine.style, {
                color: "#94A3B8",
                fontSize: "12px",
                margin: "12px 20px 0"
            });

            const title = document.createElement("h5");
            title.textContent = product.name;
            title.style.marginTop = "6px";

            const priceP = document.createElement("p");
            priceP.textContent = product.inStock
                ? `Rs. ${product.price.toLocaleString()}`
                : `Rs. ${product.price.toLocaleString()} (Out of Stock)`;

            const btn = document.createElement("button");
            btn.type = "button";
            btn.textContent = product.inStock ? "Add to Cart" : "Out of Stock";
            btn.disabled = !product.inStock;
            if (!product.inStock) {
                btn.style.backgroundColor = "#263B52";
                btn.style.color = "#8C98A8";
                btn.style.cursor = "not-allowed";
            }

            card.append(img, metaLine, title, priceP, btn);
            shopGrid.appendChild(card);
        });
    }

    const cards = Array.from(shopGrid.children).filter((el) => el.querySelector("h5"));

    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = "No products match your search or selected filters.";
    Object.assign(emptyMsg.style, {
        color: "#A7B1B8",
        fontSize: "18px",
        gridColumn: "1 / -1",
        textAlign: "center",
        padding: "32px 16px",
        display: "none"
    });
    shopGrid.appendChild(emptyMsg);

    const searchForm = document.querySelector(".shop-search form");
    const searchInput = document.querySelector(".shop-search input");
    const checkboxes = Array.from(document.querySelectorAll('.shop-filteration input[type="checkbox"]'));
    const numberInputs = Array.from(document.querySelectorAll('.shop-filteration input[type="number"]'));
    const minInput = numberInputs[0] || null;
    const maxInput = numberInputs[1] || null;
    const sortText = document.querySelector(".shop-area2 p");
    const productsHeading = document.querySelector(".shop-area1 h2");
    const shopArea2 = document.querySelector(".shop-area2");

    document.querySelectorAll(".shop-filteration label").forEach((lbl) => {
        lbl.style.cursor = "pointer";
    });

    // Collapsible mobile filter toggle button
    const shopMain = document.querySelector(".shop-main");
    const filterAside = document.querySelector(".shop-filteration");
    if (shopMain && filterAside && !shopMain.querySelector(".shop-filter-mobile-btn")) {
        const filterBtn = document.createElement("button");
        filterBtn.type = "button";
        filterBtn.className = "shop-filter-mobile-btn";
        const isSmallScreen = window.innerWidth <= 992;
        if (isSmallScreen) filterAside.classList.add("collapsed-mobile");
        filterBtn.innerHTML = `<span><i class="fa-solid fa-sliders"></i> Filter Products</span><span>${isSmallScreen ? "▾" : "▴"}</span>`;
        filterBtn.addEventListener("click", () => {
            const collapsed = filterAside.classList.toggle("collapsed-mobile");
            filterBtn.lastElementChild.textContent = collapsed ? "▾" : "▴";
        });
        shopMain.insertBefore(filterBtn, filterAside);
    }

    let resetBtn = null;
    if (shopArea2) {
        Object.assign(shopArea2.style, {
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap"
        });
        resetBtn = document.createElement("button");
        resetBtn.type = "button";
        resetBtn.textContent = "Reset Filters";
        Object.assign(resetBtn.style, {
            backgroundColor: "transparent",
            color: "#00D9FF",
            border: "1px solid #00D9FF",
            borderRadius: "6px",
            padding: "4px 10px",
            fontSize: "13px",
            cursor: "pointer",
            display: "none"
        });
        resetBtn.addEventListener("click", () => {
            if (searchInput) searchInput.value = "";
            checkboxes.forEach((cb) => { cb.checked = false; });
            if (minInput) minInput.value = "";
            if (maxInput) maxInput.value = "";
            activeUrlCategory = "";
            applyFilters();
        });
        shopArea2.prepend(resetBtn);
    }

    const urlCategory = new URLSearchParams(window.location.search).get("category");
    let activeUrlCategory = urlCategory ? urlCategory.toLowerCase() : "";
    if (activeUrlCategory) {
        checkboxes.forEach((cb) => {
            const labelText = (cb.parentElement?.textContent || "").trim().toLowerCase();
            if (labelText === activeUrlCategory) {
                cb.checked = true;
                activeUrlCategory = "";
            }
        });
    }

    function getCheckedValues(sectionHeading) {
        const selected = [];
        let currentHeading = "";
        const container = document.querySelector(".shop-filteration .categories");
        if (!container) return selected;

        Array.from(container.children).forEach((el) => {
            if (el.tagName === "H2") {
                currentHeading = el.textContent.trim().toLowerCase();
            } else if (el.tagName === "LABEL" && currentHeading === sectionHeading) {
                const cb = el.querySelector('input[type="checkbox"]');
                if (cb && cb.checked) {
                    selected.push(el.textContent.trim().toLowerCase());
                }
            }
        });
        return selected;
    }

    function applyFilters() {
        const query = (searchInput?.value || "").trim().toLowerCase();
        const selectedCategories = getCheckedValues("categories");
        const selectedBrands = getCheckedValues("brands");
        const selectedAvailability = getCheckedValues("avaibility").concat(getCheckedValues("availability"));
        const minPrice = minInput && minInput.value !== "" ? Number(minInput.value) : 0;
        const maxPrice = maxInput && maxInput.value !== "" ? Number(maxInput.value) : Infinity;

        let visibleCount = 0;
        cards.forEach((card) => {
            const name = card.dataset.name || "";
            const category = card.dataset.category || "";
            const brand = card.dataset.brand || "";
            const price = Number(card.dataset.price || 0);
            const inStock = card.dataset.inStock === "true";

            const matchesQuery = !query || name.includes(query) || category.includes(query) || brand.includes(query);
            const matchesUrlCat = !activeUrlCategory || category === activeUrlCategory;
            const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(category);
            const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(brand);
            const matchesPrice = price >= minPrice && price <= maxPrice;
            const matchesAvailability =
                selectedAvailability.length === 0 ||
                (selectedAvailability.includes("in stock") && inStock) ||
                (selectedAvailability.includes("out of stock") && !inStock);

            const isVisible =
                matchesQuery &&
                matchesUrlCat &&
                matchesCategory &&
                matchesBrand &&
                matchesPrice &&
                matchesAvailability;

            card.style.display = isVisible ? "" : "none";
            if (isVisible) visibleCount++;
        });

        emptyMsg.style.display = visibleCount === 0 ? "block" : "none";

        const hasActiveFilter =
            Boolean(query) ||
            Boolean(activeUrlCategory) ||
            selectedCategories.length > 0 ||
            selectedBrands.length > 0 ||
            selectedAvailability.length > 0 ||
            (minInput && minInput.value !== "") ||
            (maxInput && maxInput.value !== "");

        if (productsHeading) {
            productsHeading.textContent = hasActiveFilter
                ? `Showing ${visibleCount} of ${cards.length} Products`
                : `All Products (${cards.length})`;
        }

        if (resetBtn) {
            resetBtn.style.display = hasActiveFilter ? "inline-block" : "none";
        }
    }

    if (searchForm) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
            activeUrlCategory = "";
            applyFilters();
            shopGrid.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            activeUrlCategory = "";
            applyFilters();
        });
    }

    checkboxes.forEach((cb) => {
        cb.addEventListener("change", () => {
            activeUrlCategory = "";
            applyFilters();
        });
    });

    [minInput, maxInput].forEach((input) => {
        if (input) {
            input.addEventListener("input", applyFilters);
        }
    });

    if (sortText) {
        const sortModes = [
            { label: "Sort: Featured ↓", mode: "featured" },
            { label: "Sort: Price Low → High ↑", mode: "asc" },
            { label: "Sort: Price High → Low ↓", mode: "desc" },
            { label: "Sort: Name A → Z", mode: "alpha" }
        ];
        let sortIndex = 0;
        sortText.style.cursor = "pointer";
        sortText.title = "Click to change sort order";

        sortText.addEventListener("click", () => {
            sortIndex = (sortIndex + 1) % sortModes.length;
            const current = sortModes[sortIndex];
            sortText.textContent = current.label;

            const sorted = [...cards].sort((a, b) => {
                if (current.mode === "asc") return Number(a.dataset.price) - Number(b.dataset.price);
                if (current.mode === "desc") return Number(b.dataset.price) - Number(a.dataset.price);
                if (current.mode === "alpha") return (a.dataset.name || "").localeCompare(b.dataset.name || "");
                return Number(a.dataset.index) - Number(b.dataset.index);
            });

            sorted.forEach((card) => shopGrid.insertBefore(card, emptyMsg));
        });
    }

    applyFilters();
}

// ------------------------------------------
// 5. Premium Slide-Over Cart & Checkout
// ------------------------------------------
const CART_KEY = "novatech_cart";

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCartItem(item, qty = 1) {
    const cart = getCart();
    const existing = cart.find((c) => c.name === item.name);
    if (existing) {
        existing.qty += qty;
        if (!existing.image && item.image) existing.image = item.image;
    } else {
        cart.push({ name: item.name, price: item.price, qty, image: item.image || "" });
    }
    saveCart(cart);
    window.dispatchEvent(new Event("novatech:cart-updated"));
    showToast(`${qty > 1 ? qty + " × " : ""}${item.name} added to cart!`);
}

function initCartSystem(products) {
    const productByName = new Map((products || []).map((p) => [p.name.toLowerCase(), p]));
    let appliedPromo = "";

    const drawerOverlay = document.createElement("div");
    Object.assign(drawerOverlay.style, {
        position: "fixed",
        inset: "0",
        zIndex: "9998",
        backgroundColor: "rgba(8, 13, 24, 0.78)",
        backdropFilter: "blur(6px)",
        display: "none",
        justifyContent: "flex-end"
    });

    const drawer = document.createElement("aside");
    drawer.className = "cart-drawer";
    Object.assign(drawer.style, {
        backgroundColor: "#101827",
        borderLeft: "1px solid #00D9FF",
        boxShadow: "-10px 0 36px rgba(0, 217, 255, 0.2)",
        width: "100%",
        maxWidth: "430px",
        height: "100vh",
        overflowY: "auto",
        padding: "22px",
        color: "#FFFFFF",
        fontFamily: "Arial, Helvetica, sans-serif",
        display: "flex",
        flexDirection: "column"
    });
    drawerOverlay.appendChild(drawer);
    document.body.appendChild(drawerOverlay);

    drawerOverlay.addEventListener("click", (e) => {
        if (e.target === drawerOverlay) drawerOverlay.style.display = "none";
    });

    function updateNavCartCount(animate = false) {
        const cart = getCart();
        const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
        const badge = document.getElementById("nav-cart-count");
        const navCartBtn = document.getElementById("nav-cart-btn");
        if (badge) {
            badge.textContent = String(totalQty);
        }
        if (animate && navCartBtn) {
            navCartBtn.classList.remove("cart-bump");
            void navCartBtn.offsetWidth;
            navCartBtn.classList.add("cart-bump");
        }
    }

    function computeTotals(cart) {
        const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        const discount = appliedPromo === "NOVA10" ? Math.round(subtotal * 0.1) : 0;
        const afterDiscount = subtotal - discount;
        const delivery = afterDiscount === 0 || afterDiscount >= 20000 ? 0 : 250;
        const grandTotal = afterDiscount + delivery;
        return { subtotal, discount, delivery, grandTotal };
    }

    function renderDrawer() {
        const cart = getCart();
        drawer.innerHTML = "";

        const header = document.createElement("div");
        Object.assign(header.style, {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "16px",
            borderBottom: "1px solid #1E3A5F",
            paddingBottom: "12px"
        });
        const title = document.createElement("h3");
        title.innerHTML = `<i class="fa-solid fa-bag-shopping"></i> Your Cart (${cart.reduce((s, i) => s + i.qty, 0)})`;
        title.style.color = "#00D9FF";

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.textContent = "✕";
        Object.assign(closeBtn.style, {
            background: "transparent",
            border: "none",
            color: "#FFFFFF",
            fontSize: "20px",
            cursor: "pointer"
        });
        closeBtn.addEventListener("click", () => { drawerOverlay.style.display = "none"; });
        header.append(title, closeBtn);
        drawer.appendChild(header);

        if (cart.length === 0) {
            const emptyWrap = document.createElement("div");
            Object.assign(emptyWrap.style, {
                textAlign: "center",
                margin: "auto 0",
                padding: "32px 12px"
            });
            emptyWrap.innerHTML = `<p style="font-size:40px;margin-bottom:10px;">🛒</p><p style="color:#A7B1B8;font-size:16px;">Your cart is empty right now.</p>`;
            const shopNow = document.createElement("button");
            shopNow.type = "button";
            shopNow.textContent = "Explore Products →";
            Object.assign(shopNow.style, {
                marginTop: "16px",
                backgroundColor: "#00D9FF",
                color: "#080D18",
                border: "none",
                borderRadius: "8px",
                padding: "10px 18px",
                fontWeight: "700",
                cursor: "pointer"
            });
            shopNow.addEventListener("click", () => {
                drawerOverlay.style.display = "none";
                window.location.href = "shop.html";
            });
            emptyWrap.appendChild(shopNow);
            drawer.appendChild(emptyWrap);
            return;
        }

        const listWrap = document.createElement("div");
        Object.assign(listWrap.style, { flex: "1", display: "flex", flexDirection: "column", gap: "12px" });

        // Free Shipping Progress Bar (threshold: Rs. 20,000)
        const preTotals = computeTotals(cart);
        const threshold = 20000;
        const pct = Math.min(100, Math.round((preTotals.subtotal / threshold) * 100));
        const shipBox = document.createElement("div");
        Object.assign(shipBox.style, {
            backgroundColor: "#142238",
            border: "1px solid #1E3A5F",
            borderRadius: "10px",
            padding: "10px 12px",
            marginBottom: "14px"
        });
        const shipMsg = document.createElement("div");
        shipMsg.style.fontSize = "12.5px";
        shipMsg.style.color = preTotals.delivery === 0 ? "#00D9FF" : "#E2E8F0";
        shipMsg.textContent = preTotals.delivery === 0
            ? "✓ You unlocked FREE Express Delivery!"
            : `Add Rs. ${(threshold - preTotals.subtotal).toLocaleString()} more for FREE Delivery!`;
        const barTrack = document.createElement("div");
        Object.assign(barTrack.style, {
            height: "6px",
            borderRadius: "999px",
            backgroundColor: "#0B1324",
            marginTop: "7px",
            overflow: "hidden"
        });
        const barFill = document.createElement("div");
        Object.assign(barFill.style, {
            width: `${pct}%`,
            height: "100%",
            borderRadius: "999px",
            background: "linear-gradient(90deg, #00B1D0, #00D9FF)",
            transition: "width 0.35s ease"
        });
        barTrack.appendChild(barFill);
        shipBox.append(shipMsg, barTrack);
        drawer.appendChild(shipBox);

        cart.forEach((item, idx) => {
            const prodData = productByName.get(item.name.toLowerCase());
            const imgSrc = resolveAsset(item.image || prodData?.image || "/images/laptop.jpg");

            const row = document.createElement("div");
            Object.assign(row.style, {
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "10px",
                borderRadius: "12px",
                backgroundColor: "#142238",
                border: "1px solid #263B52"
            });

            const thumb = document.createElement("img");
            thumb.src = imgSrc;
            thumb.alt = item.name;
            Object.assign(thumb.style, {
                width: "56px",
                height: "56px",
                borderRadius: "8px",
                objectFit: "cover",
                flexShrink: "0"
            });

            const info = document.createElement("div");
            info.style.flex = "1";
            info.style.minWidth = "0";
            const itemTitle = document.createElement("div");
            itemTitle.textContent = item.name;
            Object.assign(itemTitle.style, { fontWeight: "600", fontSize: "14px", color: "#FFFFFF" });

            const itemPrice = document.createElement("div");
            itemPrice.textContent = `Rs. ${(item.price * item.qty).toLocaleString()}`;
            Object.assign(itemPrice.style, { color: "#00D9FF", fontSize: "13px", fontWeight: "700", marginTop: "3px" });

            const controls = document.createElement("div");
            Object.assign(controls.style, { display: "flex", alignItems: "center", gap: "6px", marginTop: "6px" });

            const makeBtn = (label, onClick) => {
                const b = document.createElement("button");
                b.type = "button";
                b.textContent = label;
                Object.assign(b.style, {
                    backgroundColor: "#0B1324",
                    color: "#FFFFFF",
                    border: "1px solid #263B52",
                    borderRadius: "6px",
                    width: "26px",
                    height: "26px",
                    cursor: "pointer"
                });
                b.addEventListener("click", onClick);
                return b;
            };

            const qtyLabel = document.createElement("span");
            qtyLabel.textContent = String(item.qty);
            qtyLabel.style.fontSize = "13px";
            qtyLabel.style.padding = "0 4px";

            controls.append(
                makeBtn("-", () => {
                    const updated = getCart();
                    if (updated[idx].qty > 1) updated[idx].qty -= 1;
                    else updated.splice(idx, 1);
                    saveCart(updated);
                    updateNavCartCount();
                    renderDrawer();
                }),
                qtyLabel,
                makeBtn("+", () => {
                    const updated = getCart();
                    updated[idx].qty += 1;
                    saveCart(updated);
                    updateNavCartCount();
                    renderDrawer();
                }),
                makeBtn("🗑", () => {
                    const updated = getCart();
                    updated.splice(idx, 1);
                    saveCart(updated);
                    updateNavCartCount();
                    renderDrawer();
                })
            );

            info.append(itemTitle, itemPrice, controls);
            row.append(thumb, info);
            listWrap.appendChild(row);
        });
        drawer.appendChild(listWrap);

        // Promo code box
        const promoWrap = document.createElement("form");
        Object.assign(promoWrap.style, {
            display: "flex",
            gap: "8px",
            marginTop: "16px"
        });
        const promoIn = document.createElement("input");
        promoIn.type = "text";
        promoIn.placeholder = "Promo code (try NOVA10)";
        promoIn.value = appliedPromo;
        Object.assign(promoIn.style, {
            flex: "1",
            minWidth: "0",
            backgroundColor: "#0B1324",
            border: "1px solid #263B52",
            borderRadius: "8px",
            color: "#FFFFFF",
            padding: "8px 10px",
            fontSize: "13px",
            outline: "none"
        });
        const promoBtn = document.createElement("button");
        promoBtn.type = "submit";
        promoBtn.textContent = "Apply";
        Object.assign(promoBtn.style, {
            backgroundColor: "#142238",
            color: "#00D9FF",
            border: "1px solid #00D9FF",
            borderRadius: "8px",
            padding: "8px 14px",
            fontWeight: "600",
            cursor: "pointer"
        });
        promoWrap.addEventListener("submit", (e) => {
            e.preventDefault();
            const code = promoIn.value.trim().toUpperCase();
            if (code === "NOVA10") {
                appliedPromo = "NOVA10";
                showToast("Promo NOVA10 applied! 10% discount unlocked.");
                renderDrawer();
            } else if (!code) {
                appliedPromo = "";
                renderDrawer();
            } else {
                showToast("Invalid promo code. Try NOVA10!", true);
            }
        });
        promoWrap.append(promoIn, promoBtn);
        drawer.appendChild(promoWrap);

        // Totals breakdown
        const { subtotal, discount, delivery, grandTotal } = computeTotals(cart);
        const summary = document.createElement("div");
        Object.assign(summary.style, {
            marginTop: "16px",
            paddingTop: "14px",
            borderTop: "1px solid #1E3A5F",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            fontSize: "14px"
        });

        const addRow = (lbl, val, highlight = false) => {
            const r = document.createElement("div");
            Object.assign(r.style, { display: "flex", justifyContent: "space-between", color: highlight ? "#00D9FF" : "#C5CBCE", fontWeight: highlight ? "700" : "400", fontSize: highlight ? "17px" : "14px" });
            r.innerHTML = `<span>${lbl}</span><span>${val}</span>`;
            summary.appendChild(r);
        };
        addRow("Subtotal", `Rs. ${subtotal.toLocaleString()}`);
        if (discount > 0) addRow("Discount (NOVA10 - 10%)", `- Rs. ${discount.toLocaleString()}`);
        addRow("Delivery", delivery === 0 ? "Free" : `Rs. ${delivery}`);
        addRow("Total", `Rs. ${grandTotal.toLocaleString()}`, true);

        const actionBar = document.createElement("div");
        Object.assign(actionBar.style, { display: "flex", gap: "10px", marginTop: "14px" });

        const clearBtn = document.createElement("button");
        clearBtn.type = "button";
        clearBtn.textContent = "Clear";
        Object.assign(clearBtn.style, {
            backgroundColor: "#142238",
            color: "#C5CBCE",
            border: "1px solid #263B52",
            borderRadius: "10px",
            padding: "11px 14px",
            cursor: "pointer"
        });
        clearBtn.addEventListener("click", () => {
            saveCart([]);
            appliedPromo = "";
            updateNavCartCount();
            renderDrawer();
            showToast("Cart cleared.");
        });

        const checkoutBtn = document.createElement("button");
        checkoutBtn.type = "button";
        checkoutBtn.textContent = "Proceed to Checkout →";
        Object.assign(checkoutBtn.style, {
            flex: "1",
            background: "linear-gradient(135deg, #00D9FF, #00B1D0)",
            color: "#080D18",
            border: "none",
            borderRadius: "10px",
            padding: "11px 16px",
            fontWeight: "700",
            fontSize: "15px",
            cursor: "pointer"
        });
        checkoutBtn.addEventListener("click", () => {
            renderCheckoutForm(grandTotal);
        });

        actionBar.append(clearBtn, checkoutBtn);
        drawer.append(summary, actionBar);
    }

    function renderCheckoutForm(total) {
        const cart = getCart();
        drawer.innerHTML = "";

        const header = document.createElement("div");
        Object.assign(header.style, {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "16px",
            borderBottom: "1px solid #1E3A5F",
            paddingBottom: "10px"
        });
        const title = document.createElement("h3");
        title.textContent = "Checkout Details";
        title.style.color = "#00D9FF";

        const closeBtn = document.createElement("button");
        closeBtn.textContent = "✕";
        Object.assign(closeBtn.style, {
            background: "transparent",
            border: "none",
            color: "#FFFFFF",
            fontSize: "20px",
            cursor: "pointer"
        });
        closeBtn.addEventListener("click", () => { drawerOverlay.style.display = "none"; });
        header.append(title, closeBtn);
        drawer.appendChild(header);

        const form = document.createElement("form");
        Object.assign(form.style, { display: "flex", flexDirection: "column", gap: "12px" });

        const inputStyle = {
            width: "100%",
            backgroundColor: "#0B1324",
            border: "1px solid #263B52",
            borderRadius: "8px",
            color: "#FFFFFF",
            padding: "10px 12px",
            fontSize: "14px",
            outline: "none",
            boxSizing: "border-box"
        };

        const createField = (labelText, tag, attrs = {}) => {
            const wrap = document.createElement("div");
            Object.assign(wrap.style, { display: "flex", flexDirection: "column", gap: "5px" });
            const label = document.createElement("label");
            label.textContent = labelText;
            label.style.color = "#C5CBCE";
            label.style.fontSize = "13px";
            const el = document.createElement(tag);
            Object.assign(el, attrs);
            Object.assign(el.style, inputStyle);
            wrap.append(label, el);
            return { wrap, el };
        };

        let savedCustomer = {};
        try {
            savedCustomer = JSON.parse(localStorage.getItem("novatech_last_customer")) || {};
        } catch {
            savedCustomer = {};
        }

        const nameField = createField("Full Name", "input", { type: "text", placeholder: "Enter your full name", value: savedCustomer.fullName || "", required: true });
        const phoneField = createField("Phone Number", "input", { type: "tel", placeholder: "03XX-XXXXXXX", value: savedCustomer.phone || "", required: true });
        const emailField = createField("Email Address", "input", { type: "email", placeholder: "Enter your email", value: savedCustomer.email || "", required: true });
        const addressField = createField("Delivery Address", "textarea", { rows: 2, placeholder: "House, Street, Area, City", value: savedCustomer.address || "", required: true });

        const paymentWrap = document.createElement("div");
        Object.assign(paymentWrap.style, { display: "flex", flexDirection: "column", gap: "5px" });
        const paymentLabel = document.createElement("label");
        paymentLabel.textContent = "Payment Method";
        paymentLabel.style.color = "#C5CBCE";
        paymentLabel.style.fontSize = "13px";

        const paymentSelect = document.createElement("select");
        Object.assign(paymentSelect.style, inputStyle);
        ["Cash on Delivery (COD)", "Easypaisa / JazzCash", "Bank Transfer"].forEach((method) => {
            const opt = document.createElement("option");
            opt.value = method;
            opt.textContent = method;
            paymentSelect.appendChild(opt);
        });
        paymentWrap.append(paymentLabel, paymentSelect);

        const summary = document.createElement("div");
        Object.assign(summary.style, {
            backgroundColor: "#142238",
            border: "1px solid #1E3A5F",
            borderRadius: "8px",
            padding: "10px 12px",
            fontSize: "14px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
        });
        const itemCount = cart.reduce((s, i) => s + i.qty, 0);
        summary.innerHTML = `<span>Items: ${itemCount}</span><strong style="color:#00D9FF;">Payable: Rs. ${total.toLocaleString()}</strong>`;

        const actions = document.createElement("div");
        Object.assign(actions.style, { display: "flex", gap: "10px", marginTop: "6px" });

        const backBtn = document.createElement("button");
        backBtn.type = "button";
        backBtn.textContent = "← Back";
        Object.assign(backBtn.style, {
            backgroundColor: "#142238",
            color: "#FFFFFF",
            border: "1px solid #263B52",
            borderRadius: "8px",
            padding: "10px 16px",
            cursor: "pointer"
        });
        backBtn.addEventListener("click", renderDrawer);

        const confirmBtn = document.createElement("button");
        confirmBtn.type = "submit";
        confirmBtn.textContent = "Confirm Order ✓";
        Object.assign(confirmBtn.style, {
            flex: "1",
            background: "linear-gradient(135deg, #00D9FF, #00B1D0)",
            color: "#080D18",
            border: "none",
            borderRadius: "8px",
            padding: "10px 16px",
            fontWeight: "700",
            cursor: "pointer"
        });

        actions.append(backBtn, confirmBtn);
        form.append(nameField.wrap, phoneField.wrap, emailField.wrap, addressField.wrap, paymentWrap, summary, actions);

        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const fullName = nameField.el.value.trim();
            const phone = phoneField.el.value.trim();
            const email = emailField.el.value.trim();
            const address = addressField.el.value.trim();
            const payment = paymentSelect.value;

            if (!fullName || phone.length < 7 || !isValidEmail(email) || !address) {
                showToast("Please enter valid name, phone, email, and address.", true);
                return;
            }

            confirmBtn.disabled = true;
            confirmBtn.textContent = "Placing Order...";

            let order = null;
            if (API_BASE !== null) {
                try {
                    const res = await fetch(`${API_BASE}/api/orders`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            fullName,
                            phone,
                            email,
                            address,
                            payment,
                            promoCode: appliedPromo,
                            items: cart
                        })
                    });
                    const data = await res.json().catch(() => ({}));
                    if (res.ok && data.orderId) {
                        order = data;
                    } else if (res.status >= 400 && res.status < 500) {
                        showToast(data.error || "Invalid order details.", true);
                        confirmBtn.disabled = false;
                        confirmBtn.textContent = "Confirm Order ✓";
                        return;
                    }
                } catch {
                    // Backend offline: fall back to local order creation
                }
            }

            if (!order) {
                const orderId = "NT-" + Math.floor(1000 + Math.random() * 9000);
                order = { orderId, fullName, phone, email, address, payment, items: cart, total, status: "Confirmed", date: new Date().toISOString() };
            }

            try {
                const orders = JSON.parse(localStorage.getItem("novatech_orders")) || [];
                orders.push(order);
                localStorage.setItem("novatech_orders", JSON.stringify(orders));
                localStorage.setItem("novatech_last_customer", JSON.stringify({ fullName, phone, email, address }));
            } catch {
                // Ignore storage quota errors
            }

            saveCart([]);
            appliedPromo = "";
            updateNavCartCount();
            window.dispatchEvent(new Event("novatech:orders-updated"));
            showToast(`Order ${order.orderId} confirmed!`);
            renderOrderConfirmation(order);
        });

        drawer.appendChild(form);
    }

    function renderOrderConfirmation(order) {
        drawer.innerHTML = "";

        const box = document.createElement("div");
        Object.assign(box.style, { display: "flex", flexDirection: "column", gap: "14px", textAlign: "center", marginTop: "20px" });

        const icon = document.createElement("div");
        icon.textContent = "✓";
        Object.assign(icon.style, {
            width: "56px", height: "56px", borderRadius: "50%", backgroundColor: "#00D9FF", color: "#080D18",
            fontSize: "28px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto"
        });

        const heading = document.createElement("h3");
        heading.textContent = "Order Confirmed!";
        heading.style.color = "#00D9FF";

        const details = document.createElement("div");
        Object.assign(details.style, {
            backgroundColor: "#142238", border: "1px solid #1E3A5F", borderRadius: "10px",
            padding: "14px", textAlign: "left", fontSize: "14px", lineHeight: "1.6", color: "#E5E7EB"
        });

        const addLine = (label, value) => {
            const p = document.createElement("p");
            const strong = document.createElement("strong");
            strong.textContent = `${label}: `;
            strong.style.color = "#00D9FF";
            p.append(strong, document.createTextNode(value));
            details.appendChild(p);
        };

        addLine("Order ID", order.orderId);
        addLine("Name", order.fullName);
        addLine("Phone", order.phone);
        addLine("Email", order.email);
        addLine("Address", order.address);
        addLine("Payment", order.payment);
        addLine("Total Paid", `Rs. ${order.total.toLocaleString()}`);

        const doneBtn = document.createElement("button");
        doneBtn.type = "button";
        doneBtn.textContent = "Continue Shopping";
        Object.assign(doneBtn.style, {
            backgroundColor: "#00D9FF", color: "#080D18", border: "none",
            borderRadius: "8px", padding: "11px 16px", fontWeight: "700", cursor: "pointer"
        });
        doneBtn.addEventListener("click", () => { drawerOverlay.style.display = "none"; });

        box.append(icon, heading, details, doneBtn);
        drawer.appendChild(box);
    }

    window.addEventListener("novatech:open-cart", () => {
        renderDrawer();
        drawerOverlay.style.display = "flex";
    });

    document.querySelectorAll(".shop-img > div").forEach((card) => {
        const btn = card.querySelector("button");
        const titleEl = card.querySelector("h5");
        const imgEl = card.querySelector("img");
        if (!btn || !titleEl || btn.disabled) return;

        btn.style.cursor = "pointer";
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const name = titleEl.textContent.trim();
            const price = Number(card.dataset.price || 0);
            const image = imgEl?.getAttribute("src") || "";
            addToCartItem({ name, price, image }, 1);

            const originalText = btn.textContent;
            btn.textContent = "Added ✓";
            setTimeout(() => { btn.textContent = originalText; }, 1000);
        });
    });

    updateNavCartCount();
    window.addEventListener("novatech:cart-updated", () => updateNavCartCount(true));

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            if (drawerOverlay.style.display === "flex") drawerOverlay.style.display = "none";
            const navLinks = document.querySelector(".navlinks");
            const navToggle = document.querySelector(".nav-toggle");
            if (navLinks && navLinks.classList.contains("open")) {
                navLinks.classList.remove("open");
                if (navToggle) navToggle.setAttribute("aria-expanded", "false");
            }
        }
    });
}

// ------------------------------------------
// 6. Newsletter, Stay Updated & Contact Forms
// ------------------------------------------
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function initForms() {
    async function subscribeEmail(email) {
        if (API_BASE !== null) {
            try {
                const res = await fetch(`${API_BASE}/api/subscribe`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email })
                });
                const data = await res.json().catch(() => ({}));
                if (res.ok) {
                    return data.message || "Subscribed to NOVATECH newsletter!";
                }
            } catch {
                // Fallback when static
            }
        }
        return "Subscribed to NOVATECH newsletter!";
    }

    document.querySelectorAll(".Quicklinks form").forEach((form) => {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const input = form.querySelector("input");
            const email = (input?.value || "").trim();
            if (!isValidEmail(email)) {
                showToast("Please enter a valid email address.", true);
                return;
            }
            const msg = await subscribeEmail(email);
            showToast(msg);
            if (input) input.value = "";
        });
    });

    const updatedInput = document.querySelector(".updated .form input");
    if (updatedInput) {
        updatedInput.style.padding = "0 12px";
        updatedInput.style.outline = "none";
        updatedInput.addEventListener("focus", () => {
            updatedInput.style.boxShadow = "0 0 8px rgba(0, 217, 255, 0.35)";
        });
        updatedInput.addEventListener("blur", () => {
            updatedInput.style.boxShadow = "none";
        });
        updatedInput.addEventListener("keydown", async (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                if (!isValidEmail(updatedInput.value)) {
                    showToast("Please enter a valid email address.", true);
                    return;
                }
                const msg = await subscribeEmail(updatedInput.value.trim());
                showToast(msg);
                updatedInput.value = "";
            }
        });
    }

    const contactForm = document.querySelector(".contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const name = contactForm.querySelector("#c-name")?.value.trim() || "";
            const email = contactForm.querySelector("#c-email")?.value.trim() || "";
            const subject = contactForm.querySelector("#c-subject")?.value.trim() || "";
            const message = contactForm.querySelector("#c-message")?.value.trim() || "";

            if (!name || !isValidEmail(email) || !subject || !message) {
                showToast("Please fill in all fields with a valid email.", true);
                return;
            }

            if (API_BASE !== null) {
                try {
                    await fetch(`${API_BASE}/api/contact`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ name, email, subject, message })
                    });
                } catch {
                    // Fallback when static
                }
            }

            showToast(`Thank you, ${name}! Your message has been sent.`);
            contactForm.reset();
        });
    }
}

// ------------------------------------------
// 7. Contact Info Cards & Back-to-Top Button
// ------------------------------------------
function initContactCards() {
    document.querySelectorAll(".contact-card").forEach((card) => {
        const text = card.querySelector("p")?.textContent.trim() || "";
        if (/^\+?\d[\d\s-]{6,}$/.test(text)) {
            card.style.cursor = "pointer";
            card.addEventListener("click", () => {
                window.location.href = `tel:${text.replace(/\s+/g, "")}`;
            });
        } else if (text.includes("@")) {
            card.style.cursor = "pointer";
            card.addEventListener("click", () => {
                window.location.href = `mailto:${text}`;
            });
        }
    });
}

function initBackToTop() {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "↑";
    btn.title = "Back to top";
    btn.setAttribute("aria-label", "Back to top");
    Object.assign(btn.style, {
        position: "fixed",
        bottom: "20px",
        left: "20px",
        zIndex: "9989",
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        backgroundColor: "#101827",
        color: "#00D9FF",
        border: "1px solid #00D9FF",
        fontSize: "18px",
        fontWeight: "700",
        cursor: "pointer",
        display: "none",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 12px rgba(0, 217, 255, 0.25)",
        transition: "transform 0.2s ease"
    });
    document.body.appendChild(btn);

    let ticking = false;
    window.addEventListener("scroll", () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                btn.style.display = window.scrollY > 300 ? "inline-flex" : "none";
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// ------------------------------------------
// 8. Premium Product Details Modal (Description + Uses + Specs)
// ------------------------------------------
function initQuickView(products) {
    const productLookup = new Map((products || []).map((p) => [p.name.toLowerCase(), p]));

    const overlay = document.createElement("div");
    Object.assign(overlay.style, {
        position: "fixed",
        inset: "0",
        zIndex: "9997",
        backgroundColor: "rgba(8, 13, 24, 0.85)",
        backdropFilter: "blur(8px)",
        display: "none",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px"
    });

    const box = document.createElement("div");
    box.className = "novatech-modal-pop";
    Object.assign(box.style, {
        backgroundColor: "#101827",
        border: "1px solid #00D9FF",
        boxShadow: "0 16px 48px rgba(0, 217, 255, 0.24)",
        borderRadius: "18px",
        width: "100%",
        maxWidth: "780px",
        maxHeight: "90vh",
        overflowY: "auto",
        padding: "24px",
        color: "#FFFFFF",
        fontFamily: "Arial, Helvetica, sans-serif",
        position: "relative"
    });
    overlay.appendChild(box);
    document.body.appendChild(overlay);

    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) overlay.style.display = "none";
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && overlay.style.display === "flex") {
            overlay.style.display = "none";
        }
    });

    function openQuickView(item) {
        const meta = productLookup.get(item.name.toLowerCase()) || {};
        const category = (item.category || meta.category || "Tech").toUpperCase();
        const brand = (item.brand || meta.brand || "NOVATECH").toUpperCase();
        const inStock = item.inStock !== undefined ? item.inStock : (meta.inStock !== false);
        const desc = item.description || meta.description || "Genuine high-quality tech gear backed by NOVATECH warranty and fast delivery.";
        const uses = item.uses || meta.uses || ["Daily Productivity", "Gaming & Entertainment", "Home & Office Setup"];
        const specs = item.specs || meta.specs || ["1 Year Warranty", "Genuine Product", "Fast Delivery"];
        let qty = 1;

        box.innerHTML = "";

        const topBar = document.createElement("div");
        Object.assign(topBar.style, {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "18px",
            gap: "12px"
        });

        const badgeWrap = document.createElement("div");
        Object.assign(badgeWrap.style, { display: "flex", gap: "8px", flexWrap: "wrap" });
        [category, brand, inStock ? "In Stock" : "Out of Stock"].forEach((label, idx) => {
            const badge = document.createElement("span");
            badge.textContent = label;
            const isStockBadge = idx === 2;
            const stockColor = inStock ? "#00D9FF" : "#FF6B6B";
            Object.assign(badge.style, {
                fontSize: "12px",
                padding: "4px 10px",
                borderRadius: "999px",
                backgroundColor: isStockBadge ? (inStock ? "rgba(0, 217, 255, 0.14)" : "rgba(255, 107, 107, 0.14)") : "#142238",
                color: isStockBadge ? stockColor : "#C5CBCE",
                border: `1px solid ${isStockBadge ? stockColor : "#263B52"}`,
                fontWeight: "600"
            });
            badgeWrap.appendChild(badge);
        });

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.textContent = "✕";
        Object.assign(closeBtn.style, {
            background: "#142238",
            border: "1px solid #263B52",
            borderRadius: "50%",
            width: "34px",
            height: "34px",
            color: "#FFFFFF",
            fontSize: "16px",
            cursor: "pointer",
            flexShrink: "0"
        });
        closeBtn.addEventListener("click", () => { overlay.style.display = "none"; });
        topBar.append(badgeWrap, closeBtn);

        const grid = document.createElement("div");
        grid.className = "qv-grid";

        // Left column: image + specs
        const leftCol = document.createElement("div");
        const imgEl = document.createElement("img");
        imgEl.src = item.image;
        imgEl.alt = item.name;
        Object.assign(imgEl.style, {
            width: "100%",
            aspectRatio: "4 / 3",
            objectFit: "cover",
            borderRadius: "14px",
            border: "1px solid #1E3A5F"
        });

        const specsBox = document.createElement("div");
        specsBox.className = "qv-specs";
        specs.forEach((s) => {
            const chip = document.createElement("span");
            chip.textContent = s;
            specsBox.appendChild(chip);
        });
        leftCol.append(imgEl, specsBox);

        // Right column: title, price, description, uses, premium add to cart
        const rightCol = document.createElement("div");

        const titleEl = document.createElement("h3");
        titleEl.textContent = item.name;
        Object.assign(titleEl.style, { fontSize: "26px", color: "#FFFFFF", lineHeight: "1.2" });

        const priceEl = document.createElement("p");
        priceEl.textContent = `Rs. ${item.price.toLocaleString()}`;
        Object.assign(priceEl.style, { fontSize: "22px", fontWeight: "800", color: "#00D9FF", marginTop: "8px" });

        const descHeading = document.createElement("h4");
        descHeading.textContent = "Description";
        Object.assign(descHeading.style, { color: "#00D9FF", fontSize: "13px", textTransform: "uppercase", letterSpacing: "1px", marginTop: "16px" });

        const descEl = document.createElement("p");
        descEl.textContent = desc;
        Object.assign(descEl.style, { fontSize: "14px", lineHeight: "1.6", color: "#CBD5E1", marginTop: "6px" });

        const usesHeading = document.createElement("h4");
        usesHeading.textContent = "Ideal Uses";
        Object.assign(usesHeading.style, { color: "#00D9FF", fontSize: "13px", textTransform: "uppercase", letterSpacing: "1px", marginTop: "16px" });

        const usesList = document.createElement("ul");
        usesList.className = "qv-uses";
        uses.forEach((u) => {
            const li = document.createElement("li");
            li.textContent = u;
            usesList.appendChild(li);
        });

        const actionRow = document.createElement("div");
        Object.assign(actionRow.style, {
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginTop: "20px",
            flexWrap: "wrap"
        });

        const qtyBox = document.createElement("div");
        Object.assign(qtyBox.style, {
            display: inStock ? "flex" : "none",
            alignItems: "center",
            border: "1px solid #263B52",
            borderRadius: "10px",
            backgroundColor: "#142238",
            overflow: "hidden"
        });

        const qtyVal = document.createElement("span");
        qtyVal.textContent = "1";
        Object.assign(qtyVal.style, { padding: "0 14px", fontWeight: "700", fontSize: "15px" });

        const addCartBtn = document.createElement("button");
        addCartBtn.type = "button";
        const updateAddBtnText = () => {
            addCartBtn.textContent = inStock
                ? `Add to Cart — Rs. ${(item.price * qty).toLocaleString()}`
                : "Out of Stock";
        };
        updateAddBtnText();
        addCartBtn.disabled = !inStock;
        Object.assign(addCartBtn.style, {
            flex: "1",
            minWidth: "180px",
            height: "42px",
            border: "none",
            borderRadius: "10px",
            background: inStock ? "linear-gradient(135deg, #00D9FF, #00B1D0)" : "#263B52",
            color: inStock ? "#080D18" : "#8C98A8",
            fontSize: "14px",
            fontWeight: "800",
            cursor: inStock ? "pointer" : "not-allowed",
            boxShadow: inStock ? "0 4px 16px rgba(0, 217, 255, 0.3)" : "none"
        });

        const mkQtyBtn = (text, delta) => {
            const b = document.createElement("button");
            b.type = "button";
            b.textContent = text;
            Object.assign(b.style, {
                width: "36px",
                height: "40px",
                border: "none",
                backgroundColor: "transparent",
                color: "#FFFFFF",
                fontSize: "16px",
                cursor: "pointer"
            });
            b.addEventListener("click", () => {
                qty = Math.max(1, qty + delta);
                qtyVal.textContent = String(qty);
                updateAddBtnText();
            });
            return b;
        };
        qtyBox.append(mkQtyBtn("-", -1), qtyVal, mkQtyBtn("+", 1));

        if (inStock) {
            addCartBtn.addEventListener("click", () => {
                addToCartItem({ name: item.name, price: item.price, image: item.image }, qty);
                overlay.style.display = "none";
                window.dispatchEvent(new Event("novatech:open-cart"));
            });
        }

        const favBtn = document.createElement("button");
        favBtn.type = "button";
        favBtn.title = "Save to Favorites";
        const isFav = () => getWishlist().some((w) => w.name === item.name);
        const renderFav = () => {
            favBtn.textContent = isFav() ? "♥" : "♡";
            favBtn.style.color = isFav() ? "#FF4D6D" : "#E5E7EB";
            favBtn.style.borderColor = isFav() ? "#FF4D6D" : "#263B52";
        };
        Object.assign(favBtn.style, {
            width: "42px",
            height: "42px",
            borderRadius: "10px",
            backgroundColor: "#142238",
            border: "1px solid #263B52",
            fontSize: "18px",
            cursor: "pointer"
        });
        renderFav();
        favBtn.addEventListener("click", () => {
            toggleWishlistItem({ name: item.name, price: item.price, image: item.image });
            renderFav();
        });

        const cmpBtn = document.createElement("button");
        cmpBtn.type = "button";
        cmpBtn.title = "Compare Product";
        const renderCmp = () => {
            const active = getCompareList().some((c) => c.name === item.name);
            cmpBtn.textContent = active ? "⇄ Added" : "⇄ Compare";
            cmpBtn.style.color = active ? "#080D18" : "#00D9FF";
            cmpBtn.style.backgroundColor = active ? "#00D9FF" : "#142238";
            cmpBtn.style.borderColor = "#00D9FF";
        };
        Object.assign(cmpBtn.style, {
            height: "42px",
            padding: "0 12px",
            borderRadius: "10px",
            border: "1px solid #00D9FF",
            fontSize: "13px",
            fontWeight: "700",
            cursor: "pointer"
        });
        renderCmp();
        cmpBtn.addEventListener("click", () => {
            toggleCompareItem({
                name: item.name, price: item.price, image: item.image,
                category, brand, inStock, specs, uses
            });
            renderCmp();
        });

        actionRow.append(qtyBox, addCartBtn, favBtn, cmpBtn);

        if (item.fromHome) {
            const shopLink = document.createElement("button");
            shopLink.type = "button";
            shopLink.textContent = "Browse Category in Shop →";
            Object.assign(shopLink.style, {
                marginTop: "12px",
                width: "100%",
                height: "36px",
                border: "1px solid #00D9FF",
                borderRadius: "8px",
                backgroundColor: "transparent",
                color: "#00D9FF",
                fontWeight: "600",
                cursor: "pointer"
            });
            shopLink.addEventListener("click", () => {
                window.location.href = `shop.html?category=${item.category || "laptop"}`;
            });
            rightCol.append(titleEl, priceEl, descHeading, descEl, usesHeading, usesList, actionRow, shopLink);
        } else {
            rightCol.append(titleEl, priceEl, descHeading, descEl, usesHeading, usesList, actionRow);
        }

        grid.append(leftCol, rightCol);
        box.append(topBar, grid);

        // Related Products from same category
        const related = (products || [])
            .filter((p) => p.name.toLowerCase() !== item.name.toLowerCase() && p.category.toLowerCase() === (item.category || meta.category || "").toLowerCase())
            .slice(0, 3);
        if (related.length > 0) {
            const relWrap = document.createElement("div");
            relWrap.className = "qv-related";
            const relH = document.createElement("h4");
            relH.textContent = "Related Products";
            const relGrid = document.createElement("div");
            relGrid.className = "qv-related-grid";
            related.forEach((rel) => {
                const rc = document.createElement("div");
                rc.className = "qv-related-card";
                rc.innerHTML = `<img src="${rel.image}" alt="${rel.name}"><p>${rel.name}</p><span>Rs. ${rel.price.toLocaleString()}</span>`;
                rc.addEventListener("click", () => openQuickView({ ...rel, fromHome: item.fromHome }));
                relGrid.appendChild(rc);
            });
            relWrap.append(relH, relGrid);
            box.appendChild(relWrap);
        }

        overlay.style.display = "flex";
    }

    window.addEventListener("novatech:quick-view", (e) => {
        if (e.detail) openQuickView(e.detail);
    });

    // Clicking anywhere on a Shop product card (except buttons) opens Quick View
    document.querySelectorAll(".shop-img > div").forEach((card) => {
        const imgEl = card.querySelector("img");
        const titleEl = card.querySelector("h5");
        if (!imgEl || !titleEl) return;

        card.addEventListener("click", (e) => {
            if (e.target.closest("button")) return;
            const name = titleEl.textContent.trim();
            const price = Number(card.dataset.price || 0);
            openQuickView({
                name,
                price,
                image: imgEl.getAttribute("src") || "",
                category: card.dataset.category || "",
                brand: card.dataset.brand || "",
                inStock: card.dataset.inStock === "true",
                fromHome: false
            });
        });
    });
}

// ------------------------------------------
// 9. GPU Scroll Progress Bar & Smooth Reveal
// ------------------------------------------
function initScrollProgress() {
    const bar = document.createElement("div");
    Object.assign(bar.style, {
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        height: "3px",
        background: "linear-gradient(90deg, #00B1D0, #00D9FF)",
        boxShadow: "0 0 8px rgba(0, 217, 255, 0.6)",
        transformOrigin: "left center",
        transform: "scaleX(0)",
        willChange: "transform",
        zIndex: "1100",
        pointerEvents: "none"
    });
    document.body.appendChild(bar);

    let ticking = false;
    const updateBar = () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
        bar.style.transform = `scaleX(${ratio})`;
        ticking = false;
    };

    window.addEventListener("scroll", () => {
        if (!ticking) {
            requestAnimationFrame(updateBar);
            ticking = true;
        }
    }, { passive: true });
    updateBar();
}

function initScrollReveal() {
    const targets = document.querySelectorAll(
        ".c-img1, .c-img2, .c-img3, .c-img4, .featured-grid-js > div, .shop-img > div, .cnovetch-b > div, .v-symbol > div, .cfeedback-box, .p-boxe, .p-boxe2, .p-boxe3, .p-boxe4, .contact-card, .contact-form-box, .icons > div"
    );
    if (targets.length === 0) return;

    if (!("IntersectionObserver" in window)) {
        targets.forEach((el) => el.classList.add("revealed"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );

    targets.forEach((el, idx) => {
        el.classList.add("reveal-item");
        el.style.transitionDelay = `${(idx % 4) * 50}ms`;
        observer.observe(el);
        el.addEventListener("transitionend", () => {
            el.style.transitionDelay = "0ms";
        }, { once: true });
    });
}

// ------------------------------------------
// 10. Wishlist / Favorites System (Linked to Navbar)
// ------------------------------------------
const WISHLIST_KEY = "novatech_wishlist";

function getWishlist() {
    try {
        return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
    } catch {
        return [];
    }
}

function saveWishlist(list) {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
}

function toggleWishlistItem(item) {
    const list = getWishlist();
    const index = list.findIndex((i) => i.name === item.name);
    if (index >= 0) {
        list.splice(index, 1);
        showToast(`${item.name} removed from favorites.`);
    } else {
        list.push({ name: item.name, price: item.price, image: item.image || "" });
        showToast(`${item.name} saved to favorites!`);
    }
    saveWishlist(list);
    window.dispatchEvent(new Event("novatech:wishlist-updated"));
}

function initWishlistSystem(products) {
    const productByName = new Map((products || []).map((p) => [p.name.toLowerCase(), p]));

    const modal = document.createElement("div");
    Object.assign(modal.style, {
        position: "fixed",
        inset: "0",
        zIndex: "9998",
        backgroundColor: "rgba(8, 13, 24, 0.84)",
        backdropFilter: "blur(6px)",
        display: "none",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px"
    });

    const modalBox = document.createElement("div");
    modalBox.className = "novatech-modal-pop";
    Object.assign(modalBox.style, {
        backgroundColor: "#101827",
        border: "1px solid #00D9FF",
        borderRadius: "15px",
        width: "100%",
        maxWidth: "460px",
        maxHeight: "82vh",
        overflowY: "auto",
        padding: "20px",
        color: "#FFFFFF",
        fontFamily: "Arial, Helvetica, sans-serif"
    });
    modal.appendChild(modalBox);
    document.body.appendChild(modal);

    modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.style.display = "none";
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.style.display === "flex") modal.style.display = "none";
    });

    function updateNavWishCount() {
        const list = getWishlist();
        const badge = document.getElementById("nav-wish-count");
        if (badge) {
            badge.textContent = String(list.length);
            badge.style.display = list.length > 0 ? "inline-flex" : "none";
        }
    }

    function renderWishlistModal() {
        const list = getWishlist();
        modalBox.innerHTML = "";

        const header = document.createElement("div");
        Object.assign(header.style, {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #1E3A5F",
            paddingBottom: "10px",
            marginBottom: "14px"
        });
        const title = document.createElement("h3");
        title.textContent = "♥ Your Favorites";
        title.style.color = "#00D9FF";

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.textContent = "✕";
        Object.assign(closeBtn.style, {
            background: "transparent",
            border: "none",
            color: "#FFFFFF",
            fontSize: "18px",
            cursor: "pointer"
        });
        closeBtn.addEventListener("click", () => { modal.style.display = "none"; });
        header.append(title, closeBtn);
        modalBox.appendChild(header);

        if (list.length === 0) {
            const empty = document.createElement("p");
            empty.textContent = "No favorite items saved yet. Click ♡ on any product to save it here!";
            empty.style.color = "#A7B1B8";
            modalBox.appendChild(empty);
            return;
        }

        list.forEach((item, idx) => {
            const prod = productByName.get(item.name.toLowerCase());
            const imgSrc = resolveAsset(item.image || prod?.image || "/images/laptop.jpg");

            const row = document.createElement("div");
            Object.assign(row.style, {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
                padding: "10px 0",
                borderBottom: "1px solid #1E3047"
            });

            const left = document.createElement("div");
            Object.assign(left.style, { display: "flex", alignItems: "center", gap: "10px", minWidth: "0" });
            const thumb = document.createElement("img");
            thumb.src = imgSrc;
            thumb.alt = item.name;
            Object.assign(thumb.style, { width: "44px", height: "44px", borderRadius: "8px", objectFit: "cover", flexShrink: "0" });

            const info = document.createElement("div");
            const nameEl = document.createElement("div");
            nameEl.textContent = item.name;
            nameEl.style.fontWeight = "600";
            nameEl.style.fontSize = "14px";
            const priceEl = document.createElement("div");
            priceEl.textContent = `Rs. ${item.price.toLocaleString()}`;
            priceEl.style.color = "#00D9FF";
            priceEl.style.fontSize = "13px";
            info.append(nameEl, priceEl);
            left.append(thumb, info);

            const btns = document.createElement("div");
            Object.assign(btns.style, { display: "flex", gap: "8px", flexShrink: "0" });

            const moveBtn = document.createElement("button");
            moveBtn.type = "button";
            moveBtn.textContent = "+ Cart";
            Object.assign(moveBtn.style, {
                backgroundColor: "#00D9FF",
                color: "#080D18",
                border: "none",
                borderRadius: "6px",
                padding: "6px 10px",
                fontWeight: "700",
                fontSize: "12px",
                cursor: "pointer"
            });
            moveBtn.addEventListener("click", () => {
                addToCartItem({ name: item.name, price: item.price, image: imgSrc }, 1);
            });

            const rmBtn = document.createElement("button");
            rmBtn.type = "button";
            rmBtn.textContent = "✕";
            Object.assign(rmBtn.style, {
                backgroundColor: "#142238",
                color: "#FF6B6B",
                border: "1px solid #263B52",
                borderRadius: "6px",
                padding: "6px 9px",
                fontSize: "12px",
                cursor: "pointer"
            });
            rmBtn.addEventListener("click", () => {
                const updated = getWishlist();
                updated.splice(idx, 1);
                saveWishlist(updated);
                window.dispatchEvent(new Event("novatech:wishlist-updated"));
                renderWishlistModal();
            });

            btns.append(moveBtn, rmBtn);
            row.append(left, btns);
            modalBox.appendChild(row);
        });
    }

    window.addEventListener("novatech:open-wishlist", () => {
        renderWishlistModal();
        modal.style.display = "flex";
    });

    const heartButtons = [];
    function syncCardHearts() {
        const list = getWishlist();
        heartButtons.forEach(({ btn, name }) => {
            const active = list.some((i) => i.name === name);
            btn.textContent = active ? "♥" : "♡";
            btn.style.color = active ? "#FF4D6D" : "#E5E7EB";
            btn.style.borderColor = active ? "#FF4D6D" : "#263B52";
        });
    }

    document.querySelectorAll(".shop-img > div, .featured-grid-js > div").forEach((card) => {
        const titleEl = card.querySelector("h5, h3");
        const priceEl = card.querySelector("p");
        const imgEl = card.querySelector("img");
        if (!titleEl || !priceEl) return;

        const name = titleEl.textContent.trim();
        const price = card.dataset.price
            ? Number(card.dataset.price)
            : Number(priceEl.textContent.replace(/[^0-9]/g, "")) || 0;
        const image = imgEl?.getAttribute("src") || "";
        card.style.position = "relative";

        const heart = document.createElement("button");
        heart.type = "button";
        heart.title = "Save to Favorites";
        Object.assign(heart.style, {
            position: "absolute",
            top: "22px",
            right: "22px",
            width: "34px",
            height: "34px",
            borderRadius: "50%",
            backgroundColor: "rgba(16, 24, 39, 0.85)",
            border: "1px solid #263B52",
            fontSize: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            zIndex: "3",
            transition: "transform 0.2s ease, border-color 0.2s ease"
        });

        heart.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleWishlistItem({ name, price, image });
            heart.classList.remove("heart-pop");
            void heart.offsetWidth;
            heart.classList.add("heart-pop");
        });

        card.appendChild(heart);
        heartButtons.push({ btn: heart, name });
    });

    window.addEventListener("novatech:wishlist-updated", () => {
        updateNavWishCount();
        syncCardHearts();
    });

    syncCardHearts();
    updateNavWishCount();
}

// ------------------------------------------
// 11. About Stats & Reviews Interactive Form
// ------------------------------------------
function initAboutStats() {
    const valuesSection = document.querySelector(".values");
    if (!valuesSection) return;

    const statsData = [
        { target: 5000, suffix: "+", label: "Happy Customers" },
        { target: 150, suffix: "+", label: "Tech Products" },
        { target: 24, suffix: "/7", label: "Customer Support" },
        { target: 100, suffix: "%", label: "Genuine Warranty" }
    ];

    const strip = document.createElement("div");
    Object.assign(strip.style, {
        maxWidth: "1100px",
        margin: "24px auto 36px",
        padding: "0 16px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "16px"
    });

    const numEls = [];
    statsData.forEach((stat) => {
        const card = document.createElement("div");
        Object.assign(card.style, {
            backgroundColor: "#142238",
            border: "1px solid #263B52",
            borderRadius: "14px",
            padding: "20px 14px",
            textAlign: "center"
        });

        const num = document.createElement("div");
        num.textContent = `0${stat.suffix}`;
        Object.assign(num.style, { color: "#00D9FF", fontSize: "30px", fontWeight: "700" });

        const lbl = document.createElement("div");
        lbl.textContent = stat.label;
        Object.assign(lbl.style, { color: "#C5CBCE", fontSize: "14px", marginTop: "6px" });

        card.append(num, lbl);
        strip.appendChild(card);
        numEls.push({ el: num, target: stat.target, suffix: stat.suffix });
    });

    valuesSection.parentNode.insertBefore(strip, valuesSection);

    let animated = false;
    const runCounters = () => {
        if (animated) return;
        animated = true;
        numEls.forEach(({ el, target, suffix }) => {
            const start = performance.now();
            const duration = 1100;
            const step = (now) => {
                const progress = Math.min(1, (now - start) / duration);
                const val = Math.floor(progress * target);
                el.textContent = `${val.toLocaleString()}${suffix}`;
                if (progress < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        });
    };

    if ("IntersectionObserver" in window) {
        const obs = new IntersectionObserver((entries) => {
            if (entries.some((e) => e.isIntersecting)) {
                runCounters();
                obs.disconnect();
            }
        }, { threshold: 0.2 });
        obs.observe(strip);
    } else {
        runCounters();
    }
}

function initReviewsEnhancements() {
    const ratingEl = document.querySelector(".cfeedback-box h5");
    if (ratingEl) {
        const start = performance.now();
        const animateRating = (now) => {
            const p = Math.min(1, (now - start) / 900);
            ratingEl.textContent = `${(p * 4.8).toFixed(1)} / 5`;
            if (p < 1) requestAnimationFrame(animateRating);
        };
        requestAnimationFrame(animateRating);
    }

    const reviewsSection = document.querySelector(".p-say");
    if (!reviewsSection) return;

    const REVIEWS_KEY = "novatech_reviews";
    const getSavedReviews = () => {
        try { return JSON.parse(localStorage.getItem(REVIEWS_KEY)) || []; }
        catch { return []; }
    };

    const appendReviewCard = (rev) => {
        const box = document.createElement("div");
        box.className = "p-boxe";

        const left = document.createElement("div");
        left.className = "p-box1";
        const nameH2 = document.createElement("h2");
        nameH2.textContent = rev.name;
        const prodH4 = document.createElement("h4");
        prodH4.textContent = rev.product;
        const quoteP = document.createElement("p");
        quoteP.textContent = `"${rev.comment}"`;
        left.append(nameH2, prodH4, quoteP);

        const right = document.createElement("div");
        right.className = "p-box-1-i";
        const starsH3 = document.createElement("h3");
        starsH3.textContent = "★".repeat(rev.stars) + "☆".repeat(5 - rev.stars);
        right.appendChild(starsH3);

        box.append(left, right);
        reviewsSection.appendChild(box);
    };

    if (API_BASE !== null) {
        fetch(`${API_BASE}/api/reviews`)
            .then((res) => (res.ok ? res.json() : []))
            .then((remoteReviews) => {
                if (Array.isArray(remoteReviews) && remoteReviews.length > 0) {
                    remoteReviews.forEach(appendReviewCard);
                } else {
                    getSavedReviews().forEach(appendReviewCard);
                }
            })
            .catch(() => {
                getSavedReviews().forEach(appendReviewCard);
            });
    } else {
        getSavedReviews().forEach(appendReviewCard);
    }

    const wrapper = document.createElement("div");
    Object.assign(wrapper.style, {
        maxWidth: "1200px",
        margin: "12px auto 28px",
        padding: "0 20px"
    });

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.textContent = "+ Write a Review";
    Object.assign(toggleBtn.style, {
        backgroundColor: "#00D9FF",
        color: "#080D18",
        border: "none",
        borderRadius: "8px",
        padding: "10px 18px",
        fontWeight: "700",
        cursor: "pointer"
    });

    const form = document.createElement("form");
    Object.assign(form.style, {
        display: "none",
        flexDirection: "column",
        gap: "12px",
        marginTop: "14px",
        backgroundColor: "#142238",
        border: "1px solid #263B52",
        borderRadius: "15px",
        padding: "20px"
    });

    const inpStyle = {
        width: "100%",
        backgroundColor: "#0B1324",
        border: "1px solid #263B52",
        borderRadius: "8px",
        color: "#FFFFFF",
        padding: "10px 12px",
        fontSize: "14px",
        outline: "none",
        boxSizing: "border-box"
    };

    const nameIn = document.createElement("input");
    nameIn.type = "text";
    nameIn.placeholder = "Your Name";
    nameIn.required = true;
    Object.assign(nameIn.style, inpStyle);

    const prodIn = document.createElement("input");
    prodIn.type = "text";
    prodIn.placeholder = "Product Purchased (e.g. RTX Gaming Laptop)";
    prodIn.required = true;
    Object.assign(prodIn.style, inpStyle);

    const starSelect = document.createElement("select");
    Object.assign(starSelect.style, inpStyle);
    [5, 4, 3, 2, 1].forEach((s) => {
        const opt = document.createElement("option");
        opt.value = String(s);
        opt.textContent = `${"★".repeat(s)} (${s} Stars)`;
        starSelect.appendChild(opt);
    });

    const commentIn = document.createElement("textarea");
    commentIn.rows = 3;
    commentIn.placeholder = "Share your experience...";
    commentIn.required = true;
    Object.assign(commentIn.style, inpStyle);

    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.textContent = "Post Review";
    Object.assign(submitBtn.style, {
        backgroundColor: "#00D9FF",
        color: "#080D18",
        border: "none",
        borderRadius: "8px",
        padding: "10px 16px",
        fontWeight: "700",
        cursor: "pointer"
    });

    form.append(nameIn, prodIn, starSelect, commentIn, submitBtn);

    toggleBtn.addEventListener("click", () => {
        const open = form.style.display === "flex";
        form.style.display = open ? "none" : "flex";
        toggleBtn.textContent = open ? "+ Write a Review" : "✕ Close Form";
    });

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const rev = {
            name: nameIn.value.trim(),
            product: prodIn.value.trim(),
            stars: Number(starSelect.value) || 5,
            comment: commentIn.value.trim()
        };
        if (!rev.name || !rev.product || !rev.comment) {
            showToast("Please complete all review fields.", true);
            return;
        }
        if (API_BASE !== null) {
            try {
                await fetch(`${API_BASE}/api/reviews`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(rev)
                });
            } catch {
                const saved = getSavedReviews();
                saved.push(rev);
                localStorage.setItem(REVIEWS_KEY, JSON.stringify(saved));
            }
        } else {
            const saved = getSavedReviews();
            saved.push(rev);
            localStorage.setItem(REVIEWS_KEY, JSON.stringify(saved));
        }
        appendReviewCard(rev);
        form.reset();
        form.style.display = "none";
        toggleBtn.textContent = "+ Write a Review";
        showToast("Thank you! Your review has been posted.");
    });

    wrapper.append(toggleBtn, form);
    reviewsSection.appendChild(wrapper);
}

// ------------------------------------------
// 12. Smooth 60fps 3D Card Tilt (Desktop)
// ------------------------------------------
function initCardTilt() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if ("ontouchstart" in window && navigator.maxTouchPoints > 0) return;

    const cards = document.querySelectorAll(".c-img1, .c-img2, .c-img3, .c-img4, .featured-grid-js > div, .cnovetch-b > div, .cfeedback-box");
    cards.forEach((card) => {
        let rafId = null;
        card.addEventListener("mouseenter", () => {
            card.style.transition = "transform 0.14s ease-out, border-color 0.25s ease, box-shadow 0.25s ease";
        });
        card.addEventListener("mousemove", (e) => {
            const clientX = e.clientX;
            const clientY = e.clientY;
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                const rect = card.getBoundingClientRect();
                const x = (clientX - rect.left) / rect.width - 0.5;
                const y = (clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `perspective(800px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-4px)`;
            });
        });
        card.addEventListener("mouseleave", () => {
            if (rafId) cancelAnimationFrame(rafId);
            card.style.transition = "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease";
            card.style.transform = "";
        });
    });
}

// ------------------------------------------
// 13. Global Instant Search (Ctrl+K)
// ------------------------------------------
function initGlobalSearch(products) {
    const overlay = document.createElement("div");
    Object.assign(overlay.style, {
        position: "fixed", inset: "0", zIndex: "9998",
        backgroundColor: "rgba(8, 13, 24, 0.85)", backdropFilter: "blur(8px)",
        display: "none", alignItems: "flex-start", justifyContent: "center", padding: "70px 16px 20px"
    });

    const box = document.createElement("div");
    box.className = "novatech-modal-pop";
    Object.assign(box.style, {
        backgroundColor: "#101827", border: "1px solid #00D9FF",
        boxShadow: "0 16px 48px rgba(0, 217, 255, 0.22)", borderRadius: "16px",
        width: "100%", maxWidth: "600px", maxHeight: "75vh", display: "flex", flexDirection: "column",
        overflow: "hidden", color: "#FFFFFF", fontFamily: "inherit"
    });

    const top = document.createElement("div");
    Object.assign(top.style, {
        display: "flex", alignItems: "center", gap: "10px", padding: "14px 16px",
        borderBottom: "1px solid #1E3A5F"
    });
    const icon = document.createElement("span");
    icon.innerHTML = `<i class="fa-solid fa-magnifying-glass"></i>`;
    icon.style.color = "#00D9FF";

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Search laptops, PCs, keyboards, mice, monitors...";
    Object.assign(input.style, {
        flex: "1", backgroundColor: "transparent", border: "none", color: "#FFFFFF",
        fontSize: "15px", outline: "none"
    });

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "✕";
    Object.assign(closeBtn.style, {
        background: "transparent", border: "none", color: "#94A3B8", fontSize: "18px", cursor: "pointer"
    });
    closeBtn.addEventListener("click", () => { overlay.style.display = "none"; });
    top.append(icon, input, closeBtn);

    const results = document.createElement("div");
    Object.assign(results.style, { overflowY: "auto", padding: "10px 14px", display: "flex", flexDirection: "column", gap: "8px" });

    function renderResults(q) {
        const query = q.trim().toLowerCase();
        const matches = (products || []).filter((p) =>
            !query ||
            p.name.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query) ||
            p.brand.toLowerCase().includes(query) ||
            (p.uses || []).some((u) => u.toLowerCase().includes(query))
        );

        results.innerHTML = "";
        if (matches.length === 0) {
            results.innerHTML = `<p style="color:#94A3B8;text-align:center;padding:24px;">No matching products found.</p>`;
            return;
        }

        matches.slice(0, 8).forEach((p) => {
            const row = document.createElement("div");
            Object.assign(row.style, {
                display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px",
                padding: "8px 10px", borderRadius: "10px", backgroundColor: "#142238",
                border: "1px solid #263B52", cursor: "pointer", transition: "border-color 0.2s ease"
            });
            row.addEventListener("mouseenter", () => { row.style.borderColor = "#00D9FF"; });
            row.addEventListener("mouseleave", () => { row.style.borderColor = "#263B52"; });
            row.innerHTML = `
                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                    <img src="${p.image}" alt="${p.name}" style="width:46px;height:46px;border-radius:8px;object-fit:cover;flex-shrink:0;">
                    <div style="min-width:0;">
                        <div style="font-weight:600;font-size:14px;color:#fff;">${p.name}</div>
                        <div style="font-size:12px;color:#94A3B8;">${p.category.toUpperCase()} · ${p.brand.toUpperCase()}</div>
                    </div>
                </div>
                <strong style="color:#00D9FF;font-size:14px;white-space:nowrap;">Rs. ${p.price.toLocaleString()}</strong>
            `;
            row.addEventListener("click", () => {
                overlay.style.display = "none";
                window.dispatchEvent(new CustomEvent("novatech:quick-view", { detail: { ...p, fromHome: true } }));
            });
            results.appendChild(row);
        });
    }

    input.addEventListener("input", () => renderResults(input.value));
    overlay.appendChild(box);
    box.append(top, results);
    document.body.appendChild(overlay);

    overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.style.display = "none"; });
    window.addEventListener("novatech:open-search", () => {
        overlay.style.display = "flex";
        renderResults(input.value);
        setTimeout(() => input.focus(), 50);
    });
    document.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            window.dispatchEvent(new Event("novatech:open-search"));
        } else if (e.key === "Escape" && overlay.style.display === "flex") {
            overlay.style.display = "none";
        }
    });
}

// ------------------------------------------
// 14. My Orders Modal (Order History)
// ------------------------------------------
function initOrdersModal() {
    const getOrders = () => {
        try { return JSON.parse(localStorage.getItem("novatech_orders")) || []; }
        catch { return []; }
    };

    const updateCount = () => {
        const badge = document.getElementById("nav-orders-count");
        const count = getOrders().length;
        if (badge) {
            badge.textContent = String(count);
            badge.style.display = count > 0 ? "inline-flex" : "none";
        }
    };

    const overlay = document.createElement("div");
    Object.assign(overlay.style, {
        position: "fixed", inset: "0", zIndex: "9998",
        backgroundColor: "rgba(8, 13, 24, 0.84)", backdropFilter: "blur(6px)",
        display: "none", alignItems: "center", justifyContent: "center", padding: "16px"
    });
    const box = document.createElement("div");
    box.className = "novatech-modal-pop";
    Object.assign(box.style, {
        backgroundColor: "#101827", border: "1px solid #00D9FF", borderRadius: "16px",
        width: "100%", maxWidth: "520px", maxHeight: "82vh", overflowY: "auto",
        padding: "20px", color: "#FFFFFF"
    });
    overlay.appendChild(box);
    document.body.appendChild(overlay);
    overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.style.display = "none"; });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && overlay.style.display === "flex") overlay.style.display = "none"; });

    const renderOrders = async () => {
        let orders = getOrders();
        if (API_BASE !== null) {
            try {
                const res = await fetch(`${API_BASE}/api/orders`);
                if (res.ok) {
                    const remote = await res.json();
                    if (Array.isArray(remote) && remote.length > 0) {
                        orders = remote;
                    }
                }
            } catch {
                // Fallback to localStorage
            }
        }
        orders = orders.slice().reverse();
        box.innerHTML = "";
        const head = document.createElement("div");
        Object.assign(head.style, { display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #1E3A5F", paddingBottom: "10px", marginBottom: "14px" });
        head.innerHTML = `<h3 style="color:#00D9FF;"><i class="fa-solid fa-box"></i> My Orders (${orders.length})</h3>`;
        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.textContent = "✕";
        Object.assign(closeBtn.style, { background: "transparent", border: "none", color: "#fff", fontSize: "18px", cursor: "pointer" });
        closeBtn.addEventListener("click", () => { overlay.style.display = "none"; });
        head.appendChild(closeBtn);
        box.appendChild(head);

        if (orders.length === 0) {
            box.innerHTML += `<p style="color:#94A3B8;">You haven't placed any orders yet.</p>`;
            return;
        }

        orders.forEach((o) => {
            const card = document.createElement("div");
            Object.assign(card.style, {
                backgroundColor: "#142238", border: "1px solid #263B52", borderRadius: "12px",
                padding: "12px", marginBottom: "10px", fontSize: "13.5px"
            });
            const dateStr = o.date ? new Date(o.date).toLocaleDateString() : "";
            const itemNames = (o.items || []).map((i) => `${i.qty}× ${i.name}`).join(", ");
            card.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                    <strong style="color:#00D9FF;">${o.orderId}</strong>
                    <span style="font-size:12px;padding:2px 8px;border-radius:999px;background:rgba(0,217,255,0.14);color:#00D9FF;border:1px solid #00D9FF;">${o.status || "Confirmed"}</span>
                </div>
                <div style="color:#CBD5E1;">${itemNames}</div>
                <div style="display:flex;justify-content:space-between;margin-top:8px;color:#94A3B8;font-size:12.5px;">
                    <span>${dateStr} · ${o.payment || "COD"}</span>
                    <strong style="color:#FFFFFF;">Rs. ${Number(o.total || 0).toLocaleString()}</strong>
                </div>
            `;
            box.appendChild(card);
        });
    };

    window.addEventListener("novatech:open-orders", () => {
        renderOrders();
        overlay.style.display = "flex";
    });
    window.addEventListener("novatech:orders-updated", updateCount);
    updateCount();
}

// ------------------------------------------
// 15. Product Comparison Feature (Side-by-Side)
// ------------------------------------------
const COMPARE_KEY = "novatech_compare";

function getCompareList() {
    try { return JSON.parse(localStorage.getItem(COMPARE_KEY)) || []; }
    catch { return []; }
}

function saveCompareList(list) {
    localStorage.setItem(COMPARE_KEY, JSON.stringify(list));
}

function toggleCompareItem(item) {
    const list = getCompareList();
    const idx = list.findIndex((i) => i.name === item.name);
    if (idx >= 0) {
        list.splice(idx, 1);
        showToast(`${item.name} removed from compare.`);
    } else {
        if (list.length >= 3) {
            showToast("You can compare up to 3 products at once.", true);
            return;
        }
        list.push(item);
        showToast(`${item.name} added to compare!`);
    }
    saveCompareList(list);
    window.dispatchEvent(new Event("novatech:compare-updated"));
}

function initCompareSystem(products) {
    const productLookup = new Map((products || []).map((p) => [p.name.toLowerCase(), p]));

    const cmpBtn = document.createElement("button");
    cmpBtn.type = "button";
    Object.assign(cmpBtn.style, {
        position: "fixed", bottom: "20px", right: "20px", zIndex: "9990",
        backgroundColor: "#142238", color: "#00D9FF", border: "1px solid #00D9FF",
        borderRadius: "999px", padding: "10px 16px", fontSize: "13.5px", fontWeight: "700",
        cursor: "pointer", boxShadow: "0 4px 16px rgba(0, 217, 255, 0.25)", display: "none",
        alignItems: "center", gap: "8px"
    });
    document.body.appendChild(cmpBtn);

    const overlay = document.createElement("div");
    Object.assign(overlay.style, {
        position: "fixed", inset: "0", zIndex: "9998",
        backgroundColor: "rgba(8, 13, 24, 0.85)", backdropFilter: "blur(6px)",
        display: "none", alignItems: "center", justifyContent: "center", padding: "16px"
    });
    const box = document.createElement("div");
    box.className = "novatech-modal-pop";
    Object.assign(box.style, {
        backgroundColor: "#101827", border: "1px solid #00D9FF", borderRadius: "16px",
        width: "100%", maxWidth: "820px", maxHeight: "88vh", overflowY: "auto",
        padding: "22px", color: "#FFFFFF"
    });
    overlay.appendChild(box);
    document.body.appendChild(overlay);
    overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.style.display = "none"; });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && overlay.style.display === "flex") overlay.style.display = "none"; });

    const updateBtn = () => {
        const list = getCompareList();
        if (list.length > 0) {
            cmpBtn.textContent = `⇄ Compare (${list.length})`;
            cmpBtn.style.display = "inline-flex";
        } else {
            cmpBtn.style.display = "none";
        }
    };

    const renderCompare = () => {
        const list = getCompareList().map((c) => productLookup.get(c.name.toLowerCase()) || c);
        box.innerHTML = "";
        const head = document.createElement("div");
        Object.assign(head.style, { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" });
        head.innerHTML = `<h3 style="color:#00D9FF;">⇄ Compare Products</h3>`;
        const rightHead = document.createElement("div");
        Object.assign(rightHead.style, { display: "flex", gap: "10px", alignItems: "center" });

        const clearAll = document.createElement("button");
        clearAll.type = "button";
        clearAll.textContent = "Clear All";
        Object.assign(clearAll.style, { background: "#142238", color: "#FF6B6B", border: "1px solid #263B52", borderRadius: "6px", padding: "5px 10px", cursor: "pointer" });
        clearAll.addEventListener("click", () => {
            saveCompareList([]);
            updateBtn();
            overlay.style.display = "none";
        });

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.textContent = "✕";
        Object.assign(closeBtn.style, { background: "transparent", border: "none", color: "#fff", fontSize: "18px", cursor: "pointer" });
        closeBtn.addEventListener("click", () => { overlay.style.display = "none"; });
        rightHead.append(clearAll, closeBtn);
        head.appendChild(rightHead);
        box.appendChild(head);

        if (list.length === 0) {
            box.innerHTML += `<p style="color:#94A3B8;">Click any product and press "Compare" to compare up to 3 products side-by-side.</p>`;
            return;
        }

        const wrap = document.createElement("div");
        wrap.className = "compare-table-wrap";
        const table = document.createElement("table");
        table.className = "compare-table";

        const addRow = (label, fn) => {
            const tr = document.createElement("tr");
            const th = document.createElement("th");
            th.textContent = label;
            tr.appendChild(th);
            list.forEach((p) => {
                const td = document.createElement("td");
                fn(td, p);
                tr.appendChild(td);
            });
            table.appendChild(tr);
        };

        addRow("Product", (td, p) => {
            td.innerHTML = `<img src="${p.image}" alt="${p.name}" style="width:100%;max-width:160px;aspect-ratio:4/3;object-fit:cover;border-radius:8px;margin-bottom:8px;"><div style="font-weight:700;color:#fff;">${p.name}</div>`;
        });
        addRow("Price", (td, p) => { td.innerHTML = `<strong style="color:#00D9FF;">Rs. ${Number(p.price).toLocaleString()}</strong>`; });
        addRow("Brand", (td, p) => { td.textContent = String(p.brand || "").toUpperCase(); });
        addRow("Category", (td, p) => { td.textContent = String(p.category || "").toUpperCase(); });
        addRow("Availability", (td, p) => { td.textContent = p.inStock !== false ? "In Stock" : "Out of Stock"; });
        addRow("Key Specs", (td, p) => { td.textContent = (p.specs || []).join(" · ") || "-"; });
        addRow("Ideal Uses", (td, p) => { td.textContent = (p.uses || []).join(", ") || "-"; });
        addRow("Action", (td, p) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.textContent = p.inStock !== false ? "Add to Cart" : "Out of Stock";
            btn.disabled = p.inStock === false;
            Object.assign(btn.style, {
                backgroundColor: p.inStock !== false ? "#00D9FF" : "#263B52",
                color: p.inStock !== false ? "#080D18" : "#94A3B8",
                border: "none", borderRadius: "6px", padding: "7px 12px", fontWeight: "700",
                cursor: p.inStock !== false ? "pointer" : "not-allowed"
            });
            if (p.inStock !== false) {
                btn.addEventListener("click", () => addToCartItem({ name: p.name, price: p.price, image: p.image }, 1));
            }
            td.appendChild(btn);
        });

        wrap.appendChild(table);
        box.appendChild(wrap);
    };

    cmpBtn.addEventListener("click", () => {
        renderCompare();
        overlay.style.display = "flex";
    });
    window.addEventListener("novatech:compare-updated", updateBtn);
    updateBtn();
}
