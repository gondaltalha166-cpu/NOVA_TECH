// ==========================================
// NOVATECH - Main Interactive Script
// ==========================================

const FALLBACK_PRODUCTS = [
    {
        id: "nt-101", sku: "NV-LPT-101", name: "RTX Gaming Laptop", price: 185000, originalPrice: 205000, category: "laptop", brand: "asus", inStock: true, featured: true, badge: "Best Seller", rating: 4.9, reviewsCount: 64, warranty: "2 Years Official ASUS Warranty", image: "/images/rtx-gaming-laptop.jpg",
        description: "High-performance gaming and creator laptop engineered with dedicated RTX graphics, ultra-fast NVMe storage, and dual-fan thermal cooling.",
        uses: ["AAA Gaming & High-FPS Esports", "4K Video Editing & Motion Graphics", "3D Modeling, Blender & CAD Work", "Heavy Multitasking & Programming"],
        specs: ["16GB DDR5 RAM", "1TB NVMe SSD", "144Hz FHD Display", "RTX Graphics GPU"],
        tags: ["gaming", "rtx", "esports", "editing", "3d", "coding", "asus"]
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
        id: "nt-104", name: "Pro Gaming Desktop PC", price: 215000, category: "computers", brand: "asus", inStock: true, featured: true, image: "/images/gaming-desktop-pc.jpg",
        description: "Custom-tuned desktop computer built for maximum cooling airflow, easy future upgrades, and lag-free gaming performance.",
        uses: ["Competitive Gaming & Live Streaming", "Game Development (Unity / Unreal)", "Video Rendering & Color Grading", "Multi-Monitor Productivity Setup"],
        specs: ["32GB RAM", "1TB NVMe + 1TB HDD", "650W 80+ Bronze"]
    },
    {
        id: "nt-105", name: "Creator Workstation PC", price: 195000, category: "computers", brand: "lenovo", inStock: true, featured: false, image: "/images/about img.jpg",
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
    },
    {
        id: "nt-118", name: "Aero Esports 240Hz Laptop", price: 210000, category: "laptop", brand: "asus", inStock: true, featured: false, image: "/images/esports-laptop.jpg",
        description: "Tournament-grade dark matte gaming laptop equipped with a blazing 240Hz display, vapor chamber cooling, and cyan front lightbar.",
        uses: ["Competitive FPS & Valorant Esports", "High-Framerate Streaming", "Unreal Engine & 3D Rendering", "Pro Coding & Heavy Workloads"],
        specs: ["240Hz QHD Display", "RTX 4070 GPU", "32GB DDR5 RAM"]
    },
    {
        id: "nt-119", name: "Studio OLED Ultrabook 14\"", price: 172000, category: "laptop", brand: "dell", inStock: true, featured: false, image: "/images/oled-ultrabook-laptop.jpg",
        description: "Featherlight CNC-aluminum ultrabook featuring an edge-to-edge 2.8K OLED panel, Thunderbolt 4 ports, and whisper-quiet cooling.",
        uses: ["UI/UX & Brand Design", "Video Grading & Photo Editing", "Executive Business Travel", "Full-Stack Software Engineering"],
        specs: ["2.8K OLED Display", "16GB LPDDR5", "1TB NVMe Gen4"]
    },
    {
        id: "nt-120", name: "Shadow Red Gaming Laptop", price: 158000, category: "laptop", brand: "hp", inStock: true, featured: false, image: "/images/f-img 1.jpg",
        description: "Value-packed performance laptop with crimson backlit keyboard, dual-fan thermal exhaust, and fast SSD storage for gaming and university projects.",
        uses: ["1080p High-Settings Gaming", "Engineering & CAD Assignments", "Coding & Multitasking", "Movies & Entertainment"],
        specs: ["16GB RAM", "512GB NVMe SSD", "144Hz Anti-Glare"]
    },
    {
        id: "nt-121", sku: "NV-ACC-121", name: "Pro Wireless Gaming Controller", price: 9800, originalPrice: 11500, category: "accessories", brand: "lenovo", inStock: true, featured: false, badge: "Hall-Effect", rating: 4.8, reviewsCount: 63, warranty: "1 Year Replacement Warranty", image: "/images/wireless-controller.jpg",
        description: "Precision multi-platform wireless controller with Hall-effect thumbsticks, textured non-slip grips, and low-latency 2.4GHz + Bluetooth connectivity.",
        uses: ["PC & Laptop Console-Style Gaming", "FIFA, Racing & Story Titles", "Android & Tablet Gaming", "Couch Big-Screen Setups"],
        specs: ["Hall-Effect Sticks", "2.4GHz + Bluetooth", "40h Battery", "Dual Vibration"],
        tags: ["controller", "gamepad", "fifa", "wireless", "gaming", "lenovo"]
    },
    {
        id: "nt-122", sku: "NV-LPT-122", name: "ThinkPro Carbon Work Laptop", price: 154000, originalPrice: 169000, category: "laptop", brand: "lenovo", inStock: true, featured: false, badge: "Carbon Light", rating: 4.8, reviewsCount: 34, warranty: "2 Years Lenovo Warranty", image: "/images/laptop.jpg",
        description: "Carbon-fiber enterprise laptop engineered for software developers, founders, and university researchers with spill-resistant backlit keys.",
        uses: ["Full-Stack Coding & Docker", "Remote Engineering Teams", "Research & Data Analytics", "Business Presentations"],
        specs: ["16GB LPDDR5", "512GB Gen4 NVMe", "12h Battery Life", "Fingerprint Unlock"],
        tags: ["lenovo", "thinkpad", "coding", "business", "laptop", "ultralight"]
    },
    {
        id: "nt-123", sku: "NV-PC-123", name: "Streaming Arena RGB PC", price: 178000, originalPrice: 198000, category: "computers", brand: "hp", inStock: true, featured: false, badge: "Stream Ready", rating: 4.8, reviewsCount: 22, warranty: "2 Years Parts Warranty", image: "/images/gaming-desktop-pc.jpg",
        description: "Balanced mid-to-high tier RGB gaming PC tuned for OBS streaming, 144Hz esports titles, and smooth Adobe Premiere timelines.",
        uses: ["YouTube & Twitch Streaming", "Valorant, GTA V & Warzone", "1080p/4K Video Editing", "Dual-Screen Coding Setup"],
        specs: ["16GB DDR5 RAM", "1TB NVMe SSD", "AIO Liquid Cooler", "Wi-Fi 6 + Bluetooth"],
        tags: ["pc", "desktop", "streaming", "gaming", "hp", "liquid cooling"]
    },
    {
        id: "nt-124", sku: "NV-ACC-124", name: "NVMe Pro 2TB Creator SSD", price: 25500, originalPrice: 29000, category: "accessories", brand: "dell", inStock: true, featured: false, badge: "Gen4 Speed", rating: 4.9, reviewsCount: 41, warranty: "3 Years Storage Warranty", image: "/images/ssd.jpg",
        description: "Massive 2TB PCIe Gen4 NVMe SSD built for 4K/8K raw footage, huge Steam libraries, and zero-bottleneck workstation storage.",
        uses: ["4K Premiere & DaVinci Scratch Disk", "Large AAA Game Libraries", "Virtual Machines & Databases", "Laptop & Desktop Storage Boost"],
        specs: ["2TB Capacity", "7000 MB/s Read", "Heatsink Included", "M.2 2280 Gen4"],
        tags: ["ssd", "2tb", "gen4", "nvme", "creator", "dell"]
    },
    {
        id: "nt-125", sku: "NV-KBD-125", name: "Cyber TKL Esports Keyboard", price: 9900, originalPrice: 11800, category: "keyboards", brand: "asus", inStock: true, featured: false, badge: "16% OFF", rating: 4.8, reviewsCount: 52, warranty: "1 Year ASUS Warranty", image: "/images/f-keyboard.jpg",
        description: "Tenkeyless (87-key) compact esports mechanical keyboard leaving extra mouse flick space with per-key RGB and linear red switches.",
        uses: ["Competitive FPS Tournaments", "Clean Compact Desk Setups", "Fast Programming Shortcuts", "Custom Keycap Builds"],
        specs: ["TKL 87-Key Layout", "Linear Red Switches", "Per-Key RGB Sync", "USB-C Braided"],
        tags: ["keyboard", "tkl", "esports", "asus", "mechanical", "rgb"]
    }
];

const IS_LOCAL_HOST = ["localhost", "127.0.0.1"].includes(window.location.hostname) || window.location.protocol === "file:";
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
    window.__NOVATECH_PRODUCTS__ = products;
    window.dispatchEvent(new CustomEvent("novatech:products-ready", { detail: { products } }));
    initGlobalSearch(products);
    initOrdersModal();
    initHomeInteractions(products);
    initShopInteractions(products);

    initCartSystem(products);
    initWishlistSystem(products);
    initCompareSystem(products);
    initQuickView(products);
    initChatbot(products);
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

        // Smooth gliding desktop pill indicator
        const indicator = document.createElement("span");
        indicator.className = "nav-pill-indicator";
        navLinks.prepend(indicator);

        const positionPill = (el) => {
            if (!el || window.innerWidth <= 768) {
                indicator.style.opacity = "0";
                return;
            }
            indicator.style.width = `${el.offsetWidth}px`;
            indicator.style.transform = `translateX(${el.offsetLeft}px)`;
            indicator.style.opacity = "1";
        };

        const activeLink = navLinks.querySelector("a.active");
        requestAnimationFrame(() => positionPill(activeLink));
        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("mouseenter", () => positionPill(link));
        });
        navLinks.addEventListener("mouseleave", () => positionPill(activeLink));
        window.addEventListener("resize", () => positionPill(activeLink), { passive: true });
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

