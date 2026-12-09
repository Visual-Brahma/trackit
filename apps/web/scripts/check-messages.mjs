import fs from "node:fs";
import path from "node:path";

const messagesDir = path.resolve(process.cwd(), "messages");
const locales = ["en", "pt-BR"];

const readMessages = (locale) =>
  JSON.parse(
    fs.readFileSync(path.join(messagesDir, `${locale}.json`), "utf8"),
  );

const flatten = (value, prefix = "") => {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return { [prefix]: value };
  }

  return Object.entries(value).reduce((acc, [key, child]) => {
    const nextPrefix = prefix ? `${prefix}.${key}` : key;
    return { ...acc, ...flatten(child, nextPrefix) };
  }, {});
};

const reference = Object.keys(flatten(readMessages(locales[0])));
let failed = false;

for (const locale of locales.slice(1)) {
  const keys = Object.keys(flatten(readMessages(locale)));
  const missing = reference.filter((key) => !keys.includes(key));
  const extra = keys.filter((key) => !reference.includes(key));

  if (missing.length > 0 || extra.length > 0) {
    failed = true;
    console.error(`\n[${locale}]`);
    if (missing.length > 0) console.error(`  missing: ${missing.join(", ")}`);
    if (extra.length > 0) console.error(`  extra:   ${extra.join(", ")}`);
  }
}

if (failed) {
  process.exit(1);
}

console.log("Message keys are in parity.");
