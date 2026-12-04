const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "..", "data");

/**
 * Ensures the data directory and target JSON file exist, then returns parsed data.
 */
function readJson(filename, fallback = []) {
    const filePath = path.join(DATA_DIR, filename);
    try {
        if (!fs.existsSync(DATA_DIR)) {
            fs.mkdirSync(DATA_DIR, { recursive: true });
        }
        if (!fs.existsSync(filePath)) {
            fs.writeFileSync(filePath, JSON.stringify(fallback, null, 4), "utf8");
            return fallback;
        }
        const raw = fs.readFileSync(filePath, "utf8").trim();
        return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
        console.error(`Failed to read ${filename}:`, err.message);
        return fallback;
    }
}

/**
 * Writes JSON data cleanly to the target file inside data/.
 */
function writeJson(filename, data) {
    const filePath = path.join(DATA_DIR, filename);
    if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(data, null, 4), "utf8");
}

module.exports = { readJson, writeJson };
