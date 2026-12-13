const fs = require("fs");
const path = require("path");
const APP = path.join(__dirname, "..", "app");

// path -> { title, description }
const PAGES = {
  "jobs": {
    title: "চাকরির বিজ্ঞপ্তি | Student Tools",
    description: "বাংলাদেশের সর্বশেষ যাচাই করা চাকরির বিজ্ঞপ্তি — সরকারি ও বেসরকারি, ডেডলাইন আর আবেদন করার ধাপসহ। প্রতি সপ্তাহে সোমবার হালনাগাদ।",
  },
  "scholarships": {
    title: "স্কলারশিপ তালিকা | Student Tools",
    description: "দেশি ও বিদেশি স্কলারশিপের তালিকা — যোগ্যতা, আবেদনের সময়সীমা আর অফিসিয়াল লিংকসহ। বৃত্তি নিয়ে পড়তে চায় এমন শিক্ষার্থীদের জন্য।",
  },
  "scholarship-alerts": {
    title: "স্কলারশিপ অ্যালার্ট | Student Tools",
    description: "পছন্দসই স্কলারশিপের ডেডলাইন মিস করা যাবে না — মনে রাখিয়ে রাখো, শেষ হওয়ার আগে রিমাইন্ডার পাবে।",
  },
  "courses": {
    title: "ফ্রি অনলাইন কোর্স | Student Tools",
    description: "প্রোগ্রামিং, AI, ইংরেজি, ডিজিটাল মার্কেটিং — বিনামূল্যের অনলাইন কোর্সের তালিকা, সাইট আর লিংকসহ।",
  },
  "books": {
    title: "পাঠ্যবই ও সহায়ক বই | Student Tools",
    description: "NCTB-র পাঠ্যবই আর স্কুল/কলেজ/ইঞ্জিনিয়ারিং-এর সহায়ক বইয়ের তালিকা — ফ্রি PDF লিংকসহ।",
  },
  "routine": {
    title: "পরীক্ষার রুটিন | Student Tools",
    description: "SSC, HSC, ডিপ্লোমা ও বিশ্ববিদ্যালয়ের পরীক্ষার রুটিন দেখো — বোর্ড/প্রতিষ্ঠান বেছে এক নজরে সব বিষয়ের সময়সূচি।",
  },
  "search": {
    title: "খোঁজা | Student Tools",
    description: "চাকরি, স্কলারশিপ, কোর্স, বই, রুটিন — Student Tools-এর সব তথ্য এক জায়গায় খোঁজো।",
  },
  "cv-maker": {
    title: "CV Maker — নিজের CV বানাও | Student Tools",
    description: "ফ্রিতে নিজের CV বানাও, লাইভ প্রিভিউ দেখো, ডাউনলোড করো, আর এক ক্লিকে সেই CV দিয়ে জব খুঁজো। খসড়া নিজে থেকে সেভ হয়।",
  },
  "cv-analyzer": {
    title: "CV Analyzer | Student Tools",
    description: "নিজের CV চেক-আপ করো — কতটা সম্পূর্ণ, কোন অংশ দুর্বল, আর কী বদলালে জবের জন্য ভালো হবে।",
  },
  "job-exam": {
    title: "চাকরি পরীক্ষা প্রস্তুতি — ১২ লেভেল MCQ | Student Tools",
    description: "বিগত চাকরি পরীক্ষার গুরুত্বপূর্ণ বিষয় থেকে ১২ লেভেল, ৩৬০টি MCQ — প্রতিটির ব্যাখ্যা ও উৎসসহ। BCS, ব্যাংক, প্রাইমারি শিক্ষক ধাঁচে।",
  },
  "mock-test": {
    title: "মক টেস্ট | Student Tools",
    description: "সময়ের মধ্যে পুরো পরীক্ষা দিয়ে নিজেকে পরীক্ষা করো — স্কোর, বিষয়ভিত্তিক ফলাফল আর উত্তরপত্রসহ।",
  },
  "result": {
    title: "ফলাফল দেখো | Student Tools",
    description: "ডিপ্লোমা (BTEB), SSC/HSC (শিক্ষা বোর্ড) আর BSc (জাতীয় বিশ্ববিদ্যালয়) রেজাল্ট — রোল নম্বর দিয়ে চেক করো।",
  },
  "result/ssc-hsc": {
    title: "SSC ও HSC রেজাল্ট চেক | Student Tools",
    description: "শিক্ষা বোর্ডের SSC আর HSC রেজাল্ট — বোর্ড, সাল, রোল ও রেজিস্ট্রেশন নম্বর দিয়ে চেক করো। বোর্ড-স্টাইল রেজাল্ট কার্ড ও প্রিন্ট সুবিধা।",
  },
  "result/diploma": {
    title: "ডিপ্লোমা (BTEB) রেজাল্ট চেক | Student Tools",
    description: "BTEB-র ডিপ্লোমা ও পলিটেকনিক রেজাল্ট — শুধু রোল নম্বর আর কারিকুলাম দিলেই CGPA ও সেমিস্টারভিত্তিক ফলাফল দেখা যায়।",
  },
  "result/bsc": {
    title: "BSc (জাতীয় বিশ্ববিদ্যালয়) রেজাল্ট | Student Tools",
    description: "জাতীয় বিশ্ববিদ্যালয়ের অনার্স BSc রেজাল্ট — বর্ষ, সাল, রোল ও রেজিস্ট্রেশন নম্বর দিয়ে চেক করো।",
  },
  "cgpa-calculator": {
    title: "CGPA ক্যালকুলেটর | Student Tools",
    description: "ডিপ্লোমা ও BSc CGPA হিসাব করো — BTEB Probidhan-এর যাচাইকৃত ওজন অনুযায়ী, সেমিস্টারভিত্তিক GPA দিলেই।",
  },
  "cgpa-calculator/bsc": {
    title: "BSc CGPA ক্যালকুলেটর | Student Tools",
    description: "জাতীয় বিশ্ববিদ্যালয়ের অনার্স CGPA হিসাব করো — বর্ষভিত্তিক GPA দিলেই মোট CGPA বের হবে।",
  },
  "cgpa-calculator/diploma": {
    title: "ডিপ্লোমা CGPA ক্যালকুলেটর | Student Tools",
    description: "BTEB ডিপ্লোমা CGPA হিসাব করো — Probidhan 2016 ও 2022-এর ওজন বেছে সেমিস্টারের GPA দিলেই।",
  },
  "cgpa-calculator/diploma/2016": {
    title: "ডিপ্লোমা CGPA (Regulation ২০১৬) | Student Tools",
    description: "BTEB Regulation 2016-এর ওজন (§1.8.3) অনুযায়ী ডিপ্লোমা CGPA হিসাব করো — ৮ সেমিস্টারের GPA দিলেই।",
  },
  "cgpa-calculator/diploma/2022": {
    title: "ডিপ্লোমা CGPA (Regulation ২০২২) | Student Tools",
    description: "BTEB Regulation 2022-এর ওজন অনুযায়ী ডিপ্লোমা CGPA হিসাব করো — ৮ সেমিস্টারের GPA দিলেই।",
  },
  "contact": {
    title: "যোগাযোগ | Student Tools",
    description: "তথ্যের ভুল জানাতে, নতুন কিছু যোগ করতে, বা যেকোনো প্রশ্নে আমাদের লেখো — autojukti@gmail.com।",
  },
  "login": {
    title: "লগইন ও অ্যাকাউন্ট | Student Tools",
    description: "লগইন করলে তোমার CV, সেভ করা আইটেম আর কাজের হিসাব জমা থাকবে। নতুন অ্যাকাউন্ট খোলাও, পাসওয়ার্ড রিসেটও এখানে।",
  },
  "account": {
    title: "আমার অ্যাকাউন্ট | Student Tools",
    description: "নিজের CV, সেভ করা আইটেম, কোর্সের অগ্রগতি, স্কলারশিপ রিমাইন্ডার আর কাজের ইতিহাস এক জায়গায়।",
  },
  "reset-password": {
    title: "পাসওয়ার্ড রিসেট | Student Tools",
    description: "পাসওয়ার্ড ভুলে গেলে email-এর recovery link দিয়ে নতুন পাসওয়ার্ড সেট করো।",
  },
};

let made = 0;
for (const [rel, meta] of Object.entries(PAGES)) {
  const dir = rel === "" ? APP : path.join(APP, rel);
  const file = path.join(dir, "layout.tsx");
  const body =
    'import type { Metadata } from "next";\n' +
    'import type { ReactNode } from "react";\n\n' +
    'export const metadata: Metadata = {\n' +
    `  title: ${JSON.stringify(meta.title)},\n` +
    `  description: ${JSON.stringify(meta.description)},\n` +
    '};\n\n' +
    'export default function L({ children }: { children: ReactNode }) {\n' +
    '  return <>{children</>; // placeholder\n';
  // (placeholder string below is not literal; build the JSX correctly)
  const content =
    `import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: ${JSON.stringify(meta.title)},
  description: ${JSON.stringify(meta.description)},
};

export default function L({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
`;
  fs.writeFileSync(file, content, "utf8");
  void body;
  made++;
}
console.log(`Wrote ${made} layout.tsx metadata files (overwrite).`);
