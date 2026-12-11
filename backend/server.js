const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const { readJson, writeJson } = require("./store");

// Load .env variables locally if not already defined
const ENV_PATH = path.join(__dirname, "..", ".env");
if (fs.existsSync(ENV_PATH)) {
    const rawEnv = fs.readFileSync(ENV_PATH, "utf8");
    rawEnv.split(/\r?\n/).forEach((line) => {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) return;
        const eq = trimmed.indexOf("=");
        if (eq <= 0) return;
        const k = trimmed.slice(0, eq).trim();
        const v = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
        if (k && !(k in process.env)) process.env[k] = v;
    });
}

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const ADMIN_KEY = process.env.ADMIN_KEY || "novatech123";
const ROOT_DIR = path.join(__dirname, "..");
const FRONTEND_DIR = path.join(ROOT_DIR, "frontend");

app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Static assets
app.use("/css", express.static(path.join(ROOT_DIR, "css")));
app.use("/js", express.static(path.join(ROOT_DIR, "js")));
app.use("/images", express.static(path.join(ROOT_DIR, "images")));
app.use("/data", express.static(path.join(ROOT_DIR, "data")));
app.use("/frontend", express.static(FRONTEND_DIR));
app.use(express.static(FRONTEND_DIR));

app.get("/sitemap.xml", (req, res) => res.sendFile(path.join(ROOT_DIR, "sitemap.xml")));
app.get("/robots.txt", (req, res) => res.sendFile(path.join(ROOT_DIR, "robots.txt")));

