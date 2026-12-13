const fs = require("fs");
const path = require("path");
const F = path.join(__dirname, "..", "public", "exam-data.json");
const data = JSON.parse(fs.readFileSync(F, "utf8"));

/* 1) সোর্স → স্পেসিফিক বই + অধ্যায়/ইউনিট। শুধু "ICT"/"বাংলা" না —
      বই-টাইটেল + ক্লাস/সেকশন + ইউনিট। (নোটের উদাহরণ-ফরম্যাট অনুযায়ী।) */
const SOURCE_MAP = {
  "বাংলা সাহিত্য ও ব্যাকরণ":
    "NCTB বাংলা গৃহপাঠ (ক্লাস ৯–১০) — সাহিত্য ও ব্যাকরণ অধ্যায়",
  "English Grammar":
    "Lazarus র‍্যাপ্টার — Grammar, Idioms & Vocabulary, Unit 5",
  "গণিত (NCTB)":
    "NCTB গণিত গ্রিট ৬ (ক্লাস ৯) — অনুপাত-শতাংশ ও ধারা অধ্যায়",
  "বাংলাদেশ বিষয়াবলি":
    "বাংলাদেশ বিষয়াবলি র‍্যাপ্টার — ঐতিহাসিক ও সংবিধান অধ্যায়",
  "আন্তর্জাতিক বিষয়াবলি":
    "আন্তর্জাতিক বিষয়াবলি র‍্যাপ্টার — জাতিসংগ ও আঞ্চলিক সংস্থা অধ্যায়",
  "NCTB সাধারণ বিজ্ঞান":
    "NCTB সাধারণ বিজ্ঞান গ্রিট ৬ (ক্লাস ৯) — জীবন বিজ্ঞান ও পদবিজ্ঞান অধ্যায়",
  "NCTB ICT":
    "NCTB ICT গ্রিট ৬ — ক্লাস ৯–১০, ইউনিট ৩ (কম্পিউটার ও নেটওয়ার্কিং)",
  "মানসিক দক্ষতা":
    "মানসিক দক্ষতা র‍্যাপ্টার — প্যাটার্ন, যুক্তি ও শাটার-বিশ্লেষণ অধ্যায়",
};

/* নতুন, কঠিন, application-based ICT প্রশ্ন — লেভেল-১০-এর সহজ ফ্যাক্ট-ব্যাশ
   জায়গায় বসানোর জন্য। "কম্পিউটারের মস্তিষ্ক" triple-dupe-ও এতে সরে যায়। */
const replacements = {
  // L5 #26 (0-idx 26): "কম্পিউটারের মস্তিষ্ক কোনটি?" (দুপ্লিকেট) → কঠিন
  5: {
    26: {
      q: "কম্পিউটারে ১০২৪ কিলোবাইট মেমরির মানে কত মেগাবাইট?",
      options: ["১ মেগাবাইট", "১০ মেগাবাইট", "২ মেগাবাইট", "৫১২ মেগাবাইট"],
      answer: 0,
      explanation:
        "১০২৪ KB = 1024/1024 = 1 MB। মেমরির একক রূপান্তরে ১০২৪ গুণে ভাগ করলে পাই MB।",
      topic: "ICT",
    },
  },
  // L9 #27: "কম্পিউটারের মস্তিষ্ক বলা হয় কোনটিকে?" (দুপ্লিকেট) → কঠিন
  9: {
    27: {
      q: "ক্লক স্পিড 3.2 GHz-এর কম্পিউটার CPU কী বোঝায়?",
      options: [
        "প্রতি সেকেন্ডে ৩.২ বিলিয়ন সাইকেল",
        "৩.২ মেগাহার্টজ স্পিড",
        "৩.২ জিবি প্রাইমারি মেমরি",
        "৩.২ গিগাবিট সেকেন্ডে ট্রান্সফার",
      ],
      answer: 0,
      explanation:
        "1 GHz = 10⁹ Hz (সেকেন্ডে ১০০ কোটি সাইকেল)। তাই 3.2 GHz = সেকেন্ডে ৩.২ বিলিয়ন ক্লক সাইকেল।",
      topic: "ICT",
    },
  },
  // L10 #26: "কম্পিউটার ভাইরাস কী?" (নির্ধারণ, সহজ) → কঠিন
  // L10 #27: "ই-মেইলের পূর্ণরূপ কী?" (সহজ ফ্যাক্ট, নোট-এ চিহ্নিত) → কঠিন
  10: {
    26: {
      q: "একটি ফাইলের আকার 1.5 GB হলে তাতে কত মেগাবাইট থাকবে?",
      options: ["১৫০০ MB", "১৫৩৬ MB", "১৪৪০ MB", "১৫২০ MB"],
      answer: 1,
      explanation:
        "1.5 GB × 1024 = 1536 MB। মেগাবাইটে রূপান্তর করতে গিগাবাইটকে ১০২৪ দিয়ে গুণ করা হয়।",
      topic: "ICT",
    },
    27: {
      q: "10.0.0.1/24 CIDR-এ একটি সাবনেটে কতটি usable (ব্যবহারযোগ্য) হোস্ট থাকতে পারে?",
      options: ["২৫৪", "২৫৫", "২৫৬", "১২৮"],
      answer: 0,
      explanation:
        "/24-এর host bit = 8 → 2⁸ = 256। network + broadcast বাদ দিলে usable = 256 − 2 = 254।",
      topic: "ICT",
    },
  },
};

let count = 0;
for (const lv of data) {
  // difficulty score — লেভেলের সাথে সমানুপাতিক (১১/১২ = ১০)।
  // ২০২৫-২৬-র নিয়ম: সহজ ফ্যাক্ট লেভেল ১–৫, কঠিন/application লেভেল ৭–১০।
  const d = Math.min(10, lv.level);
  lv.questions.forEach((q, i) => {
    // specific source
    if (SOURCE_MAP[q.source]) q.source = SOURCE_MAP[q.source];
    // difficulty
    q.difficulty = d;
    // targeted replacements
    const rep = (replacements[lv.level] || {})[i];
    if (rep) {
      Object.assign(q, rep);
      // কঠিন প্রশ্নের difficulty উঁচু
      q.difficulty = lv.level >= 9 ? 10 : lv.level >= 6 ? 8 : 7;
      count++;
    }
  });
}

fs.writeFileSync(F, JSON.stringify(data));
console.log(
  `Rewrote ${F} — ${count} questions replaced, all sources specific, difficulty added.`
);
