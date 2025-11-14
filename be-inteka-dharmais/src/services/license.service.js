// services/license.service.js
const fs = require("fs").promises;
const path = require("path");

const {
  shortenAttributes,
  getHiddenLicensePath,
  encrypt,
  decrypt,
} = require("../tools/license");

async function saveLicense(serialCode) {
  const filePath = getHiddenLicensePath();
  const dir = path.dirname(filePath);

  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(filePath, serialCode, "utf8");

  return filePath;
}

async function loadLicense() {
  const filePath = getHiddenLicensePath();
  try {
    const encrypted = await fs.readFile(filePath, "utf8");

    if (!encrypted || encrypted.trim() === "") return null;
    const decrypted = decrypt(encrypted);
    return decrypted;
  } catch (err) {
    if (err.code === "ENOENT") return null;

    throw err;
  }
}

async function excitingFileLicense() {
  const filePath = getHiddenLicensePath();

  try {
    await fs.access(filePath);
    console.log("✅ File lisensi ditemukan");
    return true;
  } catch (err) {
    console.log("❌ File lisensi tidak ditemukan");
    return false;
  }
}

module.exports = {
  collectSystemAttributes,
  saveLicense,
  loadLicense,
  excitingFileLicense,
  generateFileLicense,
};
