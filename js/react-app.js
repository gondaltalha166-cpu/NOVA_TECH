// ==========================================
// NOVATECH - React 18 + Tailwind CSS Interactive Layer
// Themes, Animated Hero Experience & Mobile App Shell
// ==========================================
(function () {
    "use strict";

    const THEME_STORAGE_KEY = "novatech_theme";

    const NOVA_THEMES = [
        {
            id: "cyber-cyan",
            name: "Cyber Cyan",
            badge: "Default",
            isLight: false,
            vars: {
                "--nova-bg": "#080D18",
                "--nova-bg-alt": "#080F20",
                "--nova-surface": "#101827",
                "--nova-card": "#142238",
                "--nova-card-hover": "#1B2B43",
                "--nova-border": "#263B52",
                "--nova-accent": "#00D9FF",
                "--nova-accent-2": "#00B1D0",
                "--nova-accent-rgb": "0, 217, 255",
                "--nova-text": "#FFFFFF",
                "--nova-text-muted": "#94A3B8",
                "--nova-nav-bg": "rgba(11, 19, 36, 0.92)"
            }
        },
        {
            id: "neon-purple",
            name: "Neon Cyber",
            badge: "Synth",
            isLight: false,
            vars: {
                "--nova-bg": "#090714",
                "--nova-bg-alt": "#0E0B1E",
                "--nova-surface": "#141028",
                "--nova-card": "#1C1638",
                "--nova-card-hover": "#251E49",
                "--nova-border": "#3B2D6B",
                "--nova-accent": "#C084FC",
                "--nova-accent-2": "#EC4899",
                "--nova-accent-rgb": "192, 132, 252",
                "--nova-text": "#FFFFFF",
                "--nova-text-muted": "#C4B5FD",
                "--nova-nav-bg": "rgba(15, 11, 32, 0.94)"
            }
        },
        {
            id: "emerald-matrix",
            name: "Emerald Pro",
            badge: "Matrix",
            isLight: false,
            vars: {
                "--nova-bg": "#06120E",
                "--nova-bg-alt": "#081913",
                "--nova-surface": "#0B2019",
                "--nova-card": "#102B22",
                "--nova-card-hover": "#15382C",
                "--nova-border": "#1F4F3E",
                "--nova-accent": "#10B981",
                "--nova-accent-2": "#34D399",
                "--nova-accent-rgb": "16, 185, 129",
                "--nova-text": "#FFFFFF",
                "--nova-text-muted": "#A7F3D0",
                "--nova-nav-bg": "rgba(7, 22, 17, 0.94)"
            }
        },
        {
            id: "crimson-rog",
            name: "Crimson ROG",
            badge: "Esports",
            isLight: false,
            vars: {
                "--nova-bg": "#12080B",
                "--nova-bg-alt": "#180A10",
                "--nova-surface": "#1F0D14",
                "--nova-card": "#2A121B",
                "--nova-card-hover": "#371824",
                "--nova-border": "#572436",
                "--nova-accent": "#FB7185",
                "--nova-accent-2": "#E11D48",
                "--nova-accent-rgb": "251, 113, 133",
                "--nova-text": "#FFFFFF",
                "--nova-text-muted": "#FDA4AF",
                "--nova-nav-bg": "rgba(22, 9, 14, 0.94)"
            }
        },
        {
            id: "solar-gold",
            name: "Solar Gold",
            badge: "Luxury",
            isLight: false,
            vars: {
                "--nova-bg": "#110E07",
                "--nova-bg-alt": "#161209",
                "--nova-surface": "#1C170C",
                "--nova-card": "#272011",
                "--nova-card-hover": "#332A16",
                "--nova-border": "#4D3E1E",
                "--nova-accent": "#FBBF24",
                "--nova-accent-2": "#D97706",
                "--nova-accent-rgb": "251, 191, 36",
                "--nova-text": "#FFFFFF",
                "--nova-text-muted": "#FDE68A",
                "--nova-nav-bg": "rgba(20, 16, 8, 0.94)"
            }
        },
        {
            id: "arctic-light",
            name: "Arctic Light",
            badge: "Day",
            isLight: true,
            vars: {
                "--nova-bg": "#F1F5F9",
                "--nova-bg-alt": "#E2E8F0",
                "--nova-surface": "#FFFFFF",
                "--nova-card": "#FFFFFF",
                "--nova-card-hover": "#F8FAFC",
                "--nova-border": "#CBD5E1",
                "--nova-accent": "#0284C7",
                "--nova-accent-2": "#0EA5E9",
                "--nova-accent-rgb": "2, 132, 199",
                "--nova-text": "#0F172A",
                "--nova-text-muted": "#475569",
                "--nova-nav-bg": "rgba(255, 255, 255, 0.92)"
            }
        }
    ];

    function getSavedThemeId() {
        try {
            return localStorage.getItem(THEME_STORAGE_KEY) || "cyber-cyan";
        } catch {
            return "cyber-cyan";
        }
    }

    function applyNovaTheme(themeId) {
        const theme = NOVA_THEMES.find((t) => t.id === themeId) || NOVA_THEMES[0];
        const root = document.documentElement;
        Object.entries(theme.vars).forEach(([k, v]) => root.style.setProperty(k, v));
        root.setAttribute("data-nova-theme", theme.id);
        root.classList.toggle("nova-theme-light", Boolean(theme.isLight));
        try {
            localStorage.setItem(THEME_STORAGE_KEY, theme.id);
        } catch { /* ignore */ }
        window.dispatchEvent(new CustomEvent("novatech:theme-changed", { detail: theme }));
        return theme;
    }

    // Apply theme immediately before React mounts to minimize flash
    applyNovaTheme(getSavedThemeId());

    // Register Service Worker for Mobile App / PWA capability
    if ("serviceWorker" in navigator) {
        window.addEventListener("load", () => {
            const swPath = window.location.pathname.includes("/frontend/") ? "../sw.js" : "./sw.js";
            navigator.serviceWorker.register(swPath).catch(() => {});
        });
    }

    // Capture install prompt globally for React Mobile App Sheet
    let deferredInstallPrompt = null;
    window.addEventListener("beforeinstallprompt", (e) => {
        e.preventDefault();
        deferredInstallPrompt = e;
        window.dispatchEvent(new Event("novatech:install-ready"));
    });

    // ------------------------------------------
    // Animated Constellation Canvas for Hero
    // ------------------------------------------
    function initHeroCanvas(heroArea) {
        if (!heroArea || heroArea.querySelector(".hero-particles-canvas")) return;
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const canvas = document.createElement("canvas");
        canvas.className = "hero-particles-canvas";
        canvas.setAttribute("aria-hidden", "true");
        heroArea.prepend(canvas);

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let accentRgb = getComputedStyle(document.documentElement).getPropertyValue("--nova-accent-rgb").trim() || "0, 217, 255";
        const pointer = { x: -999, y: -999 };
        const count = window.innerWidth < 768 ? 24 : 44;
        const nodes = [];

        function resize() {
            width = heroArea.clientWidth || window.innerWidth;
            height = heroArea.clientHeight || 520;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function seed() {
            nodes.length = 0;
            for (let i = 0; i < count; i++) {
                nodes.push({
                    x: Math.random() * (width || 1000),
                    y: Math.random() * (height || 520),
                    vx: (Math.random() - 0.5) * 0.55,
                    vy: (Math.random() - 0.5) * 0.55,
                    r: 1.4 + Math.random() * 2.1
                });
            }
        }

        resize();
        seed();
        window.addEventListener("resize", resize, { passive: true });
        window.addEventListener("novatech:theme-changed", (e) => {
            accentRgb = e.detail?.vars?.["--nova-accent-rgb"] || "0, 217, 255";
        });
        heroArea.addEventListener("mousemove", (e) => {
            const rect = heroArea.getBoundingClientRect();
            pointer.x = e.clientX - rect.left;
            pointer.y = e.clientY - rect.top;
        }, { passive: true });
        heroArea.addEventListener("mouseleave", () => {
            pointer.x = -999;
            pointer.y = -999;
        });

        function frame() {
            ctx.clearRect(0, 0, width, height);
            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                n.x += n.vx;
                n.y += n.vy;
                if (n.x < 0 || n.x > width) n.vx *= -1;
                if (n.y < 0 || n.y > height) n.vy *= -1;

                // Subtle attraction toward cursor
                const dxp = pointer.x - n.x;
                const dyp = pointer.y - n.y;
                const distP = Math.hypot(dxp, dyp);
                if (distP > 0 && distP < 160) {
                    n.x += dxp * 0.008;
                    n.y += dyp * 0.008;
                }

                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${accentRgb}, 0.65)`;
                ctx.fill();

                for (let j = i + 1; j < nodes.length; j++) {
                    const m = nodes[j];
                    const dist = Math.hypot(n.x - m.x, n.y - m.y);
                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.moveTo(n.x, n.y);
                        ctx.lineTo(m.x, m.y);
                        ctx.strokeStyle = `rgba(${accentRgb}, ${(1 - dist / 130) * 0.24})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
    }

    function bootReactComponents() {
        if (!window.React || !window.ReactDOM) return;
        const { createElement: h, useState, useEffect } = window.React;

        // 1. React + Tailwind Theme Picker Component (Navbar)
        function ThemeSwitcherApp() {
            const [open, setOpen] = useState(false);
            const [activeId, setActiveId] = useState(getSavedThemeId);

            useEffect(() => {
                const onTheme = (e) => {
                    if (e.detail?.id) setActiveId(e.detail.id);
                };
                window.addEventListener("novatech:theme-changed", onTheme);
                const onDocClick = (e) => {
                    if (!e.target.closest?.(".nova-theme-root")) setOpen(false);
                };
                document.addEventListener("click", onDocClick);
                return () => {
                    window.removeEventListener("novatech:theme-changed", onTheme);
                    document.removeEventListener("click", onDocClick);
                };
            }, []);

            return h(
                "div",
                { className: "nova-theme-root relative inline-flex items-center" },
                h(
                    "button",
                    {
                        type: "button",
                        className: "nav-icon-btn",
                        title: "Switch Website Theme",
                        "aria-label": "Switch Website Theme",
                        onClick: (e) => {
                            e.stopPropagation();
                            setOpen((v) => !v);
                        }
                    },
                    h("i", { className: "fa-solid fa-palette" })
                ),
                open &&
                    h(
                        "div",
                        {
                            className: "nova-theme-popover absolute right-0 top-12 w-64 rounded-2xl p-3.5 shadow-2xl z-[1200] border",
                            style: {
                                backgroundColor: "var(--nova-surface)",
                                borderColor: "var(--nova-accent)",
                                boxShadow: "0 18px 46px rgba(0, 0, 0, 0.55)"
                            }
                        },
                        h(
                            "div",
                            { className: "flex items-center justify-between mb-2.5 pb-2 border-b", style: { borderColor: "var(--nova-border)" } },
                            h("span", { className: "text-xs font-bold uppercase tracking-wider", style: { color: "var(--nova-accent)" } }, "Live Themes"),
                            h("span", { className: "text-[11px]", style: { color: "var(--nova-text-muted)" } }, "Click to Apply")
                        ),
                        h(
                            "div",
                            { className: "grid grid-cols-2 gap-2" },
                            NOVA_THEMES.map((t) => {
                                const isSel = t.id === activeId;
                                return h(
                                    "button",
                                    {
                                        key: t.id,
                                        type: "button",
                                        onClick: () => {
                                            applyNovaTheme(t.id);
                                            setActiveId(t.id);
                                        },
                                        className: "flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-all duration-200 border cursor-pointer hover:scale-[1.03]",
                                        style: {
                                            backgroundColor: t.vars["--nova-card"],
                                            color: t.vars["--nova-text"],
                                            borderColor: isSel ? t.vars["--nova-accent"] : t.vars["--nova-border"],
                                            boxShadow: isSel ? `0 0 12px rgba(${t.vars["--nova-accent-rgb"]}, 0.35)` : "none"
                                        }
                                    },
                                    h("span", {
                                        className: "w-3.5 h-3.5 rounded-full shrink-0 border border-white/40",
                                        style: { background: `linear-gradient(135deg, ${t.vars["--nova-accent"]}, ${t.vars["--nova-accent-2"]})` }
                                    }),
                                    h("span", { className: "truncate" }, t.name)
                                );
                            })
                        )
                    )
            );
        }

        // 2. React + Tailwind Animated Hero Showcase Card
        function HeroShowcaseApp({ products }) {
            const featured = (products || []).filter((p) => p.featured).slice(0, 4);
            const items = featured.length > 0 ? featured : (products || []).slice(0, 4);
            const [idx, setIdx] = useState(0);
            const [paused, setPaused] = useState(false);

            useEffect(() => {
                if (items.length <= 1 || paused) return;
                const timer = setInterval(() => {
                    setIdx((prev) => (prev + 1) % items.length);
                }, 4200);
                return () => clearInterval(timer);
            }, [items.length, paused]);

            if (items.length === 0) return null;
            const current = items[idx];
            const imgSrc = typeof window.resolveAsset === "function" ? window.resolveAsset(current.image) : current.image;

            return h(
                "div",
                {
                    className: "nova-hero-react w-full max-w-[540px] relative rounded-3xl p-4 sm:p-5 border backdrop-blur-xl transition-all duration-500",
                    style: {
                        background: "linear-gradient(155deg, rgba(var(--nova-accent-rgb), 0.14), rgba(16, 24, 39, 0.78))",
                        borderColor: "rgba(var(--nova-accent-rgb), 0.42)",
                        boxShadow: "0 24px 64px rgba(0, 0, 0, 0.48), 0 0 38px rgba(var(--nova-accent-rgb), 0.18)"
                    },
                    onMouseEnter: () => setPaused(true),
                    onMouseLeave: () => setPaused(false)
                },
                // Top HUD header
                h(
                    "div",
                    { className: "flex items-center justify-between gap-2 mb-3" },
                    h(
                        "span",
                        {
                            className: "inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border",
                            style: {
                                color: "var(--nova-accent)",
                                borderColor: "rgba(var(--nova-accent-rgb), 0.45)",
                                backgroundColor: "rgba(var(--nova-accent-rgb), 0.1)"
                            }
                        },
                        h("span", { className: "w-2 h-2 rounded-full animate-pulse", style: { backgroundColor: "var(--nova-accent)" } }),
                        `Live Spotlight · ${current.brand.toUpperCase()}`
                    ),
                    h(
                        "div",
                        { className: "flex items-center gap-1.5" },
                        items.map((p, i) =>
                            h("button", {
                                key: p.id || i,
                                type: "button",
                                "aria-label": `Show ${p.name}`,
                                onClick: () => setIdx(i),
                                className: "h-2 rounded-full transition-all duration-300 cursor-pointer border-0",
                                style: {
                                    width: i === idx ? "22px" : "8px",
                                    backgroundColor: i === idx ? "var(--nova-accent)" : "rgba(255,255,255,0.28)"
                                }
                            })
                        )
                    )
                ),
                // Product stage with smooth float
                h(
                    "div",
                    {
                        className: "relative overflow-hidden rounded-2xl cursor-pointer group",
                        onClick: () => window.dispatchEvent(new CustomEvent("novatech:quick-view", { detail: { ...current, fromHome: true } }))
                    },
                    h("img", {
                        key: current.id || current.name,
                        src: imgSrc,
                        alt: current.name,
                        className: "w-full h-56 sm:h-64 object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105 nova-hero-img-swap"
                    }),
                    h("div", {
                        className: "absolute inset-0 pointer-events-none",
                        style: { background: "linear-gradient(180deg, transparent 45%, rgba(8,13,24,0.88) 100%)" }
                    }),
                    h(
                        "div",
                        { className: "absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2" },
                        h(
                            "div",
                            null,
                            h("div", { className: "text-white font-bold text-lg sm:text-xl leading-tight" }, current.name),
                            h("div", { className: "text-xs font-semibold mt-0.5", style: { color: "var(--nova-accent)" } }, `${current.category.toUpperCase()} · Click for Quick View`)
                        ),
                        h(
                            "div",
                            {
                                className: "px-3 py-1.5 rounded-xl font-extrabold text-sm shrink-0",
                                style: { backgroundColor: "var(--nova-accent)", color: "#080D18" }
                            },
                            `Rs. ${Number(current.price).toLocaleString()}`
                        )
                    )
                ),
                // Spec chips + Instant actions
                h(
                    "div",
                    { className: "flex flex-wrap gap-1.5 mt-3" },
                    (current.specs || []).slice(0, 3).map((sp) =>
                        h(
                            "span",
                            {
                                key: sp,
                                className: "text-[11px] font-medium px-2.5 py-1 rounded-lg border",
                                style: {
                                    backgroundColor: "rgba(8, 13, 24, 0.55)",
                                    borderColor: "rgba(var(--nova-accent-rgb), 0.3)",
                                    color: "#E2E8F0"
                                }
                            },
                            sp
                        )
                    )
                ),
                h(
                    "div",
                    { className: "flex items-center gap-2 mt-3.5" },
                    h(
                        "button",
                        {
                            type: "button",
                            onClick: () => {
                                if (typeof window.addToCartItem === "function") {
                                    window.addToCartItem({ name: current.name, price: current.price, image: imgSrc }, 1);
                                }
                            },
                            className: "flex-1 py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm border-0 cursor-pointer transition-transform duration-200 active:scale-95 hover:brightness-110",
                            style: {
                                background: "linear-gradient(135deg, var(--nova-accent), var(--nova-accent-2))",
                                color: "#080D18"
                            }
                        },
                        h("i", { className: "fa-solid fa-cart-plus mr-1.5" }),
                        "Instant Add to Cart"
                    ),
                    h(
                        "button",
                        {
                            type: "button",
                            onClick: () => setIdx((prev) => (prev + 1) % items.length),
                            className: "py-2.5 px-3.5 rounded-xl font-semibold text-xs border cursor-pointer transition-all duration-200 hover:brightness-125",
                            style: {
                                backgroundColor: "rgba(16, 24, 39, 0.78)",
                                borderColor: "rgba(var(--nova-accent-rgb), 0.4)",
                                color: "#FFFFFF"
                            }
                        },
                        "Next ",
                        h("i", { className: "fa-solid fa-arrow-right ml-1" })
                    )
                )
            );
        }

        // 3. React + Tailwind Mobile App Bottom Dock & App Drawer Sheet
        function MobileAppShell() {
            const [sheetOpen, setSheetOpen] = useState(false);
            const [cartCount, setCartCount] = useState(0);
            const [activeTheme, setActiveTheme] = useState(getSavedThemeId);
            const [canInstall, setCanInstall] = useState(Boolean(deferredInstallPrompt));

            const syncCartCount = () => {
                try {
                    const cart = JSON.parse(localStorage.getItem("novatech_cart")) || [];
                    setCartCount(cart.reduce((s, i) => s + Number(i.qty || 1), 0));
                } catch {
                    setCartCount(0);
                }
            };

            useEffect(() => {
                syncCartCount();
                const onCart = () => syncCartCount();
                const onTheme = (e) => e.detail?.id && setActiveTheme(e.detail.id);
                const onInstall = () => setCanInstall(true);

                window.addEventListener("novatech:cart-updated", onCart);
                window.addEventListener("storage", onCart);
                window.addEventListener("novatech:theme-changed", onTheme);
                window.addEventListener("novatech:install-ready", onInstall);
                return () => {
                    window.removeEventListener("novatech:cart-updated", onCart);
                    window.removeEventListener("storage", onCart);
                    window.removeEventListener("novatech:theme-changed", onTheme);
                    window.removeEventListener("novatech:install-ready", onInstall);
                };
            }, []);

            const path = window.location.pathname.toLowerCase();
            const isHome = path.endsWith("index.html") || path.endsWith("/nova_tech/") || path === "/";
            const isShop = path.includes("shop.html");
            const pagePrefix = window.location.pathname.includes("/frontend/") ? "" : "frontend/";

            const handleInstall = async () => {
                if (deferredInstallPrompt) {
                    deferredInstallPrompt.prompt();
                    await deferredInstallPrompt.userChoice;
                    deferredInstallPrompt = null;
                    setCanInstall(false);
                } else if (typeof window.showToast === "function") {
                    window.showToast("Browser menu (⋮ / Share) se 'Add to Home Screen' par click karein app ki tarah install karne ke liye!");
                }
                setSheetOpen(false);
            };

            return h(
                "div",
                { className: "nova-mobile-app-shell" },
                // Slide-up App Menu & Theme Sheet
                sheetOpen &&
                    h(
                        "div",
                        {
                            className: "fixed inset-0 z-[10020] flex items-end justify-center",
                            style: { backgroundColor: "rgba(8, 13, 24, 0.72)", backdropFilter: "blur(6px)" },
                            onClick: () => setSheetOpen(false)
                        },
                        h(
                            "div",
                            {
                                className: "w-full max-w-lg rounded-t-3xl p-5 pb-8 border-t shadow-2xl nova-sheet-slide",
                                style: {
                                    backgroundColor: "var(--nova-surface)",
                                    borderColor: "var(--nova-accent)",
                                    color: "var(--nova-text)"
                                },
                                onClick: (e) => e.stopPropagation()
                            },
                            h("div", { className: "w-12 h-1.5 rounded-full mx-auto mb-4 opacity-50", style: { backgroundColor: "var(--nova-text-muted)" } }),
                            h(
                                "div",
                                { className: "flex items-center justify-between mb-3" },
                                h("h3", { className: "text-base font-extrabold", style: { color: "var(--nova-accent)" } }, "NOVATECH App & Themes"),
                                h(
                                    "button",
                                    {
                                        type: "button",
                                        onClick: () => setSheetOpen(false),
                                        className: "w-8 h-8 rounded-full border-0 text-sm cursor-pointer",
                                        style: { backgroundColor: "var(--nova-card)", color: "var(--nova-text)" }
                                    },
                                    "✕"
                                )
                            ),
                            // Quick Theme Swatches
                            h("div", { className: "text-xs font-bold uppercase tracking-wider mb-2", style: { color: "var(--nova-text-muted)" } }, "Choose Theme"),
                            h(
                                "div",
                                { className: "grid grid-cols-3 gap-2 mb-4" },
                                NOVA_THEMES.map((t) => {
                                    const active = t.id === activeTheme;
                                    return h(
                                        "button",
                                        {
                                            key: t.id,
                                            type: "button",
                                            onClick: () => {
                                                applyNovaTheme(t.id);
                                                setActiveTheme(t.id);
                                            },
                                            className: "flex flex-col items-center gap-1 p-2 rounded-xl border text-[11px] font-semibold cursor-pointer active:scale-95 transition-transform",
                                            style: {
                                                backgroundColor: t.vars["--nova-card"],
                                                color: t.vars["--nova-text"],
                                                borderColor: active ? t.vars["--nova-accent"] : t.vars["--nova-border"]
                                            }
                                        },
                                        h("span", {
                                            className: "w-5 h-5 rounded-full border border-white/40",
                                            style: { background: `linear-gradient(135deg, ${t.vars["--nova-accent"]}, ${t.vars["--nova-accent-2"]})` }
                                        }),
                                        t.name
                                    );
                                })
                            ),
                            // Quick App Shortcuts
                            h("div", { className: "text-xs font-bold uppercase tracking-wider mb-2", style: { color: "var(--nova-text-muted)" } }, "App Shortcuts"),
                            h(
                                "div",
                                { className: "grid grid-cols-2 gap-2" },
                                [
                                    { label: "📦 My Orders", action: () => { setSheetOpen(false); window.dispatchEvent(new Event("novatech:open-orders")); } },
                                    { label: "❤️ Wishlist", action: () => { setSheetOpen(false); window.dispatchEvent(new Event("novatech:open-wishlist")); } },
                                    { label: "⭐ Reviews", action: () => { window.location.href = `${pagePrefix}CustumerReviews.html`; } },
                                    { label: "ℹ️ About Store", action: () => { window.location.href = `${pagePrefix}about.html`; } },
                                    { label: "📞 Contact Us", action: () => { window.location.href = `${pagePrefix}contact.html`; } },
                                    { label: canInstall ? "📲 Install App" : "📱 Add Home Screen", action: handleInstall }
                                ].map((item) =>
                                    h(
                                        "button",
                                        {
                                            key: item.label,
                                            type: "button",
                                            onClick: item.action,
                                            className: "py-2.5 px-3 rounded-xl border text-left text-xs font-bold cursor-pointer active:scale-95 transition-transform",
                                            style: {
                                                backgroundColor: "var(--nova-card)",
                                                borderColor: "var(--nova-border)",
                                                color: "var(--nova-text)"
                                            }
                                        },
                                        item.label
                                    )
                                )
                            )
                        )
                    ),
                // Native Mobile Bottom App Tab Bar
                h(
                    "nav",
                    {
                        className: "nova-bottom-dock fixed bottom-0 left-0 right-0 z-[10010] grid grid-cols-5 border-t backdrop-blur-xl",
                        style: {
                            backgroundColor: "var(--nova-nav-bg)",
                            borderColor: "rgba(var(--nova-accent-rgb), 0.35)"
                        },
                        "aria-label": "Mobile App Navigation"
                    },
                    h(
                        "a",
                        {
                            href: `${pagePrefix}index.html`,
                            className: `nova-dock-item ${isHome ? "active" : ""}`
                        },
                        h("i", { className: "fa-solid fa-house" }),
                        h("span", null, "Home")
                    ),
                    h(
                        "a",
                        {
                            href: `${pagePrefix}shop.html`,
                            className: `nova-dock-item ${isShop ? "active" : ""}`
                        },
                        h("i", { className: "fa-solid fa-store" }),
                        h("span", null, "Shop")
                    ),
                    h(
                        "button",
                        {
                            type: "button",
                            onClick: () => window.dispatchEvent(new Event("novatech:open-search")),
                            className: "nova-dock-item"
                        },
                        h("i", { className: "fa-solid fa-magnifying-glass" }),
                        h("span", null, "Search")
                    ),
                    h(
                        "button",
                        {
                            type: "button",
                            onClick: () => window.dispatchEvent(new Event("novatech:open-cart")),
                            className: "nova-dock-item relative"
                        },
                        h("i", { className: "fa-solid fa-bag-shopping" }),
                        cartCount > 0 &&
                            h(
                                "span",
                                {
                                    className: "absolute top-1.5 right-3 min-w-[16px] h-4 px-1 rounded-full text-[10px] font-extrabold flex items-center justify-center",
                                    style: { backgroundColor: "var(--nova-accent)", color: "#080D18" }
                                },
                                cartCount
                            ),
                        h("span", null, "Cart")
                    ),
                    h(
                        "button",
                        {
                            type: "button",
                            onClick: () => setSheetOpen((v) => !v),
                            className: `nova-dock-item ${sheetOpen ? "active" : ""}`
                        },
                        h("i", { className: "fa-solid fa-palette" }),
                        h("span", null, "Themes")
                    )
                )
            );
        }

        // Mount 1: Theme Picker in Navbar Actions
        const mountThemeNav = () => {
            const navActions = document.querySelector(".nav-actions");
            if (navActions && !navActions.querySelector(".nova-theme-nav-host")) {
                const host = document.createElement("div");
                host.className = "nova-theme-nav-host inline-flex items-center";
                navActions.prepend(host);
                window.ReactDOM.createRoot(host).render(h(ThemeSwitcherApp));
            }
        };

        // Mount 2: Mobile App Bottom Shell across every page
        if (!document.querySelector(".nova-mobile-shell-host")) {
            const shellHost = document.createElement("div");
            shellHost.className = "nova-mobile-shell-host";
            document.body.appendChild(shellHost);
            window.ReactDOM.createRoot(shellHost).render(h(MobileAppShell));
        }

        // Mount 3: Animated Hero Particle Canvas + React Spotlight Showcase
        const heroArea = document.querySelector(".hero-area");
        const heroImage = document.querySelector(".hero-image");
        if (heroArea) initHeroCanvas(heroArea);

        const mountHeroShowcase = (products) => {
            if (!heroImage || heroImage.querySelector(".nova-hero-react")) return;
            heroImage.innerHTML = "";
            const mount = document.createElement("div");
            mount.style.width = "100%";
            mount.style.display = "flex";
            mount.style.justifyContent = "center";
            heroImage.appendChild(mount);
            window.ReactDOM.createRoot(mount).render(h(HeroShowcaseApp, { products }));
        };

        // Wait briefly for nav-actions (injected by script.js) and products
        setTimeout(mountThemeNav, 0);
        window.addEventListener("novatech:products-ready", (e) => {
            mountThemeNav();
            if (e.detail?.products) mountHeroShowcase(e.detail.products);
        });
        if (Array.isArray(window.__NOVATECH_PRODUCTS__)) {
            mountHeroShowcase(window.__NOVATECH_PRODUCTS__);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bootReactComponents);
    } else {
        bootReactComponents();
    }
})();