function isValidEmail(email) {
    return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function requireAdmin(req, res, next) {
    const key = req.headers["x-admin-key"] || req.query.key;
    if (key !== ADMIN_KEY) {
        return res.status(401).json({ error: "Unauthorized: Invalid admin key." });
    }
    next();
}

// ------------------------------------------
// Health & Test Routes
// ------------------------------------------
app.get("/api/health", (req, res) => {
    res.json({ ok: true, service: "NOVATECH API", timestamp: new Date().toISOString() });
});

app.get("/api/test", (req, res) => {
    res.json({ message: "NOVATECH Backend Connected!" });
});

// ------------------------------------------
// Products API
// ------------------------------------------
app.get("/api/products", (req, res) => {
    let products = readJson("products.json", []);
    const { category, brand, search, minPrice, maxPrice, inStock, featured } = req.query;

    if (category) {
        const cat = String(category).toLowerCase();
        products = products.filter((p) => p.category.toLowerCase() === cat);
    }
    if (brand) {
        const br = String(brand).toLowerCase();
        products = products.filter((p) => p.brand.toLowerCase() === br);
    }
    if (search) {
        const q = String(search).trim().toLowerCase();
        products = products.filter((p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            (p.description || "").toLowerCase().includes(q)
        );
    }
    if (minPrice !== undefined && minPrice !== "") {
        products = products.filter((p) => Number(p.price) >= Number(minPrice));
    }
    if (maxPrice !== undefined && maxPrice !== "") {
        products = products.filter((p) => Number(p.price) <= Number(maxPrice));
    }
    if (inStock === "true" || inStock === "false") {
        const want = inStock === "true";
        products = products.filter((p) => Boolean(p.inStock) === want);
    }
    if (featured === "true") {
        products = products.filter((p) => Boolean(p.featured));
    }

    res.json(products);
});

app.get("/api/products/:id", (req, res) => {
    const products = readJson("products.json", []);
    const product = products.find((p) => p.id === req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found." });
    res.json(product);
});

app.post("/api/products", requireAdmin, (req, res) => {
    const { name, price, category, brand, image, description, uses, specs, inStock, featured } = req.body || {};
    if (!name || !price || Number(price) <= 0 || !category || !brand) {
        return res.status(400).json({ error: "Name, valid price, category, and brand are required." });
    }

    const products = readJson("products.json", []);
    const newProduct = {
        id: `nt-${Date.now().toString().slice(-4)}`,
        name: String(name).trim(),
        price: Number(price),
        category: String(category).trim().toLowerCase(),
        brand: String(brand).trim().toLowerCase(),
        inStock: inStock !== false,
        featured: Boolean(featured),
        image: image && String(image).startsWith("/") ? String(image).trim() : "/images/laptop.jpg",
        description: String(description || "High-quality tech product from NOVATECH.").trim(),
        uses: Array.isArray(uses) && uses.length > 0 ? uses : ["Daily Productivity", "Home & Office Setup"],
        specs: Array.isArray(specs) && specs.length > 0 ? specs : ["Genuine Product", "NOVATECH Warranty"]
    };

    products.push(newProduct);
    writeJson("products.json", products);
    res.status(201).json(newProduct);
});

app.patch("/api/products/:id", requireAdmin, (req, res) => {
    const products = readJson("products.json", []);
    const idx = products.findIndex((p) => p.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: "Product not found." });

    const { price, inStock, featured } = req.body || {};
    if (price !== undefined && Number(price) > 0) products[idx].price = Number(price);
    if (inStock !== undefined) products[idx].inStock = Boolean(inStock);
    if (featured !== undefined) products[idx].featured = Boolean(featured);

    writeJson("products.json", products);
    res.json(products[idx]);
});

app.delete("/api/products/:id", requireAdmin, (req, res) => {
    const products = readJson("products.json", []);
    const next = products.filter((p) => p.id !== req.params.id);
    if (next.length === products.length) {
        return res.status(404).json({ error: "Product not found." });
    }
    writeJson("products.json", next);
    res.json({ ok: true });
});

// ------------------------------------------
// Orders API (Server-side totals validation)
// ------------------------------------------
app.get("/api/orders", (req, res) => {
    const orders = readJson("orders.json", []);
    res.json(orders);
});

app.post("/api/orders", (req, res) => {
    const { fullName, phone, email, address, payment, items, promoCode } = req.body || {};

    if (!fullName || !phone || String(phone).trim().length < 7 || !isValidEmail(email) || !address) {
        return res.status(400).json({ error: "Please provide valid full name, phone, email, and address." });
    }
    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: "Order must include at least one item." });
    }

    const catalog = readJson("products.json", []);
    const catalogByName = new Map(catalog.map((p) => [p.name.toLowerCase(), p]));

    const verifiedItems = [];
    let subtotal = 0;
    for (const rawItem of items) {
        const qty = Math.max(1, Math.floor(Number(rawItem.qty) || 1));
        const matched = catalogByName.get(String(rawItem.name || "").trim().toLowerCase());
        const unitPrice = matched ? Number(matched.price) : Number(rawItem.price) || 0;
        if (!rawItem.name || unitPrice <= 0) {
            return res.status(400).json({ error: `Invalid order item: ${rawItem.name || "unknown"}` });
        }
        subtotal += unitPrice * qty;
        verifiedItems.push({
            id: matched?.id || null,
            name: matched ? matched.name : String(rawItem.name).trim(),
            price: unitPrice,
            qty,
            image: matched?.image || rawItem.image || ""
        });
    }

    const cleanPromo = String(promoCode || "").trim().toUpperCase();
    const discount = cleanPromo === "NOVA10" ? Math.round(subtotal * 0.1) : 0;
    const afterDiscount = subtotal - discount;
    const delivery = afterDiscount >= 20000 ? 0 : 250;
    const total = afterDiscount + delivery;

    const orders = readJson("orders.json", []);
    const orderId = "NT-" + Math.floor(1000 + Math.random() * 9000);
    const newOrder = {
        orderId,
        fullName: String(fullName).trim(),
        phone: String(phone).trim(),
        email: String(email).trim(),
        address: String(address).trim(),
        payment: String(payment || "Cash on Delivery (COD)").trim(),
        promoCode: discount > 0 ? "NOVA10" : "",
        subtotal,
        discount,
        delivery,
        total,
        status: "Confirmed",
        items: verifiedItems,
        date: new Date().toISOString()
    };

    orders.push(newOrder);
    writeJson("orders.json", orders);
    res.status(201).json(newOrder);
});

app.patch("/api/orders/:orderId", requireAdmin, (req, res) => {
    const orders = readJson("orders.json", []);
    const idx = orders.findIndex((o) => o.orderId === req.params.orderId);
    if (idx === -1) return res.status(404).json({ error: "Order not found." });

    const allowed = new Set(["Confirmed", "Processing", "Shipped", "Delivered", "Cancelled"]);
    const nextStatus = String(req.body?.status || "");
    if (!allowed.has(nextStatus)) {
        return res.status(400).json({ error: "Invalid order status." });
    }
    orders[idx].status = nextStatus;
    writeJson("orders.json", orders);
    res.json(orders[idx]);
});

// ------------------------------------------
// Reviews API
// ------------------------------------------
app.get("/api/reviews", (req, res) => {
    const reviews = readJson("reviews.json", []);
    res.json(reviews);
});

