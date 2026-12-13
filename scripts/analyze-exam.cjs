const fs = require("fs");
const path = require("path");
const data = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "public", "exam-data.json"), "utf8")
);

const norm = (s) =>
  s
    .toLowerCase()
    .replace(/[‘’“”’‘]/g, "'")
    .replace(/[«»]/g, "")
    .replace(/[^a-z0-9ঀ-৿\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// 1) NEAR-DEDUPE across ALL levels (normalized text)
const byNorm = new Map();
for (const lv of data) {
  lv.questions.forEach((q, i) => {
    const key = norm(q.q);
    if (!byNorm.has(key)) byNorm.set(key, []);
    byNorm.get(key).push({ level: lv.level, i, topic: q.topic });
  });
}
const nearDupes = [...byNorm.entries()].filter(([, v]) => v.length > 1);
console.log("=== NEAR-DUPLICATE (normalized) QUESTIONS:", nearDupes.length, "===");
for (const [text, v] of nearDupes) {
  console.log(
    `[${v.map((x) => `L${x.level}#${x.i}`).join(", ")}] ${text.slice(0, 70)}`
  );
}

// 2) All source values + counts
const sourceCount = new Map();
for (const lv of data)
  for (const q of lv.questions) {
    const s = (q.source || "").trim();
    sourceCount.set(s, (sourceCount.get(s) || 0) + 1);
  }
console.log("\n=== ALL DISTINCT SOURCES ===");
[...sourceCount.entries()]
  .sort((a, b) => b[1] - a[1])
  .forEach(([s, c]) => console.log(`${c}x  "${s}"`));

// 3) Which topics each level uses
console.log("\n=== TOPICS PER LEVEL ===");
for (const lv of data) {
  const topics = [...new Set(lv.questions.map((q) => q.topic))];
  console.log(`L${lv.level}: ${topics.join(", ")}`);
}

// 4) ICT questions (the note's example: "ই-মেইলের পূর্ণরূপ", "কম্পিউটারের মস্তিষ্ক")
console.log("\n=== ICT-RELATED QUESTIONS BY LEVEL ===");
for (const lv of data) {
  lv.questions.forEach((q, i) => {
    if (/ই-?মেইল|ইমেইল|মস্তিষ্ক|cpu|RAM|ICQ|ICT|কম্পিউটার|ইন্টারনেট|সফটওয়্যার|হার্ডওয়্যার/i.test(q.q) || /ICT/i.test(q.topic)) {
      console.log(`L${lv.level}#${i} [${q.source}] ${q.q.slice(0, 55)}`);
    }
  });
}

// 5) Level 9-12 all questions (to spot easy factual ones)
console.log("\n=== LEVEL 9-12 ALL ===");
[9, 10, 11, 12].forEach((n) => {
  const lv = data.find((d) => d.level === n);
  console.log(`--- L${n} (${lv.questions.length}q) ---`);
  lv.questions.forEach((q, i) =>
    console.log(`${i + 1}. [${q.source}] ${q.q.slice(0, 60)}`)
  );
});
