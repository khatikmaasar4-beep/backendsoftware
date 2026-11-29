// backend/utils/storage.js
// CommonJS JSON storage utility for AttendEase backend

const fs = require('fs');
const path = require('path');

// Resolve to the backend/data directory (relative to project root)
// Resolve data directory; allow override with DATA_DIR (Render persistence)
const dataDir = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.resolve(__dirname, '../data');

// Ensure the data directory exists – create it lazily if missing
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

/**
 * readJSON – read and parse a JSON file from backend/data.
 * Returns an empty array if the file does not exist, is empty, or contains invalid JSON.
 * @param {string} filename - e.g., 'users.json'
 * @returns {any} Parsed JSON (usually an array/object)
 */
function readJSON(filename) {
  const filePath = path.join(dataDir, filename);
  if (!fs.existsSync(filePath)) {
    // File missing – start with empty array
    return [];
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf-8').trim();
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.error(`⚠️  Failed to parse ${filename}:`, err.message);
    return [];
  }
}

/**
 * writeJSON – write data to a JSON file in backend/data.
 * Creates the file if it does not exist.
 * @param {string} filename - e.g., 'users.json'
 * @param {any} data - Data to be stringified and saved.
 */
function writeJSON(filename, data) {
  const filePath = path.join(dataDir, filename);
  try {
    const json = JSON.stringify(data, null, 2);
    fs.writeFileSync(filePath, json, 'utf-8');
  } catch (err) {
    console.error(`❌ Failed to write ${filename}:`, err.message);
    throw err;
  }
}

module.exports = { readJSON, writeJSON };