app.post("/api/reviews", (req, res) => {
    const { name, product, stars, comment } = req.body || {};
    if (!name || !product || !comment) {
        return res.status(400).json({ error: "Name, product, and comment are required." });
    }
    const cleanStars = Math.min(5, Math.max(1, Math.round(Number(stars) || 5)));
    const reviews = readJson("reviews.json", []);
    const newReview = {
        id: `rev-${Date.now()}`,
        name: String(name).trim(),
        product: String(product).trim(),
        stars: cleanStars,
        comment: String(comment).trim(),
        date: new Date().toISOString()
    };
    reviews.push(newReview);
    writeJson("reviews.json", reviews);
    res.status(201).json(newReview);
});

// ------------------------------------------
// Contact API
// ------------------------------------------
app.get("/api/contact", requireAdmin, (req, res) => {
    const messages = readJson("contacts.json", []);
    res.json(messages);
});

app.post("/api/contact", (req, res) => {
    const { name, email, subject, message } = req.body || {};
    if (!name || !isValidEmail(email) || !subject || !message) {
        return res.status(400).json({ error: "Please fill in all fields with a valid email." });
    }
    const messages = readJson("contacts.json", []);
    const entry = {
        id: `msg-${Date.now()}`,
        name: String(name).trim(),
        email: String(email).trim(),
        subject: String(subject).trim(),
        message: String(message).trim(),
        date: new Date().toISOString()
    };
    messages.push(entry);
    writeJson("contacts.json", messages);
    res.status(201).json({ ok: true, message: "Message received!", entry });
});

// ------------------------------------------
// Newsletter Subscribe API
// ------------------------------------------
app.get("/api/subscribers", requireAdmin, (req, res) => {
    const subs = readJson("subscribers.json", []);
    res.json(subs);
});

app.post("/api/subscribe", (req, res) => {
    const email = String(req.body?.email || "").trim().toLowerCase();
    if (!isValidEmail(email)) {
        return res.status(400).json({ error: "Please enter a valid email address." });
    }

    const subs = readJson("subscribers.json", []);
    if (subs.some((s) => s.email === email)) {
        return res.status(200).json({ ok: true, alreadySubscribed: true, message: "You are already subscribed!" });
    }

    const entry = { email, date: new Date().toISOString() };
    subs.push(entry);
    writeJson("subscribers.json", subs);
    res.status(201).json({ ok: true, message: "Subscribed to NOVATECH newsletter!", entry });
});

// ------------------------------------------
// Admin Summary API
// ------------------------------------------
app.get("/api/admin/summary", requireAdmin, (req, res) => {
    const products = readJson("products.json", []);
    const orders = readJson("orders.json", []);
    const contacts = readJson("contacts.json", []);
    const subscribers = readJson("subscribers.json", []);
    const revenue = orders
        .filter((o) => o.status !== "Cancelled")
        .reduce((sum, o) => sum + Number(o.total || 0), 0);

    res.json({
        productsCount: products.length,
        ordersCount: orders.length,
        revenue,
        messagesCount: contacts.length,
        subscribersCount: subscribers.length
    });
});

// ------------------------------------------
// Chatbot AI Proxy (Uses .env GEMINI_API_KEY / OPENAI_API_KEY)
// ------------------------------------------
const GEMINI_MODELS = [
    "gemini-3-flash-preview",
    "gemini-flash-lite-latest",
    "gemini-flash-latest",
    "gemini-2.5-flash-lite"
];