function attachCardSpotlight(card) {
    if (!card || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
    }, { passive: true });
}

function createPriceRow(product, outLabel = false) {
    const wrap = document.createElement("div");
    wrap.className = "pcard-price-row";

    const priceEl = document.createElement("p");
    priceEl.className = "pcard-price-main";
    priceEl.textContent = outLabel && product.inStock === false
        ? `Rs. ${Number(product.price).toLocaleString()} (Out of Stock)`
        : `Rs. ${Number(product.price).toLocaleString()}`;
    wrap.appendChild(priceEl);

    if (product.originalPrice && Number(product.originalPrice) > Number(product.price)) {
        const mrp = document.createElement("span");
        mrp.className = "pcard-mrp";
        mrp.textContent = `Rs. ${Number(product.originalPrice).toLocaleString()}`;
        wrap.appendChild(mrp);

        const pct = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        if (pct > 0) {
            const save = document.createElement("span");
            save.className = "pcard-save-tag";
            save.textContent = `-${pct}%`;
            wrap.appendChild(save);
        }
    }
    return wrap;
}

function createProductRichExtras(product) {
    const badges = document.createElement("div");
    badges.className = "pcard-top-badges";

    const stockBadge = document.createElement("span");
    const inStock = product.inStock !== false;
    stockBadge.className = `pcard-badge ${inStock ? "stock-in" : "stock-out"}`;
    stockBadge.textContent = inStock ? "● In Stock" : "Out of Stock";
    badges.appendChild(stockBadge);

    if (product.badge) {
        const customBadge = document.createElement("span");
        customBadge.className = "pcard-badge hot";
        customBadge.textContent = `✦ ${product.badge}`;
        badges.appendChild(customBadge);
    } else if (product.featured) {
        const hotBadge = document.createElement("span");
        hotBadge.className = "pcard-badge hot";
        hotBadge.textContent = "⚡ Featured";
        badges.appendChild(hotBadge);
    } else if (Number(product.price) <= 10000) {
        const valBadge = document.createElement("span");
        valBadge.className = "pcard-badge hot";
        valBadge.textContent = "★ Best Value";
        badges.appendChild(valBadge);
    }

    const seed = String(product.id || product.name).split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const starsVal = product.rating ? Number(product.rating).toFixed(1) : (4.6 + (seed % 4) * 0.1).toFixed(1);
    const reviewsCount = product.reviewsCount || (14 + (seed % 31));
    const ratingRow = document.createElement("div");
    ratingRow.className = "pcard-rating";
    ratingRow.innerHTML = `★★★★★ <span>${starsVal} (${reviewsCount} reviews)</span>`;

    const specsRow = document.createElement("div");
    specsRow.className = "pcard-specs-row";
    (product.specs || []).slice(0, 3).forEach((spec) => {
        const chip = document.createElement("span");
        chip.className = "pcard-spec-chip";
        chip.textContent = spec;
        specsRow.appendChild(chip);
    });

    return { badges, ratingRow, specsRow };
}

