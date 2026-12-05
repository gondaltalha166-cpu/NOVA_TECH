// ==========================================
// NOVATECH - React 18 + Tailwind CSS Interactive Layer
// Live Themes, Particle Canvas & Cinematic Hero Video Slider
// ==========================================
(function () {
    "use strict";

    const THEME_STORAGE_KEY = "novatech_theme";

    const NOVA_THEMES = [
        {
            id: "cyber-cyan",
            name: "Cyber Cyan",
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
                "--nova-nav-bg": "rgba(255, 255, 255, 0.94)"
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

    applyNovaTheme(getSavedThemeId());

    // Cleanly unregister any previously installed Service Worker
    if ("serviceWorker" in navigator) {
        navigator.serviceWorker.getRegistrations().then((regs) => {
            regs.forEach((r) => r.unregister());
        }).catch(() => {});
    }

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
        const count = window.innerWidth < 768 ? 24 : 46;
        const nodes = [];

        function resize() {
            width = heroArea.clientWidth || window.innerWidth;
            height = heroArea.clientHeight || 540;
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
                    y: Math.random() * (height || 540),
                    vx: (Math.random() - 0.5) * 0.55,
                    vy: (Math.random() - 0.5) * 0.55,
                    r: 1.5 + Math.random() * 2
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

                const dxp = pointer.x - n.x;
                const dyp = pointer.y - n.y;
                const distP = Math.hypot(dxp, dyp);
                if (distP > 0 && distP < 160) {
                    n.x += dxp * 0.008;
                    n.y += dyp * 0.008;
                }

                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${accentRgb}, 0.68)`;
                ctx.fill();

                for (let j = i + 1; j < nodes.length; j++) {
                    const m = nodes[j];
                    const dist = Math.hypot(n.x - m.x, n.y - m.y);
                    if (dist < 135) {
                        ctx.beginPath();
                        ctx.moveTo(n.x, n.y);
                        ctx.lineTo(m.x, m.y);
                        ctx.strokeStyle = `rgba(${accentRgb}, ${(1 - dist / 135) * 0.25})`;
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
        const { createElement: h, useState, useEffect, useMemo } = window.React;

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

        // 2. React + Tailwind Cinematic Video-Reel Hero Slider
        function HeroVideoSlider({ products }) {
            const slides = useMemo(() => {
                const list = Array.isArray(products) && products.length > 0 ? products : [];
                const pick = (id, fallbackName, tag, motionClass) => {
                    const found = list.find((p) => p.id === id) || list[0];
                    if (!found) return null;
                    return {
                        product: found,
                        tag,
                        motionClass
                    };
                };
                return [
                    pick("nt-101", "RTX Gaming Laptop", "SHOWREEL 01 · ESPORTS & 4K", "nova-reel-pan-a"),
                    pick("nt-104", "Pro Gaming Desktop PC", "SHOWREEL 02 · CUSTOM BUILD", "nova-reel-pan-b"),
                    pick("nt-114", "4K HDR Gaming Monitor", "SHOWREEL 03 · 144HZ VISUALS", "nova-reel-pan-a"),
                    pick("nt-107", "Studio Pro Headset", "SHOWREEL 04 · SPATIAL AUDIO", "nova-reel-pan-b")
                ].filter(Boolean);
            }, [products]);

            const [idx, setIdx] = useState(0);
            const [playing, setPlaying] = useState(true);
            const [progress, setProgress] = useState(0);

            const DURATION_MS = 5000;

            useEffect(() => {
                if (!playing || slides.length <= 1) return;
                let start = performance.now();
                let raf = 0;

                const tick = (now) => {
                    const elapsed = now - start;
                    const pct = Math.min(100, (elapsed / DURATION_MS) * 100);
                    setProgress(pct);
                    if (elapsed >= DURATION_MS) {
                        setIdx((prev) => (prev + 1) % slides.length);
                        return;
                    }
                    raf = requestAnimationFrame(tick);
                };
                raf = requestAnimationFrame(tick);
                return () => cancelAnimationFrame(raf);
            }, [idx, playing, slides.length]);

            if (slides.length === 0) return null;

            const currentSlide = slides[idx];
            const current = currentSlide.product;
            const resolve = typeof window.resolveAsset === "function" ? window.resolveAsset : (s) => s;
            const imgSrc = resolve(current.image);

            const goSlide = (nextIdx) => {
                setIdx((nextIdx + slides.length) % slides.length);
                setProgress(0);
            };

            return h(
                "div",
                {
                    className: "nova-video-slider w-full max-w-[580px] rounded-3xl p-3 sm:p-4 border backdrop-blur-xl relative overflow-hidden",
                    style: {
                        background: "linear-gradient(155deg, rgba(var(--nova-accent-rgb), 0.16), rgba(16, 24, 39, 0.84))",
                        borderColor: "rgba(var(--nova-accent-rgb), 0.48)",
                        boxShadow: "0 24px 64px rgba(0, 0, 0, 0.55), 0 0 42px rgba(var(--nova-accent-rgb), 0.22)"
                    }
                },
                // Video Player Top Control Strip
                h(
                    "div",
                    { className: "flex items-center justify-between gap-2 mb-2.5" },
                    h(
                        "div",
                        {
                            className: "inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider border",
                            style: {
                                color: "var(--nova-accent)",
                                borderColor: "rgba(var(--nova-accent-rgb), 0.45)",
                                backgroundColor: "rgba(8, 13, 24, 0.7)"
                            }
                        },
                        h("span", {
                            className: `w-2 h-2 rounded-full ${playing ? "animate-ping" : ""}`,
                            style: { backgroundColor: playing ? "#EF4444" : "var(--nova-accent)" }
                        }),
                        currentSlide.tag
                    ),
                    h(
                        "div",
                        { className: "flex items-center gap-1.5" },
                        h(
                            "button",
                            {
                                type: "button",
                                title: playing ? "Pause Reel" : "Play Reel",
                                onClick: () => setPlaying((p) => !p),
                                className: "w-8 h-8 rounded-full border flex items-center justify-center text-xs cursor-pointer transition-all hover:scale-105",
                                style: {
                                    backgroundColor: "rgba(8, 13, 24, 0.78)",
                                    borderColor: "rgba(var(--nova-accent-rgb), 0.4)",
                                    color: "var(--nova-accent)"
                                }
                            },
                            h("i", { className: `fa-solid ${playing ? "fa-pause" : "fa-play"}` })
                        ),
                        h(
                            "button",
                            {
                                type: "button",
                                title: "Previous Slide",
                                onClick: () => goSlide(idx - 1),
                                className: "w-8 h-8 rounded-full border flex items-center justify-center text-xs cursor-pointer transition-all hover:scale-105",
                                style: {
                                    backgroundColor: "rgba(8, 13, 24, 0.78)",
                                    borderColor: "rgba(var(--nova-accent-rgb), 0.4)",
                                    color: "#FFFFFF"
                                }
                            },
                            h("i", { className: "fa-solid fa-chevron-left" })
                        ),
                        h(
                            "button",
                            {
                                type: "button",
                                title: "Next Slide",
                                onClick: () => goSlide(idx + 1),
                                className: "w-8 h-8 rounded-full border flex items-center justify-center text-xs cursor-pointer transition-all hover:scale-105",
                                style: {
                                    backgroundColor: "rgba(8, 13, 24, 0.78)",
                                    borderColor: "rgba(var(--nova-accent-rgb), 0.4)",
                                    color: "#FFFFFF"
                                }
                            },
                            h("i", { className: "fa-solid fa-chevron-right" })
                        )
                    )
                ),
                // Video Stage Frame (Continuous Motion Showreel + Optional HTML5 Video + Hologram Scan)
                h(
                    "div",
                    {
                        className: "nova-reel-stage relative overflow-hidden rounded-2xl border cursor-pointer",
                        style: {
                            height: "clamp(230px, 32vw, 310px)",
                            borderColor: "rgba(var(--nova-accent-rgb), 0.35)",
                            backgroundColor: "#050912"
                        },
                        onClick: () => window.dispatchEvent(new CustomEvent("novatech:quick-view", { detail: { ...current, fromHome: true } }))
                    },
                    currentSlide.product.videoUrl
                        ? h("video", {
                              key: currentSlide.product.videoUrl,
                              src: currentSlide.product.videoUrl,
                              poster: imgSrc,
                              autoPlay: true,
                              muted: true,
                              loop: true,
                              playsInline: true,
                              className: "w-full h-full object-cover"
                          })
                        : h("img", {
                              key: `${current.id}-${idx}`,
                              src: imgSrc,
                              alt: current.name,
                              className: `w-full h-full object-cover ${playing ? currentSlide.motionClass : ""}`
                          }),
                    // Animated cinema light sweep & dark legibility gradient
                    h("div", { className: `nova-reel-scanline ${playing ? "active" : ""}` }),
                    h("div", {
                        className: "absolute inset-0 pointer-events-none",
                        style: { background: "linear-gradient(180deg, rgba(8,13,24,0.12) 0%, rgba(8,13,24,0.18) 45%, rgba(8,13,24,0.92) 100%)" }
                    }),
                    // Live equalizer bars (top right)
                    h(
                        "div",
                        { className: `nova-reel-eq ${playing ? "playing" : ""} absolute top-3 right-3` },
                        h("span", null),
                        h("span", null),
                        h("span", null),
                        h("span", null)
                    ),
                    // Slide overlay info & CTA
                    h(
                        "div",
                        { className: "absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-3" },
                        h(
                            "div",
                            { className: "min-w-0" },
                            h(
                                "div",
                                { className: "flex flex-wrap gap-1 mb-1.5" },
                                (current.specs || []).slice(0, 3).map((s) =>
                                    h(
                                        "span",
                                        {
                                            key: s,
                                            className: "text-[10px] font-bold px-2 py-0.5 rounded-md border",
                                            style: {
                                                backgroundColor: "rgba(8, 13, 24, 0.72)",
                                                borderColor: "rgba(var(--nova-accent-rgb), 0.35)",
                                                color: "#E2E8F0"
                                            }
                                        },
                                        s
                                    )
                                )
                            ),
                            h("div", { className: "text-white font-extrabold text-lg sm:text-xl leading-tight truncate" }, current.name),
                            h("div", { className: "text-xs font-semibold", style: { color: "var(--nova-accent)" } }, `${current.brand.toUpperCase()} · Rs. ${Number(current.price).toLocaleString()}`)
                        ),
                        h(
                            "button",
                            {
                                type: "button",
                                onClick: (e) => {
                                    e.stopPropagation();
                                    if (typeof window.addToCartItem === "function") {
                                        window.addToCartItem({ name: current.name, price: current.price, image: imgSrc }, 1);
                                    }
                                },
                                className: "shrink-0 px-3.5 py-2 rounded-xl font-extrabold text-xs border-0 cursor-pointer transition-transform hover:scale-105",
                                style: {
                                    background: "linear-gradient(135deg, var(--nova-accent), var(--nova-accent-2))",
                                    color: "#080D18",
                                    boxShadow: "0 4px 16px rgba(var(--nova-accent-rgb), 0.35)"
                                }
                            },
                            h("i", { className: "fa-solid fa-cart-plus mr-1" }),
                            "Buy"
                        )
                    )
                ),
                // Video Seek Progress Track & Thumbnail Strip
                h(
                    "div",
                    { className: "mt-3" },
                    h(
                        "div",
                        {
                            className: "w-full h-1.5 rounded-full overflow-hidden mb-2.5",
                            style: { backgroundColor: "rgba(255, 255, 255, 0.12)" }
                        },
                        h("div", {
                            className: "h-full rounded-full",
                            style: {
                                width: `${progress}%`,
                                background: "linear-gradient(90deg, var(--nova-accent), var(--nova-accent-2))"
                            }
                        })
                    ),
                    h(
                        "div",
                        { className: "grid grid-cols-4 gap-2" },
                        slides.map((sl, i) => {
                            const active = i === idx;
                            return h(
                                "button",
                                {
                                    key: sl.product.id || i,
                                    type: "button",
                                    onClick: () => goSlide(i),
                                    className: "relative overflow-hidden rounded-xl border p-0.5 cursor-pointer transition-all duration-200",
                                    style: {
                                        height: "48px",
                                        backgroundColor: "#0B1324",
                                        borderColor: active ? "var(--nova-accent)" : "rgba(255, 255, 255, 0.14)",
                                        opacity: active ? 1 : 0.62,
                                        transform: active ? "translateY(-2px)" : "none"
                                    }
                                },
                                h("img", {
                                    src: resolve(sl.product.image),
                                    alt: sl.product.name,
                                    className: "w-full h-full object-cover rounded-[9px]"
                                }),
                                h("span", {
                                    className: "absolute bottom-0.5 right-1 text-[9px] font-black px-1 rounded",
                                    style: { backgroundColor: "rgba(8,13,24,0.8)", color: active ? "var(--nova-accent)" : "#CBD5E1" }
                                }, `0${i + 1}`)
                            );
                        })
                    )
                )
            );
        }

        // Mount Theme Switcher in Top Navbar (Desktop & Mobile)
        const mountThemeNav = () => {
            const navActions = document.querySelector(".nav-actions");
            if (navActions && !navActions.querySelector(".nova-theme-nav-host")) {
                const host = document.createElement("div");
                host.className = "nova-theme-nav-host inline-flex items-center";
                navActions.prepend(host);
                window.ReactDOM.createRoot(host).render(h(ThemeSwitcherApp));
            }
        };

        // Mount Particle Canvas + Cinematic Video Slider on Home Hero
        const heroArea = document.querySelector(".hero-area");
        const heroImage = document.querySelector(".hero-image");
        if (heroArea) initHeroCanvas(heroArea);

        const mountHeroSlider = (products) => {
            if (!heroImage || heroImage.querySelector(".nova-video-slider")) return;
            heroImage.innerHTML = "";
            const mount = document.createElement("div");
            mount.style.width = "100%";
            mount.style.display = "flex";
            mount.style.justifyContent = "center";
            heroImage.appendChild(mount);
            window.ReactDOM.createRoot(mount).render(h(HeroVideoSlider, { products }));
        };

        setTimeout(mountThemeNav, 0);
        window.addEventListener("novatech:products-ready", (e) => {
            mountThemeNav();
            if (e.detail?.products) mountHeroSlider(e.detail.products);
        });
        if (Array.isArray(window.__NOVATECH_PRODUCTS__)) {
            mountHeroSlider(window.__NOVATECH_PRODUCTS__);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bootReactComponents);
    } else {
        bootReactComponents();
    }
})();