app.post("/api/chat", async (req, res) => {
    const message = String(req.body?.message || "").trim();
    const history = Array.isArray(req.body?.history) ? req.body.history.slice(-8) : [];
    if (!message) {
        return res.status(400).json({ error: "Message is required." });
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;
    if (!geminiKey && !openaiKey) {
        return res.json({ ok: false, fallback: true });
    }

    const products = readJson("products.json", []);
    const catalogSummary = products
        .map((p) => {
            const mrp = p.originalPrice ? ` (MRP Rs. ${p.originalPrice})` : "";
            const badge = p.badge ? ` [${p.badge}]` : "";
            const war = p.warranty ? ` | ${p.warranty}` : "";
            return `- [${p.id}] ${p.name}${badge} (${p.brand.toUpperCase()} ${p.category}, Rs. ${p.price}${mrp}, ${p.inStock === false ? "Out of stock" : "In stock"}, Rating ${p.rating || 4.8}/5${war}): ${(p.specs || []).join(", ")} | Best for: ${(p.uses || []).slice(0, 2).join(", ")}`;
        })
        .join("\n");

    const systemPrompt = [
        "You are NOVA Assistant, an intelligent, warm, concise AI tech advisor for NOVATECH (Pakistani tech hardware store in Karachi; phone +92339847237; email hasnainaqadir629@gmail.com; promo code NOVA10 for 10% off; free delivery Rs. 20,000+ else Rs. 250; COD, Easypaisa/JazzCash, Bank Transfer).",
        "Answer ANY question — laptops/PCs, custom setup builds, side-by-side comparisons, coding, math, science, or general knowledge — clearly and accurately in 2 to 6 crisp lines (plain text, NO markdown **bold** or tables). Match Roman Urdu or English naturally.",
        "When recommending store items, mention exact product names from the catalog below, explain why they fit the user's use-case, include exact PKR prices + NOVA10 (10% off) price when helpful, and note warranty:\n" + catalogSummary
    ].join("\n\n");

    const findMentionedProducts = (replyText) => {
        const low = replyText.toLowerCase();
        return products.filter((p) => low.includes(p.id.toLowerCase()) || low.includes(p.name.toLowerCase())).slice(0, 3);
    };

    const buildSuggestions = (replyProducts) => {
        if (replyProducts.length >= 2) return ["Compare these two", "Calculate NOVA10 total", "Delivery & warranty"];
        if (replyProducts.length === 1) return [`${replyProducts[0].name} warranty & specs`, "Apply NOVA10 discount", "Show similar items"];
        return ["Best laptops", "Build gaming PC setup", "Promo code NOVA10"];
    };

    try {
        if (geminiKey) {
            const contents = [];
            history.forEach((h) => {
                if (!h || !h.text) return;
                const role = h.role === "user" ? "user" : "model";
                if (contents.length === 0 && role !== "user") return;
                if (contents.length > 0 && contents[contents.length - 1].role === role) return;
                contents.push({ role, parts: [{ text: String(h.text).slice(0, 800) }] });
            });
            if (contents.length > 0 && contents[contents.length - 1].role === "user") {
                contents.pop();
            }
            contents.push({ role: "user", parts: [{ text: message }] });

            for (const model of GEMINI_MODELS) {
                try {
                    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(geminiKey)}`;
                    const apiRes = await fetch(url, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            systemInstruction: { parts: [{ text: systemPrompt }] },
                            contents,
                            generationConfig: { temperature: 0.7, maxOutputTokens: 1024 }
                        }),
                        signal: AbortSignal.timeout(12000)
                    });
                    if (!apiRes.ok) continue;
                    const data = await apiRes.json();
                    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
                    if (text) {
                        const cleanText = text.replace(/\*\*/g, "");
                        const mentioned = findMentionedProducts(cleanText);
                        return res.json({ ok: true, model, reply: cleanText, products: mentioned, suggestions: buildSuggestions(mentioned) });
                    }
                } catch {
                    // Try next model
                }
            }
        } else if (openaiKey) {
            const messages = [{ role: "system", content: systemPrompt }];
            history.forEach((h) => {
                if (h && h.text) messages.push({ role: h.role === "user" ? "user" : "assistant", content: String(h.text).slice(0, 800) });
            });
            messages.push({ role: "user", content: message });

            const apiRes = await fetch("https://api.openai.com/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${openaiKey}`
                },
                body: JSON.stringify({ model: "gpt-4o-mini", messages, max_tokens: 450 }),
                signal: AbortSignal.timeout(12000)
            });
            if (apiRes.ok) {
                const data = await apiRes.json();
                const text = data?.choices?.[0]?.message?.content?.trim();
                if (text) {
                    const cleanText = text.replace(/\*\*/g, "");
                    const mentioned = findMentionedProducts(cleanText);
                    return res.json({ ok: true, reply: cleanText, products: mentioned, suggestions: buildSuggestions(mentioned) });
                }
            }
        }
    } catch {
        // Fall through to client knowledge engine
    }

    res.json({ ok: false, fallback: true });
});

// Unknown API routes -> 404 JSON
app.use("/api", (req, res) => {
    res.status(404).json({ error: "API route not found." });
});

// Root route -> index.html
app.get("/", (req, res) => {
    res.sendFile(path.join(FRONTEND_DIR, "index.html"));
});

// Any unknown page route -> 404.html
app.use((req, res) => {
    res.status(404).sendFile(path.join(FRONTEND_DIR, "404.html"));
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`NOVATECH server running at http://localhost:${PORT}`);
    });
}

module.exports = app;