function initHomeInteractions(products) {
    const heroArea = document.querySelector(".hero-area");
    if (heroArea && !heroArea.querySelector(".hero-grid-bg")) {
        const gridBg = document.createElement("div");
        gridBg.className = "hero-grid-bg";
        heroArea.prepend(gridBg);
    }

    // Animated Tech Marquee Strip right under Hero
    if (heroArea && !document.querySelector(".nova-marquee-wrap")) {
        const marquee = document.createElement("div");
        marquee.className = "nova-marquee-wrap";
        const itemsHtml = [
            `<span><i class="fa-solid fa-bolt"></i> RTX Gaming Laptops & 240Hz Esports Gear</span>`,
            `<span><i class="fa-solid fa-microchip"></i> Custom Liquid-Cooled RGB Desktop Builds</span>`,
            `<span><i class="fa-solid fa-tag"></i> Flat 10% OFF Promo Code: NOVA10</span>`,
            `<span><i class="fa-solid fa-truck-fast"></i> Free Express Delivery Over Rs. 20,000</span>`,
            `<span><i class="fa-solid fa-shield-halved"></i> Official Brand Warranty Across Pakistan</span>`,
            `<span><i class="fa-solid fa-robot"></i> 24/7 NOVA AI Tech Assistant Ready</span>`
        ].map((html) => `<div class="nova-marquee-item">${html}</div>`).join("");
        marquee.innerHTML = `<div class="nova-marquee-track">${itemsHtml}${itemsHtml}</div>`;
        heroArea.after(marquee);
    }

    const heroText = document.querySelector(".hero-text");
    const heroBtn = document.querySelector(".hero-text .btn1");
    if (heroBtn) {
        heroBtn.addEventListener("click", () => {
            window.location.href = "shop.html?category=laptop";
        });

        if (heroText && !heroText.querySelector(".hero-cta-row")) {
            const ctaRow = document.createElement("div");
            ctaRow.className = "hero-cta-row";
            heroBtn.parentNode.insertBefore(ctaRow, heroBtn);
            ctaRow.appendChild(heroBtn);

            const secBtn = document.createElement("button");
            secBtn.type = "button";
            secBtn.className = "hero-btn-secondary";
            secBtn.textContent = "Browse Gaming PCs";
            secBtn.addEventListener("click", () => {
                window.location.href = "shop.html?category=computers";
            });
            ctaRow.appendChild(secBtn);

            const trustStrip = document.createElement("div");
            trustStrip.className = "hero-trust-strip";
            trustStrip.innerHTML = `
                <span><i class="fa-solid fa-shield-halved"></i> Official Warranty</span>
                <span><i class="fa-solid fa-tag"></i> Code NOVA10 (10% OFF)</span>
                <span><i class="fa-solid fa-truck-fast"></i> Free Delivery 20K+</span>
            `;
            ctaRow.after(trustStrip);
        }
    }

    const heroImageWrap = document.querySelector(".hero-image");
    const heroImg = heroImageWrap?.querySelector("img");
    if (heroImageWrap && !heroImageWrap.querySelector(".hero-float-badge")) {
        const topBadge = document.createElement("div");
        topBadge.className = "hero-float-badge badge-top";
        topBadge.innerHTML = `<i class="fa-solid fa-bolt"></i><span>RTX & DDR5 Ready</span>`;

        const bottomBadge = document.createElement("div");
        bottomBadge.className = "hero-float-badge badge-bottom";
        bottomBadge.innerHTML = `<i class="fa-solid fa-award"></i><span>${(products || []).length}+ Genuine Gear</span>`;

        heroImageWrap.append(topBadge, bottomBadge);

        if (heroImg && window.matchMedia && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            heroArea?.addEventListener("mousemove", (e) => {
                if (window.innerWidth <= 768) return;
                const rect = heroArea.getBoundingClientRect();
                const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
                const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
                heroImg.style.transform = `perspective(900px) rotateY(${(nx * 5).toFixed(2)}deg) rotateX(${(-ny * 4).toFixed(2)}deg)`;
            });
            heroArea?.addEventListener("mouseleave", () => {
                heroImg.style.transform = "";
            });
        }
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
        // Curate up to 8 showcase items so every interactive tab shows rich gear
        const featuredIds = new Set();
        const showcaseItems = [];
        products.filter((p) => p.featured).forEach((p) => {
            if (!featuredIds.has(p.id)) { featuredIds.add(p.id); showcaseItems.push(p); }
        });
        products.forEach((p) => {
            if (showcaseItems.length < 14 && !featuredIds.has(p.id)) {
                featuredIds.add(p.id);
                showcaseItems.push(p);
            }
        });

        const tabsBar = document.createElement("div");
        tabsBar.className = "home-showcase-tabs";
        const tabs = [
            { label: "🔥 Featured Picks", filter: (p) => Boolean(p.featured) },
            { label: "💻 Laptops & PCs", filter: (p) => ["laptop", "computers"].includes(p.category.toLowerCase()) },
            { label: "🎧 Audio & Gear", filter: (p) => ["headphones", "accessories"].includes(p.category.toLowerCase()) },
            { label: "⌨️ Keyboards & Mouse", filter: (p) => ["keyboards", "mouse"].includes(p.category.toLowerCase()) }
        ];

        const grid = document.createElement("div");
        grid.className = "featured-grid-js";
        Object.assign(grid.style, {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(245px, 1fr))",
            gap: "24px",
            maxWidth: "1320px",
            margin: "28px auto 0"
        });

        const cards = showcaseItems.map((item) => {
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
                borderRadius: "12px",
                marginBottom: "10px"
            });

            const { badges, ratingRow, specsRow } = createProductRichExtras(item);

            const tag = document.createElement("span");
            tag.textContent = `${item.category.toUpperCase()} · ${item.brand.toUpperCase()}`;
            Object.assign(tag.style, {
                color: "#94A3B8",
                fontSize: "11px",
                letterSpacing: "0.8px",
                marginTop: "2px"
            });

            const title = document.createElement("h3");
            title.textContent = item.name;
            Object.assign(title.style, {
                color: "#FFFFFF",
                fontSize: "19px",
                marginTop: "6px"
            });

            const priceRow = createPriceRow(item, false);
            attachCardSpotlight(card);

            const actionsBar = document.createElement("div");
            actionsBar.className = "pcard-actions-bar";
            actionsBar.style.marginTop = "auto";
            actionsBar.style.paddingTop = "14px";

            const addBtn = document.createElement("button");
            addBtn.type = "button";
            addBtn.className = "pcard-main-btn";
            addBtn.textContent = item.inStock !== false ? "Add to Cart" : "Out of Stock";
            addBtn.disabled = item.inStock === false;
            Object.assign(addBtn.style, {
                backgroundColor: item.inStock !== false ? "#00B1D0" : "#263B52",
                color: item.inStock !== false ? "#EDEDED" : "#8C98A8",
                cursor: item.inStock !== false ? "pointer" : "not-allowed"
            });

            if (item.inStock !== false) {
                addBtn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    addToCartItem({ name: item.name, price: item.price, image: item.image }, 1);
                    addBtn.textContent = "Added ✓";
                    setTimeout(() => { addBtn.textContent = "Add to Cart"; }, 1000);
                });
            }

            const cmpMini = document.createElement("button");
            cmpMini.type = "button";
            cmpMini.className = "pcard-mini-btn";
            cmpMini.title = "Compare Specs";
            cmpMini.innerHTML = `<i class="fa-solid fa-code-compare"></i>`;
            cmpMini.addEventListener("click", (e) => {
                e.stopPropagation();
                toggleCompareItem(item);
            });

            actionsBar.append(addBtn, cmpMini);
            card.append(img, badges, tag, title, ratingRow, specsRow, priceRow, actionsBar);
            grid.appendChild(card);
            return { card, item };
        });

        const applyShowcaseTab = (tabObj, activeBtn) => {
            tabsBar.querySelectorAll(".nova-filter-pill").forEach((b) => b.classList.remove("active"));
            activeBtn.classList.add("active");
            let shown = 0;
            cards.forEach(({ card, item }) => {
                const match = tabObj.filter(item) && shown < 4;
                card.style.display = match ? "flex" : "none";
                if (match) shown++;
            });
        };

        tabs.forEach((tabObj, idx) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `nova-filter-pill${idx === 0 ? " active" : ""}`;
            btn.textContent = tabObj.label;
            btn.addEventListener("click", () => applyShowcaseTab(tabObj, btn));
            tabsBar.appendChild(btn);
            if (idx === 0) applyShowcaseTab(tabObj, btn);
        });

        featuredSection.append(tabsBar, grid);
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

            const { badges, ratingRow, specsRow } = createProductRichExtras(product);
            badges.style.marginTop = "10px";

            const metaLine = document.createElement("div");
            metaLine.textContent = `${product.category.toUpperCase()} · ${product.brand.toUpperCase()} · Click for specs & uses`;
            Object.assign(metaLine.style, {
                color: "#94A3B8",
                fontSize: "11.5px",
                margin: "2px 20px 0"
            });

            const title = document.createElement("h5");
            title.textContent = product.name;
            title.style.marginTop = "6px";

            ratingRow.style.marginLeft = "20px";

            const priceRow = createPriceRow(product, true);
            attachCardSpotlight(card);

            const actionsBar = document.createElement("div");
            actionsBar.className = "pcard-actions-bar";

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "pcard-main-btn";
            btn.textContent = product.inStock ? "Add to Cart" : "Out of Stock";
            btn.disabled = !product.inStock;
            if (!product.inStock) {
                btn.style.backgroundColor = "#263B52";
                btn.style.color = "#8C98A8";
                btn.style.cursor = "not-allowed";
            }

            const cmpMini = document.createElement("button");
            cmpMini.type = "button";
            cmpMini.className = "pcard-mini-btn";
            cmpMini.title = "Compare Product";
            cmpMini.innerHTML = `<i class="fa-solid fa-code-compare"></i>`;
            cmpMini.addEventListener("click", (e) => {
                e.stopPropagation();
                toggleCompareItem(product);
            });

            actionsBar.append(btn, cmpMini);
            card.append(img, badges, metaLine, title, ratingRow, specsRow, priceRow, actionsBar);
            shopGrid.appendChild(card);
        });
    }

    const cards = Array.from(shopGrid.children).filter((el) => el.querySelector("h5"));

    // Quick Category & Budget Pills Bar inside Shop
    const quickBar = document.createElement("section");
    quickBar.className = "shop-quick-bar";
    shopGrid.prepend(quickBar);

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

    // Wire Quick Category & Budget Pills Bar
    let activeQuickCat = "";
    let activeQuickBudget = "";
    const renderQuickBar = () => {
        quickBar.innerHTML = "";
        const catOptions = [
            { label: "All", val: "" },
            { label: "💻 Laptop", val: "laptop" },
            { label: "🖥️ PCs", val: "computers" },
            { label: "🎧 Headphones", val: "headphones" },
            { label: "⌨️ Keyboards", val: "keyboards" },
            { label: "🖱️ Mouse", val: "mouse" },
            { label: "⚡ Accessories", val: "accessories" }
        ];
        catOptions.forEach((opt) => {
            const pill = document.createElement("button");
            pill.type = "button";
            pill.className = `nova-filter-pill${activeQuickCat === opt.val ? " active" : ""}`;
            pill.textContent = opt.label;
            pill.addEventListener("click", () => {
                activeQuickCat = opt.val;
                checkboxes.forEach((cb) => {
                    const lbl = (cb.parentElement?.textContent || "").trim().toLowerCase();
                    if (["laptop", "headphones", "keyboards", "mouse", "computers", "accessories"].includes(lbl)) {
                        cb.checked = Boolean(opt.val) && lbl === opt.val;
                    }
                });
                activeUrlCategory = "";
                applyFilters();
                renderQuickBar();
            });
            quickBar.appendChild(pill);
        });

        const budgetOptions = [
            { label: "Under Rs. 15K", max: 15000, min: "" },
            { label: "Rs. 50K–170K", min: 50000, max: 170000 }
        ];
        budgetOptions.forEach((b) => {
            const key = `${b.min}-${b.max}`;
            const pill = document.createElement("button");
            pill.type = "button";
            pill.className = `nova-filter-pill${activeQuickBudget === key ? " active" : ""}`;
            pill.textContent = b.label;
            pill.addEventListener("click", () => {
                const isSame = activeQuickBudget === key;
                activeQuickBudget = isSame ? "" : key;
                if (minInput) minInput.value = isSame ? "" : String(b.min);
                if (maxInput) maxInput.value = isSame ? "" : String(b.max);
                applyFilters();
                renderQuickBar();
            });
            quickBar.appendChild(pill);
        });
    };
    renderQuickBar();

    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            activeQuickCat = "";
            activeQuickBudget = "";
            renderQuickBar();
        });
    }

    // Recently Viewed Products Strip
    const recentWrap = document.createElement("section");
    recentWrap.className = "recent-viewed-wrap";
    shopGrid.appendChild(recentWrap);

    const renderRecentViewed = () => {
        let recent = [];
        try { recent = JSON.parse(localStorage.getItem("novatech_recent")) || []; }
        catch { recent = []; }
        if (recent.length === 0) {
            recentWrap.style.display = "none";
            return;
        }
        recentWrap.style.display = "block";
        recentWrap.innerHTML = `<h4 style="color:#00D9FF;font-size:15px;margin-bottom:12px;"><i class="fa-solid fa-clock-rotate-left"></i> Recently Viewed</h4>`;
        const list = document.createElement("div");
        list.className = "recent-viewed-list";
        recent.forEach((rp) => {
            const mini = document.createElement("div");
            mini.className = "recent-mini-card";
            const rImg = document.createElement("img");
            rImg.src = resolveAsset(rp.image);
            rImg.alt = rp.name;
            const rInfo = document.createElement("div");
            rInfo.style.minWidth = "0";
            rInfo.innerHTML = `<div style="color:#fff;font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${rp.name}</div><div style="color:#00D9FF;font-size:12px;font-weight:700;">Rs. ${Number(rp.price).toLocaleString()}</div>`;
            mini.append(rImg, rInfo);
            mini.addEventListener("click", () => {
                window.dispatchEvent(new CustomEvent("novatech:quick-view", { detail: { ...rp, fromHome: false } }));
            });
            list.appendChild(mini);
        });
        recentWrap.appendChild(list);
    };
    window.addEventListener("novatech:recent-updated", renderRecentViewed);
    renderRecentViewed();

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
    btn.className = "nova-back-top-btn";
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
        // Save to Recently Viewed
        try {
            const recent = JSON.parse(localStorage.getItem("novatech_recent")) || [];
            const next = [
                { id: item.id, name: item.name, price: item.price, image: item.image, category: item.category, brand: item.brand, inStock: item.inStock, description: item.description, uses: item.uses, specs: item.specs },
                ...recent.filter((r) => r.name.toLowerCase() !== item.name.toLowerCase())
            ].slice(0, 4);
            localStorage.setItem("novatech_recent", JSON.stringify(next));
            window.dispatchEvent(new Event("novatech:recent-updated"));
        } catch { /* ignore */ }

        const meta = productLookup.get(item.name.toLowerCase()) || {};
        const category = (item.category || meta.category || "Tech").toUpperCase();
        const brand = (item.brand || meta.brand || "NOVATECH").toUpperCase();
        const inStock = item.inStock !== undefined ? item.inStock : (meta.inStock !== false);
        const warranty = item.warranty || meta.warranty || "1 Year Official Brand Warranty";
        const origPrice = item.originalPrice || meta.originalPrice;
        const ratingVal = item.rating || meta.rating;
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
        priceEl.innerHTML = origPrice && origPrice > item.price
            ? `Rs. ${item.price.toLocaleString()} <span style="font-size:14px;color:#94A3B8;text-decoration:line-through;font-weight:500;margin-left:6px;">Rs. ${Number(origPrice).toLocaleString()}</span>`
            : `Rs. ${item.price.toLocaleString()}`;
        Object.assign(priceEl.style, { fontSize: "22px", fontWeight: "800", color: "#00D9FF", marginTop: "8px" });

        const dealEl = document.createElement("p");
        const nova10Price = Math.round(Number(item.price) * 0.9);
        const freeShip = Number(item.price) >= 20000;
        const ratingNote = ratingVal ? ` · ★ ${ratingVal}` : "";
        dealEl.textContent = `Code NOVA10 (10% OFF): Rs. ${nova10Price.toLocaleString()} · ${freeShip ? "FREE Delivery" : "Delivery Rs. 250"} · ${warranty}${ratingNote}`;
        Object.assign(dealEl.style, { fontSize: "12.5px", color: "#34D399", marginTop: "4px", fontWeight: "600", lineHeight: "1.45" });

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
            rightCol.append(titleEl, priceEl, dealEl, descHeading, descEl, usesHeading, usesList, actionRow, shopLink);
        } else {
            rightCol.append(titleEl, priceEl, dealEl, descHeading, descEl, usesHeading, usesList, actionRow);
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
    cmpBtn.className = "nova-compare-fab";
    Object.assign(cmpBtn.style, {
        position: "fixed", bottom: "88px", right: "20px", zIndex: "9990",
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

// ------------------------------------------
// 16. NOVATECH AI Assistant Chatbot
// ------------------------------------------
function initChatbot(products) {
    if (document.querySelector(".nova-chat-fab")) return;

    const CHAT_HISTORY_KEY = "novatech_chat_history";
    const catalog = products || FALLBACK_PRODUCTS;

    const fab = document.createElement("button");
    fab.type = "button";
    fab.className = "nova-chat-fab";
    fab.title = "Chat with NOVA Assistant";
    fab.setAttribute("aria-label", "Open NOVATECH Chatbot");
    fab.innerHTML = `<i class="fa-solid fa-robot"></i>`;

    const win = document.createElement("section");
    win.className = "nova-chat-window";
    win.setAttribute("aria-label", "NOVATECH Assistant Chat");

    const head = document.createElement("div");
    head.className = "nova-chat-head";
    head.innerHTML = `
        <div class="nova-chat-title">
            <div class="nova-chat-avatar"><i class="fa-solid fa-microchip"></i></div>
            <div>
                <h4>NOVA Assistant</h4>
                <div class="nova-chat-status">Online · Ask Anything</div>
            </div>
        </div>
        <div class="nova-chat-head-btns">
            <button type="button" id="nova-chat-clear" title="Clear Chat"><i class="fa-solid fa-trash-can"></i></button>
            <button type="button" id="nova-chat-close" title="Close">✕</button>
        </div>
    `;

    const msgList = document.createElement("div");
    msgList.className = "nova-chat-messages";

    const chipsBar = document.createElement("div");
    chipsBar.className = "nova-chat-chips";
    const DEFAULT_CHIPS = [
        { label: "💻 Best Laptops", query: "best laptops" },
        { label: "🖥️ Gaming Setup", query: "build gaming pc setup" },
        { label: "🎁 Promo NOVA10", query: "promo discount" },
        { label: "💡 SSD vs HDD", query: "SSD vs HDD" },
        { label: "🧮 10% of 185000", query: "10% of 185000" },
        { label: "📦 Track Order", query: "track my order" }
    ];
    function setChips(items) {
        chipsBar.innerHTML = "";
        items.forEach((chip) => {
            const c = typeof chip === "string" ? { label: chip, query: chip } : chip;
            const b = document.createElement("button");
            b.type = "button";
            b.textContent = c.label;
            b.addEventListener("click", () => handleUserQuery(c.query));
            chipsBar.appendChild(b);
        });
    }
    setChips(DEFAULT_CHIPS);

    const form = document.createElement("form");
    form.className = "nova-chat-form";
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Ask anything — laptops, setup, math, GK...";
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    let micBtn = null;
    if (SpeechRec) {
        micBtn = document.createElement("button");
        micBtn.type = "button";
        micBtn.className = "nova-chat-mic";
        micBtn.title = "Voice Search";
        micBtn.setAttribute("aria-label", "Speak question");
        micBtn.innerHTML = `<i class="fa-solid fa-microphone"></i>`;
        micBtn.addEventListener("click", () => {
            if (micBtn.classList.contains("listening")) return;
            const rec = new SpeechRec();
            rec.lang = "en-US";
            rec.interimResults = false;
            micBtn.classList.add("listening");
            rec.onresult = (ev) => {
                const spoken = ev.results?.[0]?.[0]?.transcript || "";
                if (spoken) handleUserQuery(spoken);
            };
            rec.onerror = () => { micBtn.classList.remove("listening"); };
            rec.onend = () => { micBtn.classList.remove("listening"); };
            rec.start();
        });
    }
    const sendBtn = document.createElement("button");
    sendBtn.type = "submit";
    sendBtn.setAttribute("aria-label", "Send message");
    sendBtn.innerHTML = `<i class="fa-solid fa-paper-plane"></i>`;
    if (micBtn) form.append(input, micBtn, sendBtn);
    else form.append(input, sendBtn);

    win.append(head, msgList, chipsBar, form);
    document.body.append(fab, win);

    const getHistory = () => {
        try { return JSON.parse(sessionStorage.getItem(CHAT_HISTORY_KEY)) || []; }
        catch { return []; }
    };
    const saveHistory = (list) => {
        try { sessionStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(list.slice(-30))); }
        catch { /* ignore */ }
    };

    function renderBubble(entry, persist = true) {
        const div = document.createElement("div");
        div.className = `nova-msg ${entry.role} nova-msg-fade`;
        const textNode = document.createElement("div");
        textNode.textContent = entry.text;
        div.appendChild(textNode);

        if (Array.isArray(entry.products) && entry.products.length > 0) {
            const cardsWrap = document.createElement("div");
            cardsWrap.className = "nova-chat-cards";

            entry.products.forEach((p) => {
                const card = document.createElement("div");
                card.className = "nova-chat-pcard";

                const img = document.createElement("img");
                img.src = resolveAsset(p.image);
                img.alt = p.name;

                const info = document.createElement("div");
                info.className = "nova-chat-pinfo";
                info.innerHTML = `<strong>${p.name}</strong><span>Rs. ${Number(p.price).toLocaleString()}${p.inStock === false ? " (Out)" : ""}</span>`;

                const btns = document.createElement("div");
                btns.className = "nova-chat-pbtns";

                const viewBtn = document.createElement("button");
                viewBtn.type = "button";
                viewBtn.className = "nova-chat-view-btn";
                viewBtn.textContent = "Details";
                viewBtn.addEventListener("click", () => {
                    window.dispatchEvent(new CustomEvent("novatech:quick-view", { detail: { ...p, fromHome: true } }));
                });

                btns.appendChild(viewBtn);
                if (p.inStock !== false) {
                    const addBtn = document.createElement("button");
                    addBtn.type = "button";
                    addBtn.className = "nova-chat-add-btn";
                    addBtn.textContent = "+Cart";
                    addBtn.addEventListener("click", () => {
                        addToCartItem({ name: p.name, price: p.price, image: resolveAsset(p.image) }, 1);
                    });
                    btns.appendChild(addBtn);
                }

                card.append(img, info, btns);
                cardsWrap.appendChild(card);
            });
            div.appendChild(cardsWrap);
        }

        if (entry.role === "bot" && entry.text && entry.text.length > 25) {
            const copyBtn = document.createElement("button");
            copyBtn.type = "button";
            copyBtn.className = "nova-chat-copy";
            copyBtn.innerHTML = `<i class="fa-regular fa-copy"></i> Copy`;
            copyBtn.addEventListener("click", () => {
                navigator.clipboard?.writeText(entry.text).then(() => {
                    copyBtn.textContent = "Copied ✓";
                    setTimeout(() => { copyBtn.innerHTML = `<i class="fa-regular fa-copy"></i> Copy`; }, 1200);
                }).catch(() => {});
            });
            div.appendChild(copyBtn);
        }

        msgList.appendChild(div);
        msgList.scrollTop = msgList.scrollHeight;

        if (persist) {
            const hist = getHistory();
            hist.push({
                role: entry.role,
                text: entry.text,
                products: (entry.products || []).map((p) => ({
                    id: p.id, name: p.name, price: p.price, image: p.image,
                    category: p.category, brand: p.brand, inStock: p.inStock,
                    description: p.description, uses: p.uses, specs: p.specs
                }))
            });
            saveHistory(hist);
        }
    }

    // Safe arithmetic evaluator (no eval / Function)
    function evaluateExpression(expr) {
        const tokens = [];
        let i = 0;
        const clean = expr.replace(/\s+/g, "");
        while (i < clean.length) {
            const ch = clean[i];
            if (/\d|\./.test(ch)) {
                let num = "";
                while (i < clean.length && /[\d.]/.test(clean[i])) num += clean[i++];
                const val = Number(num);
                if (!Number.isFinite(val)) return null;
                tokens.push({ type: "num", val });
            } else if ("+-*/%^()".includes(ch)) {
                tokens.push({ type: "op", val: ch });
                i++;
            } else {
                return null;
            }
        }
        let pos = 0;
        const peek = () => tokens[pos];
        const consume = () => tokens[pos++];

        function parsePrimary() {
            const t = peek();
            if (!t) return null;
            if (t.type === "op" && (t.val === "+" || t.val === "-")) {
                consume();
                const inner = parsePrimary();
                return inner === null ? null : (t.val === "-" ? -inner : inner);
            }
            if (t.type === "op" && t.val === "(") {
                consume();
                const val = parseAddSub();
                if (!peek() || peek().val !== ")") return null;
                consume();
                return val;
            }
            if (t.type === "num") {
                consume();
                return t.val;
            }
            return null;
        }
        function parsePower() {
            let left = parsePrimary();
            if (left === null) return null;
            while (peek() && peek().type === "op" && peek().val === "^") {
                consume();
                const right = parsePower();
                if (right === null) return null;
                left = Math.pow(left, right);
            }
            return left;
        }
        function parseMulDiv() {
            let left = parsePower();
            if (left === null) return null;
            while (peek() && peek().type === "op" && "*/%".includes(peek().val)) {
                const op = consume().val;
                const right = parsePower();
                if (right === null) return null;
                if (op === "*") left *= right;
                else if (op === "/") {
                    if (right === 0) return null;
                    left /= right;
                } else left %= right;
            }
            return left;
        }
        function parseAddSub() {
            let left = parseMulDiv();
            if (left === null) return null;
            while (peek() && peek().type === "op" && "+-".includes(peek().val)) {
                const op = consume().val;
                const right = parseMulDiv();
                if (right === null) return null;
                left = op === "+" ? left + right : left - right;
            }
            return left;
        }

        const result = parseAddSub();
        if (result === null || pos !== tokens.length || !Number.isFinite(result)) return null;
        return result;
    }

    function tryMathReply(rawText) {
        const q = rawText.trim().toLowerCase().replace(/,/g, "");

        // Percentage patterns: "10% of 185000", "185000 ka 10%", "185000 - 10%", "185000 + 15%"
        const pctOf = q.match(/(\d+(?:\.\d+)?)\s*%\s*(?:of|on)\s*(\d+(?:\.\d+)?)/i);
        if (pctOf) {
            const pct = Number(pctOf[1]);
            const base = Number(pctOf[2]);
            const part = (base * pct) / 100;
            return {
                text: `${pct}% of ${base.toLocaleString()} = ${part.toLocaleString(undefined, { maximumFractionDigits: 2 })}\n(After ${pct}% discount: ${(base - part).toLocaleString(undefined, { maximumFractionDigits: 2 })})`
            };
        }
        const pctKa = q.match(/(\d+(?:\.\d+)?)\s*ka\s*(\d+(?:\.\d+)?)\s*%/i);
        if (pctKa) {
            const base = Number(pctKa[1]);
            const pct = Number(pctKa[2]);
            const part = (base * pct) / 100;
            return {
                text: `${base.toLocaleString()} ka ${pct}% = ${part.toLocaleString(undefined, { maximumFractionDigits: 2 })}\n(After ${pct}% off: ${(base - part).toLocaleString(undefined, { maximumFractionDigits: 2 })})`
            };
        }
        const plusMinusPct = q.match(/(\d+(?:\.\d+)?)\s*([+-])\s*(\d+(?:\.\d+)?)\s*%/);
        if (plusMinusPct) {
            const base = Number(plusMinusPct[1]);
            const op = plusMinusPct[2];
            const pct = Number(plusMinusPct[3]);
            const delta = (base * pct) / 100;
            const total = op === "+" ? base + delta : base - delta;
            return { text: `${base.toLocaleString()} ${op} ${pct}% = ${total.toLocaleString(undefined, { maximumFractionDigits: 2 })}` };
        }
        const sqrtMatch = q.match(/sqrt\s*\(?\s*(\d+(?:\.\d+)?)\s*\)?/);
        if (sqrtMatch) {
            const n = Number(sqrtMatch[1]);
            return { text: `√${n} = ${Math.sqrt(n).toLocaleString(undefined, { maximumFractionDigits: 4 })}` };
        }

        // General arithmetic expression (must contain an operator and digits)
        const stripped = q
            .replace(/^(what is|calculate|calc|solve|kitna hota hai|btao|batao)\s+/i, "")
            .replace(/\s*(kitna hota hai|hota hai|equals|=|\?)+$/gi, "")
            .replace(/[×x]/g, "*")
            .replace(/÷/g, "/")
            .trim();
        if (/^[\d.+\-*/%^()\s]+$/.test(stripped) && /[+\-*/%^]/.test(stripped) && /\d/.test(stripped)) {
            const res = evaluateExpression(stripped);
            if (res !== null) {
                return { text: `${stripped} = ${Number.isInteger(res) ? res.toLocaleString() : res.toLocaleString(undefined, { maximumFractionDigits: 6 })}` };
            }
        }
        return null;
    }

    function matchStoreProducts(q) {
        const synonyms = {
            pc: "computers",
            pcs: "computers",
            computer: "computers",
            desktop: "computers",
            workstation: "computers",
            laptops: "laptop",
            notebook: "laptop",
            mice: "mouse",
            headset: "headphones",
            headsets: "headphones",
            earphone: "headphones",
            earphones: "headphones",
            keyboards: "keyboards",
            keyboard: "keyboards",
            lcd: "monitor",
            screen: "monitor",
            display: "monitor",
            speakers: "speaker",
            storage: "ssd",
            drive: "ssd"
        };
        const stopWords = new Set([
            "ka", "ki", "ke", "ko", "hai", "hain", "ho", "chahiye", "dikhao", "btao", "batao",
            "best", "show", "me", "for", "price", "kitne", "kya", "wala", "aur", "in", "pakistan",
            "novatech", "buy", "want", "need", "suggest", "recommend", "good", "please", "yaar", "mujhe"
        ]);
        const words = q.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length >= 2);
        const expanded = words.flatMap((w) => (synonyms[w] ? [w, synonyms[w]] : [w]));
        const searchTerms = expanded.filter((w) => !stopWords.has(w));
        if (searchTerms.length === 0) return [];

        return catalog.map((p) => {
            const nameLow = p.name.toLowerCase();
            const catLow = p.category.toLowerCase();
            const brandLow = p.brand.toLowerCase();
            const hay = [nameLow, catLow, brandLow, p.sku || "", p.badge || "", p.warranty || "", p.description || "", ...(p.tags || []), ...(p.uses || []), ...(p.specs || [])].join(" ").toLowerCase();
            let score = 0;
            searchTerms.forEach((t) => {
                if (nameLow.includes(t)) score += 4;
                else if (catLow.includes(t) || brandLow.includes(t)) score += 3;
                else if (hay.includes(t)) score += 1;
            });
            return { p, score };
        }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score).map((x) => x.p);
    }

    function matchTechKnowledge(q) {
        const topics = [
            {
                keys: ["ssd vs hdd", "hdd vs ssd", "nvme", "what is ssd", "ssd kya"],
                text: "SSD (Solid State Drive) mein moving parts nahi hote, isliye yeh HDD se 5x–10x zyada fast hoti hai — Windows seconds mein boot hota hai aur apps/games turant load hote hain. NOVATECH par Fast NVMe SSD 1TB (3500 MB/s) bhi available hai!",
                search: "nvme ssd"
            },
            {
                keys: ["ram", "ddr4", "ddr5"],
                text: "RAM (Random Access Memory) aapke system ki short-term memory hoti hai jo active apps aur browser tabs chalati hai:\n• 8GB RAM: Normal browsing & office work\n• 16GB RAM: Coding, gaming & multitasking ke liye sweet spot\n• 32GB RAM: 4K editing, 3D rendering & VMs\nDDR5, DDR4 se naya aur fast standard hai.",
                search: "laptop"
            },
            {
                keys: ["gpu", "graphics card", "rtx", "what is gpu", "gpu kya"],
                text: "GPU (Graphics Processing Unit) gaming frames, 3D rendering, video editing aur AI tasks ko process karta hai. Dedicated NVIDIA RTX GPUs (jaise humare RTX Gaming Laptop mein) AAA gaming aur Premiere/Blender ke liye best hote hain.",
                search: "rtx gaming laptop"
            },
            {
                keys: ["cpu", "processor", "what is cpu", "processor kya"],
                text: "CPU (Processor) computer ka brain hai jo har instruction execute karta hai. Zyada cores/threads (e.g., Intel Core i5/i7 ya AMD Ryzen 5/7) multitasking, compiling aur streaming ko smooth banate hain.",
                search: "computers"
            },
            {
                keys: ["refresh rate", "144hz", "75hz", "ips", "srgb", "oled"],
                text: "Monitor Guide:\n• Refresh Rate (Hz): 60–75Hz office/study ke liye kaafi hai; 144Hz gaming mein ultra-smooth motion deta hai.\n• IPS Panel: Accurate colors aur wide viewing angles (100% sRGB designers ke liye best).",
                search: "monitor"
            },
            {
                keys: ["mechanical keyboard", "hot swap", "anti ghosting", "membrane"],
                text: "Mechanical Keyboard mein har key ke neeche apna physical switch hota hai, jo fast typing, long life aur crisp feedback deta hai (membrane keyboards se kaafi behtar). Anti-ghosting gaming mein multiple keys ek saath press karne deta hai.",
                search: "mechanical keyboard"
            },
            {
                keys: ["dpi", "polling rate", "mouse sensor"],
                text: "Mouse Specs:\n• DPI: Cursor speed/sensitivity (e.g. 12,000 DPI adjustable gaming aur precision editing dono ke liye).\n• 1000Hz Polling Rate: Har 1 millisecond mein PC ko signal — zero input lag.",
                search: "mouse"
            },
            {
                keys: ["coding", "programming", "developer", "software", "student", "university", "assignment"],
                text: "Coding & Students ke liye kam az kam 16GB RAM + SSD + comfortable keyboard best rehta hai. Yeh options ideal hain:",
                search: "pro business laptop"
            },
            {
                keys: ["editing", "photoshop", "illustrator", "blender", "cad", "autocad", "graphic design", "creator"],
                text: "Video Editing, Graphic Design aur 3D/CAD ke liye color-accurate (100% sRGB) screen, 16GB–32GB RAM aur strong GPU/CPU chahiye hota hai:",
                search: "creator"
            },
            {
                keys: ["html", "what is html", "html kya"],
                text: "HTML (HyperText Markup Language) web pages ka structure banati hai — headings, buttons, images, forms aur links sab HTML tags se bante hain. CSS design deta hai aur JavaScript interactivity add karta hai."
            },
            {
                keys: ["css", "what is css", "css kya"],
                text: "CSS (Cascading Style Sheets) website ko colors, fonts, layouts (Flexbox/Grid), animations aur mobile responsiveness deta hai."
            },
            {
                keys: ["javascript", "what is js", "javascript kya"],
                text: "JavaScript web ki programming language hai jo pages ko interactive banati hai (cart drawer, live search, forms, APIs) aur Node.js ke zariye backend servers par bhi chalti hai — jaise yeh NOVATECH website!"
            }
        ];

        for (const item of topics) {
            if (item.keys.some((k) => q.includes(k))) {
                const prods = item.search ? matchStoreProducts(item.search).slice(0, 2) : undefined;
                return { text: item.text, products: prods && prods.length ? prods : undefined };
            }
        }
        return null;
    }

    function extractKnowledgeTopic(rawText) {
        let q = rawText.trim().replace(/[?!.]+$/g, "");

        // Roman Urdu question patterns -> crisp English queries
        const capMatch = q.match(/^(.+?)\s+ka\s+capital(?:\s+kya\s+hai)?$/i);
        if (capMatch) return { topic: `Capital of ${capMatch[1].trim()}`, isDefine: false };

        const founderMatch = q.match(/^(.+?)\s+(?:ka\s+founder|kisne\s+banaya|kis\s+ne\s+banaya|kaun\s+banaya)/i);
        if (founderMatch) return { topic: founderMatch[1].trim(), isDefine: false };

        const matlabMatch = q.match(/^(.+?)\s+ka\s+matlab(?:\s+kya\s+hai)?$/i)
            || q.match(/^(?:meaning\s+of|define)\s+(.+)$/i);
        if (matlabMatch) return { topic: matlabMatch[1].trim(), isDefine: true };

        // Strip conversational filler words
        q = q.replace(/^(what is|what are|who is|who was|where is|when was|tell me about|explain|how does|why is|can you tell me|btao|batao|bataye|samjhao|mujhe)\s+/i, "");
        const romanFillers = new Set([
            "kya", "hai", "hain", "ho", "hota", "hoti", "hote", "kaun", "kon", "tha", "thi", "the",
            "kisne", "kahan", "kab", "kaise", "kyun", "kyu", "btao", "batao", "bataye", "samjhao",
            "ke", "ka", "ki", "ko", "mein", "me", "se", "par", "pe", "ek", "bare", "baare",
            "matlab", "please", "pls", "yaar", "bhai", "tell", "about"
        ]);
        const filtered = q.split(/\s+/).filter((w) => w && !romanFillers.has(w.toLowerCase()));
        return {
            topic: (filtered.length > 0 ? filtered.join(" ") : q).trim(),
            isDefine: false
        };
    }

    function shortenText(txt, maxChars = 420) {
        const clean = String(txt || "").replace(/\s+/g, " ").trim();
        if (!clean || clean.length <= maxChars) return clean;
        const cut = clean.slice(0, maxChars);
        const lastDot = cut.lastIndexOf(".");
        return lastDot > 120 ? cut.slice(0, lastDot + 1) : `${cut.trim()}...`;
    }

    async function askBackendAI(rawText) {
        if (API_BASE === null) return null;
        try {
            const recent = getHistory().slice(-7, -1).map((h) => ({ role: h.role, text: h.text }));
            const res = await fetch(`${API_BASE}/api/chat`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: rawText, history: recent }),
                signal: AbortSignal.timeout(13000)
            });
            if (!res.ok) return null;
            const data = await res.json();
            if (data && data.ok && data.reply) {
                return {
                    text: data.reply,
                    products: Array.isArray(data.products) && data.products.length > 0 ? data.products : undefined,
                    suggestions: Array.isArray(data.suggestions) ? data.suggestions : undefined
                };
            }
        } catch {
            // Backend not reachable or unconfigured -> fall back to built-in + open web engine
        }
        return null;
    }

    async function fetchLiveKnowledge(rawText) {
        const { topic, isDefine } = extractKnowledgeTopic(rawText);
        if (!topic || topic.length < 2) return null;

        // 1. Dictionary API for single-word definition queries
        if (isDefine && /^[a-zA-Z-]+$/.test(topic)) {
            try {
                const dictRes = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(topic.toLowerCase())}`, {
                    signal: AbortSignal.timeout(4500)
                });
                if (dictRes.ok) {
                    const arr = await dictRes.json();
                    const first = Array.isArray(arr) ? arr[0] : null;
                    const m = first?.meanings?.[0];
                    const def = m?.definitions?.[0];
                    if (def?.definition) {
                        const ex = def.example ? `\nExample: "${def.example}"` : "";
                        return { text: `📖 ${first.word} (${m.partOfSpeech}):\n${def.definition}${ex}` };
                    }
                }
            } catch { /* continue */ }
        }

        // 2. DuckDuckGo Instant Answer API
        try {
            const ddgUrl = `https://api.duckduckgo.com/?q=${encodeURIComponent(topic)}&format=json&no_html=1&skip_disambig=1`;
            const ddgRes = await fetch(ddgUrl, { signal: AbortSignal.timeout(4500) });
            if (ddgRes.ok) {
                const ddg = await ddgRes.json();
                const direct = ddg.Answer || ddg.AbstractText || ddg.Definition;
                if (direct && String(direct).trim().length > 15) {
                    const src = ddg.AbstractSource ? `\n\n📚 Source: ${ddg.AbstractSource}` : "";
                    return { text: `${shortenText(direct)}${src}` };
                }
            }
        } catch { /* continue */ }

        // 3. Wikipedia Search + Summary API (en + simple fallback with CORS origin=*)
        const wikiCandidates = [topic];
        const topicWords = topic.split(/\s+/).filter((w) => w.length >= 3);
        if (topicWords.length > 2) wikiCandidates.push(topicWords.slice(0, 2).join(" "));

        for (const lang of ["en", "simple"]) {
            for (const candidate of wikiCandidates) {
                try {
                    const searchUrl = `https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(candidate)}&srlimit=3&format=json&origin=*`;
                    const sRes = await fetch(searchUrl, { signal: AbortSignal.timeout(5000) });
                    if (sRes.ok) {
                        const sData = await sRes.json();
                        const hits = sData?.query?.search || [];
                        for (const hit of hits.slice(0, 2)) {
                            const sumUrl = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(hit.title.replace(/ /g, "_"))}`;
                            const sumRes = await fetch(sumUrl, { signal: AbortSignal.timeout(4500) });
                            if (sumRes.ok) {
                                const sum = await sumRes.json();
                                if (sum.type !== "disambiguation" && sum.extract) {
                                    return { text: `${shortenText(sum.extract)}\n\n📚 Wikipedia: ${sum.title}` };
                                }
                            }
                        }
                    }
                } catch { /* ignore */ }
            }
        }

        return null;
    }

    async function generateReply(rawText) {
        const q = rawText.trim().toLowerCase();

        // 1. Order ID lookup (NT-1234) or order tracking
        const idMatch = rawText.match(/NT-\d{4}/i);
        if (idMatch || q.includes("track") || (q.includes("order") && !q.includes("place") && !q.includes("kaise") && !q.includes("how"))) {
            let orders = [];
            try { orders = JSON.parse(localStorage.getItem("novatech_orders")) || []; } catch { orders = []; }
            if (API_BASE !== null) {
                try {
                    const r = await fetch(`${API_BASE}/api/orders`, { signal: AbortSignal.timeout(2500) });
                    if (r.ok) {
                        const remote = await r.json();
                        if (Array.isArray(remote) && remote.length > 0) orders = remote;
                    }
                } catch { /* fallback to localStorage */ }
            }

            if (idMatch) {
                const targetId = idMatch[0].toUpperCase();
                const found = orders.find((o) => o.orderId === targetId);
                if (found) {
                    return { text: `Order ${found.orderId} ka status "${found.status || "Confirmed"}" hai. Total: Rs. ${Number(found.total).toLocaleString()} (${found.payment || "COD"}).` };
                }
                return { text: `Order ${targetId} abhi nahi mila. Upar 📦 My Orders icon se check kar sakte hain.` };
            }
            if (orders.length > 0) {
                const latest = orders[orders.length - 1];
                return { text: `Aapka latest order ${latest.orderId} (${latest.status || "Confirmed"}) hai — Total: Rs. ${Number(latest.total).toLocaleString()}. Details ke liye upar 📦 icon click karein.` };
            }
            return { text: "Abhi aapne koi order place nahi kiya. Shop se product cart mein add karke checkout kar sakte ho!" };
        }

        // 2. Cart & Wishlist live inspection
        if (q.includes("cart")) {
            const cart = getCart();
            if (cart.length === 0) {
                return { text: "Aapka cart abhi khaali hai! Kisi bhi product par '+Cart' daba kar add karein — code NOVA10 se 10% off aur Rs. 20,000+ par FREE delivery milegi." };
            }
            const total = cart.reduce((s, i) => s + Number(i.price) * Number(i.qty || 1), 0);
            const itemsTxt = cart.map((i) => `• ${i.qty || 1}× ${i.name} (Rs. ${(i.price * (i.qty || 1)).toLocaleString()})`).join("\n");
            const shipNote = total >= 20000 ? "FREE delivery unlocked!" : `Rs. ${(20000 - total).toLocaleString()} aur add karne par FREE delivery milegi.`;
            return { text: `Aapke cart mein ${cart.length} item(s):\n${itemsTxt}\nSubtotal: Rs. ${total.toLocaleString()}\n${shipNote}` };
        }
        if (q.includes("wishlist") || q.includes("saved")) {
            const wl = getWishlist();
            if (wl.length === 0) return { text: "Aapki wishlist abhi khaali hai. Products par ❤️ icon click karke save kar sakte ho." };
            return { text: `Aapki wishlist mein ${wl.length} item(s) saved hain:\n• ${wl.map((i) => i.name).join("\n• ")}` };
        }

        // 3. Math, Percentages & Discount calculations
        const mathAns = tryMathReply(rawText);
        if (mathAns) return mathAns;

        // 4. Date, Day & Current Time
        if (/\b(date|tarikh|today|time|waqt|kitne baje|kaun sa din|day today)\b/i.test(q) && !q.includes("update")) {
            const now = new Date();
            return {
                text: `📅 Date: ${now.toLocaleDateString("en-PK", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}\n⏰ Time: ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
            };
        }

        // 5. Gemini AI Backend (Full conversational AI when backend is running with .env key)
        const aiAns = await askBackendAI(rawText);
        if (aiAns) return aiAns;

        // 6. Greetings, Identity, Jokes & Smalltalk
        if (/^(hi|hello|hey|salam|assalam|aoa|asalam|good morning|good evening|good night)\b/.test(q) || q.includes("kaise ho") || q.includes("kya haal") || q.includes("how are you")) {
            return {
                text: "Wa Alaikum Assalam / Hello! Main bilkul fit hoon 😊 Aap mujhse kuch bhi pooch sakte ho — NOVATECH products, prices, tech/coding concepts, math calculations, ya koi bhi general knowledge sawal!"
            };
        }
        if (q.includes("who are you") || q.includes("kaun ho") || q.includes("kon ho") || q.includes("tumhara naam") || q.includes("your name") || q.includes("kisne banaya") || q.includes("who made you")) {
            return {
                text: "Main NOVA Assistant hoon — NOVATECH ka smart AI chatbot! Mujhe aapki shopping, tech guidance, calculations, aur general knowledge sawalon ka jawab dene ke liye banaya gaya hai."
            };
        }
        if (/^(thanks|thank you|shukriya|thx|jazakallah|nice|good|great|awesome|wah|zabardast|ok|okay)\b/.test(q)) {
            return { text: "You're welcome! 😊 Aur koi sawal ho to bila jhijhak poochhein." };
        }
        if (/^(bye|goodbye|allah hafiz|khuda hafiz)\b/.test(q)) {
            return { text: "Allah Hafiz! NOVATECH visit karne ka shukriya — phir milenge! 👋" };
        }
        if (q.includes("joke") || q.includes("latifa") || q.includes("funny")) {
            const jokes = [
                "Programmer ki maa ne kaha: 'Jaao dukaan se 1 bread lao, agar ande milein to 6 le aana.' Programmer 6 bread le aaya kyunki ande mil gaye the! 😄",
                "HTML aur CSS ek restaurant mein gaye — JavaScript ne aate hi saara page hila diya! ⚡",
                "Why do programmers prefer dark mode? Kyunki light bugs attract karti hai! 🐛"
            ];
            return { text: jokes[Math.floor(Math.random() * jokes.length)] };
        }
        if (q === "help" || q.includes("kya kar sakte") || q.includes("what can you do")) {
            return {
                text: "Main yeh sab kar sakta hoon:\n1. Store products dhundna, compare karna aur specs batana\n2. Order tracking (NT-XXXX), Cart/Wishlist & Promo code NOVA10\n3. Tech & coding sawal (RAM, SSD, GPU, HTML/JS, gaming vs coding)\n4. Math & discount calculations (e.g. 185000 - 10%)\n5. General knowledge & definitions (Wikipedia + Dictionary se live answers!)"
            };
        }

        // 6. Store Policies: Promo, Delivery, Contact, Warranty
        if (q.includes("promo") || q.includes("discount") || q.includes("coupon") || q.includes("offer") || q.includes("nova10")) {
            return { text: "Cart drawer mein promo code NOVA10 lagayein aur 10% instant discount paayein! Rs. 20,000+ orders par delivery bhi FREE hai." };
        }
        if (q.includes("deliver") || q.includes("shipping") || q.includes("cod") || q.includes("payment") || q.includes("easypaisa") || q.includes("jazzcash")) {
            return { text: "Poore Pakistan mein fast delivery: Rs. 20,000+ par FREE delivery (warna Rs. 250). Payment options: Cash on Delivery (COD), Easypaisa / JazzCash, aur Bank Transfer." };
        }
        if (q.includes("contact") || q.includes("phone") || q.includes("number") || q.includes("email") || q.includes("address") || q.includes("timing") || (q.includes("karachi") && !q.includes("capital") && !q.includes("population"))) {
            return { text: "NOVATECH Store (Karachi, Pakistan)\n📞 Phone: +92339847237\n📧 Email: hasnainaqadir629@gmail.com\n🕒 Timing: Mon–Sat, 10 AM – 8 PM" };
        }
        if (q.includes("warranty") || q.includes("original") || q.includes("genuine") || q.includes("return")) {
            return { text: "NOVATECH par sabhi products 100% genuine aur official warranty ke saath aate hain! Issue ki surat mein support team +92339847237 par madad karegi." };
        }

        // 7. Store Product Comparison ("compare X and Y" or "X vs Y")
        if (q.includes("compare") || q.includes(" vs ")) {
            const matched = matchStoreProducts(q).slice(0, 2);
            if (matched.length === 2 && !q.includes("ssd vs hdd")) {
                const [a, b] = matched;
                const diff = Math.abs(a.price - b.price);
                return {
                    text: `${a.name} (Rs. ${a.price.toLocaleString()}) vs ${b.name} (Rs. ${b.price.toLocaleString()}):\n• ${a.name}: ${(a.specs || []).join(", ")}\n• ${b.name}: ${(b.specs || []).join(", ")}\nPrice difference: Rs. ${diff.toLocaleString()}`,
                    products: [a, b]
                };
            }
        }

        // 7b. Custom PC Setup / Gaming Bundle Planner
        if (q.includes("build") || q.includes("setup") || q.includes("bundle")) {
            const pc = catalog.find((p) => p.category === "computers" && p.inStock !== false) || catalog[3];
            const mon = catalog.find((p) => p.id === "nt-114") || catalog.find((p) => p.name.toLowerCase().includes("monitor"));
            const kbd = catalog.find((p) => p.category === "keyboards" && p.inStock !== false);
            const mouse = catalog.find((p) => p.category === "mouse" && p.inStock !== false);
            const bundle = [pc, mon, kbd].filter(Boolean);
            const fullTotal = [pc, mon, kbd, mouse].filter(Boolean).reduce((s, p) => s + Number(p.price), 0);
            const afterPromo = Math.round(fullTotal * 0.9);
            return {
                text: `Recommended NOVATECH Gaming/Creator Setup Bundle:\n• ${pc?.name} (Rs. ${pc?.price.toLocaleString()})\n• ${mon?.name} (Rs. ${mon?.price.toLocaleString()})\n• ${kbd?.name} + ${mouse?.name}\nTotal: Rs. ${fullTotal.toLocaleString()} -> Code NOVA10 se Rs. ${afterPromo.toLocaleString()} (FREE Delivery!)`,
                products: bundle,
                suggestions: ["Apply NOVA10 discount", "Compare top 2 laptops", "Warranty info"]
            };
        }

        // 8. Budget / Cheapest / Expensive queries (supports "50k" or "150000")
        const budgetMatch = q.match(/\b(\d{1,3}k|\d{4,6})\b/);
        if (budgetMatch && (q.includes("under") || q.includes("below") || q.includes("kam") || q.includes("budget") || q.includes("within") || q.includes("tak") || q.includes("andar"))) {
            const rawNum = budgetMatch[1];
            const limit = rawNum.endsWith("k") ? Number(rawNum.slice(0, -1)) * 1000 : Number(rawNum);
            let pool = catalog.filter((p) => Number(p.price) <= limit && p.inStock !== false);
            const catHint = ["laptop", "computers", "headphones", "keyboards", "mouse", "monitor", "speaker", "ssd"].find((c) => q.includes(c.replace(/s$/, "")));
            if (catHint) {
                const catMatched = matchStoreProducts(catHint);
                const ids = new Set(catMatched.map((p) => p.id));
                const narrowed = pool.filter((p) => ids.has(p.id));
                if (narrowed.length > 0) pool = narrowed;
            }
            const matches = pool.sort((a, b) => b.price - a.price).slice(0, 3);
            if (matches.length > 0) {
                return { text: `Rs. ${limit.toLocaleString()} ke andar yeh best options maujood hain:`, products: matches };
            }
            return { text: `Rs. ${limit.toLocaleString()} se kam mein abhi koi product nahi mila — sabse kam price Rs. 3,800 (Wireless Ergonomic Mouse) se start hoti hai.` };
        }
        if (q.includes("cheap") || q.includes("sasta") || q.includes("lowest")) {
            const cheapest = [...catalog].filter((p) => p.inStock !== false).sort((a, b) => a.price - b.price).slice(0, 3);
            return { text: "Sabse affordable products yeh hain:", products: cheapest };
        }
        if (q.includes("expensive") || q.includes("mehenga") || q.includes("highest")) {
            const priciest = [...catalog].sort((a, b) => b.price - a.price).slice(0, 3);
            return { text: "NOVATECH ke top-end flagship systems:", products: priciest };
        }

        // 9. Catalog overview ("all products", "kya kya hai", "categories", "brands")
        if (q.includes("all product") || q.includes("sab product") || q.includes("kya kya hai") || q.includes("kya bechte") || q.includes("categories") || q.includes("brands") || q.includes("featured")) {
            const cats = [...new Set(catalog.map((p) => p.category.toUpperCase()))].join(", ");
            const brands = [...new Set(catalog.map((p) => p.brand.toUpperCase()))].join(", ");
            const featured = catalog.filter((p) => p.featured).slice(0, 3);
            return {
                text: `NOVATECH par total ${catalog.length} products hain!\nCategories: ${cats}\nBrands: ${brands}\nYeh featured picks dekhein:`,
                products: featured
            };
        }

        // 10. Built-in Tech / Coding / Buyer Guide (when asking concepts or buying advice)
        const isConceptQuestion = /\b(what is|what are|explain|difference|vs|kya hota|kya hoti|kya hai|kaise|kyun|guide|coding|programming|editing|student)\b/i.test(q);
        if (isConceptQuestion) {
            const techAns = matchTechKnowledge(q);
            if (techAns) return techAns;
        }

        // 11. Direct Store Product Search (only when query asks about store items/brands/buying)
        const storeHints = /\b(laptop|laptops|pc|pcs|computer|computers|desktop|workstation|gaming|asus|hp|dell|lenovo|headphone|headphones|headset|earphone|keyboard|keyboards|mouse|mice|monitor|lcd|screen|speaker|ssd|nvme|price|rate|kitne|stock|available|dikhao|chahiye|buy)\b/i;
        if (storeHints.test(q) && !/\b(what is|who is|who founded|founder|kya hota|kya hoti)\b/i.test(q)) {
            const matches = matchStoreProducts(q).slice(0, 3);
            if (matches.length > 0) {
                return {
                    text: `Aapki query ke mutabiq yeh ${matches.length === 1 ? "product" : "products"} mile hain (click Details for uses & specs):`,
                    products: matches
                };
            }
        }

        // 12. Check Tech KB again if non-store tech word (e.g., "RAM", "DPI", "HTML")
        const techFallback = matchTechKnowledge(q);
        if (techFallback) return techFallback;

        // 13. Universal "Ask Anything" Live Knowledge Lookup (LLM proxy / Dictionary / DuckDuckGo / Wikipedia)
        const liveAns = await fetchLiveKnowledge(rawText);
        if (liveAns) return liveAns;

        // 14. Last-chance store keyword match (in case user typed a raw product word)
        const lastProductMatch = matchStoreProducts(q).slice(0, 3);
        if (lastProductMatch.length > 0) {
            return {
                text: "Shayad aap in NOVATECH products ke baare mein pooch rahe hain:",
                products: lastProductMatch
            };
        }

        return {
            text: "Mujhe is sawal ka exact jawab abhi nahi mil saka — thoda aur clear likh kar dobara poochhein (English ya Roman Urdu mein), main poori koshish karunga!"
        };
    }

    async function handleUserQuery(text) {
        const clean = text.trim();
        if (!clean) return;

        renderBubble({ role: "user", text: clean });

        const typing = document.createElement("div");
        typing.className = "nova-msg bot";
        typing.innerHTML = `<div class="nova-typing"><span></span><span></span><span></span></div>`;
        msgList.appendChild(typing);
        msgList.scrollTop = msgList.scrollHeight;

        const minDelay = new Promise((r) => setTimeout(r, 260));
        try {
            const [reply] = await Promise.all([generateReply(clean), minDelay]);
            typing.remove();
            renderBubble({ role: "bot", text: reply.text, products: reply.products });
            if (Array.isArray(reply.suggestions) && reply.suggestions.length > 0) {
                setChips(reply.suggestions);
            } else if (Array.isArray(reply.products) && reply.products.length > 0) {
                setChips(["Compare these items", "Code NOVA10 discount", "Build gaming setup", "Delivery & warranty"]);
            }
        } catch {
            typing.remove();
            renderBubble({ role: "bot", text: "Connection issue ki wajah se abhi jawab load nahi ho saka. Dobara try karein!" });
        }
    }

    function loadInitialMessages() {
        msgList.innerHTML = "";
        const hist = getHistory();
        if (hist.length > 0) {
            hist.forEach((entry) => renderBubble(entry, false));
        } else {
            renderBubble({
                role: "bot",
                text: "Assalam-o-Alaikum! Main NOVA Assistant hoon 👋\nMujhse kuch bhi poochhein: laptops & PCs, prices, order tracking, math/discounts, tech/coding concepts, ya koi bhi general knowledge sawal!"
            }, true);
        }
    }

    fab.addEventListener("click", () => {
        const isOpen = win.classList.toggle("open");
        if (isOpen) setTimeout(() => input.focus(), 60);
    });

    head.querySelector("#nova-chat-close").addEventListener("click", () => {
        win.classList.remove("open");
    });

    head.querySelector("#nova-chat-clear").addEventListener("click", () => {
        sessionStorage.removeItem(CHAT_HISTORY_KEY);
        setChips(DEFAULT_CHIPS);
        loadInitialMessages();
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = input.value;
        input.value = "";
        handleUserQuery(val);
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && win.classList.contains("open")) {
            win.classList.remove("open");
        }
    });

    loadInitialMessages();
}
