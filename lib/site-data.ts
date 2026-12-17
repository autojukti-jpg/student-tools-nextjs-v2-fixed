// Local fallback copy of the live site's data.json (verified 2026-12-15).
// The live source of truth is Supabase `content_items` — pages should query
// it client-side first and fall back to these arrays when it fails or is empty.
// NEVER invent data: only the rows below (copied verbatim from data.json) exist here.

export interface Fact { k: string; v: string }
export interface ContentLink { cls?: string; href: string; text: string }
export interface Bookmark { id: string; title: string; meta: string; url: string }

export interface JobItem {
  deadline?: string | null;
  portalTag?: string | null;
  org?: string;
  title?: string;
  unverified?: string | null;
  badge?: { type?: string; d?: string; t?: string } | null;
  desc?: string | { style?: string; html: string } | null;
  facts?: Fact[];
  note?: { cls?: string; style?: string; html: string } | null;
  stepsTitle?: string | null;
  steps?: string[] | null;
  links?: ContentLink[];
  bookmark?: Bookmark | null;
  source?: string | null;
}

export interface ScholarshipItem extends JobItem {
  name?: string;
  place?: string;
  go?: string;
  url?: string;
}

export interface CourseItem {
  cat?: string;
  search?: string;
  meta?: string;
  free?: string;
  title: string;
  org?: string;
  desc?: string;
  url: string;
  linkText?: string;
}

export interface BookItem {
  bclass?: string;
  search?: string;
  meta?: string;
  title: string;
  desc?: string;
  url: string;
  linkText?: string;
}

export const lastVerified: string = "2026-12-15";

export const jobs: JobItem[] = [
  {
    "deadline": "2026-12-15T23:59:59+06:00",
    "portalTag": null,
    "org": "bKash Limited · বেসরকারি চাকরি",
    "title": "Officer, BTL Media (Event Management)",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "১৫ ডিসেম্বর ২০২৬"
      },
      {
        "k": "কর্মস্থল",
        "v": "ঢাকা"
      },
      {
        "k": "আবেদনের মাধ্যম",
        "v": "bdjobs.com-এ অনলাইন"
      }
    ],
    "note": null,
    "stepsTitle": "📝 কীভাবে আবেদন করবে — ধাপে ধাপে",
    "steps": [
      "নিচের বাটনে চাপ দিয়ে সরাসরি এই পদের <b>পুরো আবেদনের পেজে</b> যাও।",
      "<b>My Bdjobs</b> অ্যাকাউন্টে লগইন করো (অ্যাকাউন্ট না থাকলে আগে তৈরি করে নাও)।",
      "পুরো বিজ্ঞপ্তি ভালো করে পড়ে <b>Apply Now</b> বাটনে ক্লিক করো।",
      "নিজের CV দিয়ে আবেদন সম্পন্ন করো — ডেডলাইন <b>১৫ ডিসেম্বর ২০২৬</b>।"
    ],
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://jobs.bdjobs.com/jobdetails/?id=1561864&fcatId=0&ln=1",
        "text": "আবেদনের পেজে যাও →"
      }
    ],
    "bookmark": {
      "id": "bkash-btl",
      "title": "bKash — Officer, BTL Media (Event Management)",
      "meta": "চাকরি · ডেডলাইন ১৫ ডিসেম্বর ২০২৬",
      "url": "https://jobs.bdjobs.com/jobdetails/?id=1561864&fcatId=0&ln=1"
    },
    "source": "সূত্র: bdjobs.com — bKash Limited-এর অফিসিয়াল বিজ্ঞপ্তি; আবেদনও bdjobs.com-এই।"
  },
  {
    "deadline": "2026-12-15T23:59:59+06:00",
    "portalTag": null,
    "org": "Huawei Technologies (Bangladesh) Limited · বেসরকারি চাকরি",
    "title": "৪০টি পদ, ৪ ক্যাটাগরি — ডাকযোগে আবেদন",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন (আবেদন পৌঁছানোর শেষ তারিখ)",
        "v": "১৫ ডিসেম্বর ২০২৬"
      },
      {
        "k": "কর্মস্থল",
        "v": "ঢাকা (ফিল্ড-ভিত্তিক)"
      },
      {
        "k": "মোট পদ",
        "v": "৪০টি পদ, ৪ ক্যাটাগরি"
      },
      {
        "k": "আবেদনের মাধ্যম",
        "v": "ডাকযোগে — অনলাইন নয়"
      },
      {
        "k": "আবেদন পাঠানোর ঠিকানা",
        "v": "Head of HR, Human Resource Dept, Huawei Technologies (Bangladesh) Limited, Simpletree GSR, Plot No-01, Block-CEN(H), Holding No-130, Road-109, Gulshan Avenue, Dhaka-1212"
      }
    ],
    "note": null,
    "stepsTitle": "📝 কীভাবে আবেদন করবে — ধাপে ধাপে",
    "steps": [
      "নিচের বাটনে চাপ দিয়ে <b>পুরো বিজ্ঞপ্তিটা</b> ভালো করে পড়ো।",
      "এই বিজ্ঞপ্তিতে আবেদন <b>অনলাইনে নয় — ডাকযোগে</b> পাঠাতে হবে। বিজ্ঞপ্তির নির্দেশনা অনুযায়ী আবেদনপত্র তৈরি করো।",
      "আবেদনপত্র পাঠাও এই ঠিকানায়: <b>Head of HR, Human Resource Dept, Huawei Technologies (Bangladesh) Limited, Simpletree GSR, Plot No-01, Block-CEN(H), Holding No-130, Road-109, Gulshan Avenue, Dhaka-1212</b>।",
      "আবেদন যেন <b>১৫ ডিসেম্বর ২০২৬-এর আগেই</b> পৌঁছায় — ডাকের সময় হাতে রেখে আগেভাগে পাঠিয়ে দাও।"
    ],
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://students.bd/en/job/huawei-technologies-bangladesh-limited-job-circular-2026",
        "text": "পুরো বিজ্ঞপ্তি দেখো →"
      }
    ],
    "bookmark": {
      "id": "huawei-40",
      "title": "Huawei Technologies (Bangladesh) — ৪০টি পদ, ৪ ক্যাটাগরি",
      "meta": "চাকরি · ডেডলাইন ১৫ ডিসেম্বর ২০২৬ · ডাকযোগে আবেদন",
      "url": "https://students.bd/en/job/huawei-technologies-bangladesh-limited-job-circular-2026"
    },
    "source": "সূত্র: Huawei Technologies (Bangladesh) Limited-এর বিজ্ঞপ্তি — আবেদন ডাকযোগে, উপরের ঠিকানায়।"
  },
  {
    "deadline": "2026-12-23T20:00:00+06:00",
    "portalTag": null,
    "org": "জাতীয় নিরাপত্তা গোয়েন্দা অধিদপ্তর (এনএসআই) · প্রধানমন্ত্রীর কার্যালয় · সরকারি চাকরি",
    "title": "১৭ ক্যাটাগরিতে ৭৪৬ পদ — সহকারী পরিচালক ১৫৮, ফিল্ড স্টাফ ২৮৮সহ",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "২৩ ডিসেম্বর ২০২৬, রাত ৮টা"
      },
      {
        "k": "আবেদনের সময়",
        "v": "৩ ডিসেম্বর রাত ৮টা — ২৩ ডিসেম্বর রাত ৮টা"
      },
      {
        "k": "মোট পদ",
        "v": "৭৪৬টি, ১৭ ক্যাটাগরি (গ্রেড ৯–২০)"
      },
      {
        "k": "আবেদন ফি",
        "v": "পদভেদে ৫৬ / ১১২ / ২২৩ টাকা (টেলিটক SMS)"
      },
      {
        "k": "বয়স",
        "v": "১ নভেম্বর ২০২৬ তারিখে ১৮–৩২ বছর"
      },
      {
        "k": "আবেদনের মাধ্যম",
        "v": "শুধু অনলাইন — ndr.teletalk.com.bd"
      }
    ],
    "note": null,
    "stepsTitle": "📝 কীভাবে আবেদন করবে — ধাপে ধাপে",
    "steps": [
      "নিচের বাটনে চাপ দিয়ে <b>ndr.teletalk.com.bd</b>-তে যাও (পোর্টালে প্রতিষ্ঠানের নাম প্রধানমন্ত্রীর কার্যালয় / কোড NDR দেখাতে পারে — এটাই সঠিক পোর্টাল)।",
      "পছন্দের <b>একটি পদ</b> বেছে Application Form পূরণ করো — ছবি ও স্বাক্ষর আপলোডসহ।",
      "User ID পেলে টেলিটক প্রিপেইড নম্বর থেকে <b>16222</b>-এ SMS করে ফি জমা দাও (ফি জমার শেষ সময় ২৬ ডিসেম্বর রাত ৮টা)।",
      "Applicant's Copy ডাউনলোড করে নিজের কাছে রেখে দাও।"
    ],
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://ndr.teletalk.com.bd",
        "text": "এখনই আবেদন করো →"
      }
    ],
    "bookmark": {
      "id": "nsi-746",
      "title": "১৭ ক্যাটাগরিতে ৭৪৬ পদ — সহকারী পরিচালক ১৫৮, ফিল্ড স্টাফ ২৮৮সহ",
      "meta": "চাকরি · ডেডলাইন ২৩ ডিসেম্বর ২০২৬",
      "url": "https://ndr.teletalk.com.bd"
    },
    "source": "সূত্র: ২৭ নভেম্বর ২০২৬ দৈনিক যুগান্তরে প্রকাশিত বিজ্ঞপ্তি — একাধিক সূত্রে একই পদসংখ্যা, তারিখ ও পোর্টাল মিলিয়ে যাচাই করা (১৪ ডিসেম্বর ২০২৬)।"
  },
  {
    "deadline": "2026-12-24T17:00:00+06:00",
    "portalTag": null,
    "org": "বাংলাদেশ রপ্তানি প্রক্রিয়াকরণ এলাকা কর্তৃপক্ষ (বেপজা) · সরকারি চাকরি",
    "title": "৩৩২ পদ — নিরাপত্তা প্রহরী ২০০, অফিস সহায়ক ১২৯, নিরাপত্তা কর্মকর্তা ৩",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "২৪ ডিসেম্বর ২০২৬, বিকাল ৫টা"
      },
      {
        "k": "মোট পদ",
        "v": "৩৩২টি, ৩ ক্যাটাগরি (গ্রেড ৯ ও ২০)"
      },
      {
        "k": "আবেদন ফি",
        "v": "৫৬ টাকা (নিরাপত্তা কর্মকর্তা পদে ২২৩ টাকা)"
      },
      {
        "k": "আবেদনের মাধ্যম",
        "v": "শুধু অনলাইন — bepza.teletalk.com.bd"
      }
    ],
    "note": null,
    "stepsTitle": "📝 কীভাবে আবেদন করবে — ধাপে ধাপে",
    "steps": [
      "নিচের বাটনে চাপ দিয়ে <b>bepza.teletalk.com.bd</b>-তে গিয়ে Application Form খোলো।",
      "শুধু <b>একটি পদে</b> আবেদন করো — একাধিক পদে আবেদন করলে সব বাতিল হবে।",
      "ছবি (৩০০×৩০০) ও স্বাক্ষর (৩০০×৮০) আপলোড করে সাবমিট করো।",
      "৭২ ঘণ্টার মধ্যে টেলিটক প্রিপেইড থেকে <b>16222</b>-এ SMS করে ফি জমা দাও।"
    ],
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://bepza.teletalk.com.bd",
        "text": "এখনই আবেদন করো →"
      }
    ],
    "bookmark": {
      "id": "bepza-332",
      "title": "৩৩২ পদ — নিরাপত্তা প্রহরী ২০০, অফিস সহায়ক ১২৯, নিরাপত্তা কর্মকর্তা ৩",
      "meta": "চাকরি · ডেডলাইন ২৪ ডিসেম্বর ২০২৬",
      "url": "https://bepza.teletalk.com.bd"
    },
    "source": "সূত্র: অফিসিয়াল বিজ্ঞপ্তি, স্মারক 03.06.2616.307.11.011.26.2558 (১৯ নভেম্বর ২০২৬) — টেলিটক পোর্টালের তথ্যের সঙ্গে মিলিয়ে যাচাই করা (১৪ ডিসেম্বর ২০২৬)।"
  },
  {
    "deadline": "2026-12-24T23:59:59+06:00",
    "portalTag": null,
    "org": "Ajinomoto Bangladesh Ltd. · বেসরকারি চাকরি",
    "title": "Executive, Finance & Accounts",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "২৪ ডিসেম্বর ২০২৬"
      },
      {
        "k": "কর্মস্থল",
        "v": "ঢাকা (বারিধারা)"
      },
      {
        "k": "আবেদনের মাধ্যম",
        "v": "bdjobs.com-এ অনলাইন"
      }
    ],
    "note": null,
    "stepsTitle": "📝 কীভাবে আবেদন করবে — ধাপে ধাপে",
    "steps": [
      "নিচের বাটনে চাপ দিয়ে সরাসরি এই পদের <b>পুরো আবেদনের পেজে</b> যাও।",
      "<b>My Bdjobs</b> অ্যাকাউন্টে লগইন করো (অ্যাকাউন্ট না থাকলে আগে তৈরি করে নাও)।",
      "পুরো বিজ্ঞপ্তি ভালো করে পড়ে <b>Apply Now</b> বাটনে ক্লিক করো।",
      "নিজের CV দিয়ে আবেদন সম্পন্ন করো — ডেডলাইন <b>২৪ ডিসেম্বর ২০২৬</b>।"
    ],
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://www.bdjobs.com.bd/com_job_detail/263344",
        "text": "আবেদনের পেজে যাও →"
      }
    ],
    "bookmark": {
      "id": "ajinomoto-exec",
      "title": "Ajinomoto Bangladesh Ltd. — Executive, Finance & Accounts",
      "meta": "চাকরি · ডেডলাইন ২৪ ডিসেম্বর ২০২৬",
      "url": "https://www.bdjobs.com.bd/com_job_detail/263344"
    },
    "source": "সূত্র: bdjobs.com — Ajinomoto Bangladesh Ltd.-এর অফিসিয়াল বিজ্ঞপ্তি; আবেদনও bdjobs.com-এই।"
  },
  {
    "deadline": "2026-12-25T16:00:00+06:00",
    "portalTag": null,
    "org": "সিভিল সার্জনের কার্যালয়, সিলেট · সরকারি চাকরি",
    "title": "৮ ক্যাটাগরিতে ১৭৮ পদ — স্বাস্থ্য সহকারী একাই ১৫৫টি",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "২৫ ডিসেম্বর ২০২৬, বিকাল ৪টা"
      },
      {
        "k": "মোট পদ",
        "v": "১৭৮টি, ৮ ক্যাটাগরি (গ্রেড ১৪–২০)"
      },
      {
        "k": "আবেদন ফি",
        "v": "১১২ টাকা (গ্রেড ১৪–১৬) · ৫৬ টাকা (গ্রেড ২০ ও অনগ্রসর প্রার্থী)"
      },
      {
        "k": "আবেদনের মাধ্যম",
        "v": "শুধু অনলাইন — cssylhet.teletalk.com.bd"
      }
    ],
    "note": {
      "cls": "note",
      "html": "⚠️ শুধু সিলেট জেলার স্থায়ী বাসিন্দারা আবেদন করতে পারবেন — স্বাস্থ্য সহকারী পদে সংশ্লিষ্ট ওয়ার্ডের বাসিন্দা হতে হবে।"
    },
    "stepsTitle": "📝 কীভাবে আবেদন করবে — ধাপে ধাপে",
    "steps": [
      "নিচের বাটনে চাপ দিয়ে <b>cssylhet.teletalk.com.bd</b>-তে গিয়ে Application Form খোলো।",
      "শুধু <b>একটি পদে</b> আবেদন করো, ছবি ও স্বাক্ষর আপলোডসহ সাবমিট করো।",
      "৭২ ঘণ্টার মধ্যে টেলিটক প্রিপেইড থেকে <b>16222</b>-এ SMS করে ফি জমা দাও।"
    ],
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://cssylhet.teletalk.com.bd",
        "text": "এখনই আবেদন করো →"
      }
    ],
    "bookmark": {
      "id": "cssylhet-178",
      "title": "৮ ক্যাটাগরিতে ১৭৮ পদ — সিভিল সার্জনের কার্যালয়, সিলেট",
      "meta": "চাকরি · ডেডলাইন ২৫ ডিসেম্বর ২০২৬",
      "url": "https://cssylhet.teletalk.com.bd"
    },
    "source": "সূত্র: অফিসিয়াল বিজ্ঞপ্তি (২৩ নভেম্বর ২০২৬, cs.sylhet.gov.bd) — টেলিটক পোর্টালের তথ্যের সঙ্গে মিলিয়ে যাচাই করা (১৫ ডিসেম্বর ২০২৬)।"
  },
  {
    "deadline": "2026-12-26T23:59:59+06:00",
    "portalTag": null,
    "org": "Epyllion Group · বেসরকারি চাকরি",
    "title": "Assistant Manager, Finance & Accounts (Corporate Office)",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "২৬ ডিসেম্বর ২০২৬"
      },
      {
        "k": "কর্মস্থল",
        "v": "ঢাকা (তেজগাঁও)"
      },
      {
        "k": "আবেদনের মাধ্যম",
        "v": "bdjobs.com-এ অনলাইন"
      }
    ],
    "note": null,
    "stepsTitle": "📝 কীভাবে আবেদন করবে — ধাপে ধাপে",
    "steps": [
      "নিচের বাটনে চাপ দিয়ে সরাসরি এই পদের <b>পুরো আবেদনের পেজে</b> যাও।",
      "<b>My Bdjobs</b> অ্যাকাউন্টে লগইন করো (অ্যাকাউন্ট না থাকলে আগে তৈরি করে নাও)।",
      "পুরো বিজ্ঞপ্তি ভালো করে পড়ে <b>Apply Now</b> বাটনে ক্লিক করো।",
      "নিজের CV দিয়ে আবেদন সম্পন্ন করো — ডেডলাইন <b>২৬ ডিসেম্বর ২০২৬</b>।"
    ],
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://www.bdjobs.com.bd/com_job_detail/263372",
        "text": "আবেদনের পেজে যাও →"
      }
    ],
    "bookmark": {
      "id": "epyllion-am",
      "title": "Epyllion Group — Assistant Manager, Finance & Accounts",
      "meta": "চাকরি · ডেডলাইন ২৬ ডিসেম্বর ২০২৬",
      "url": "https://www.bdjobs.com.bd/com_job_detail/263372"
    },
    "source": "সূত্র: bdjobs.com — Epyllion Group-এর অফিসিয়াল বিজ্ঞপ্তি; আবেদনও bdjobs.com-এই।"
  },
  {
    "deadline": "2026-12-27T23:59:59+06:00",
    "portalTag": null,
    "org": "বাংলাদেশ ব্যাংক · বিজ্ঞপ্তি নং ৯০/২০২৬ (প্রকাশ: ২৬ নভেম্বর ২০২৬)",
    "title": "সহকারী পরিচালক (Assistant Director) — ১৫০ পদ",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "২৭ ডিসেম্বর ২০২৬"
      },
      {
        "k": "আবেদনের সময়",
        "v": "৩০ নভেম্বর — ২৭ ডিসেম্বর ২০২৬"
      },
      {
        "k": "পদ ও বেতন স্কেল",
        "v": "৯ম গ্রেড · ৳৪৪,০০০–১,০৫,৯০০ · ১৫০টি শূন্য পদ (বাড়তে/কমতে পারে)"
      },
      {
        "k": "আবেদন ফি",
        "v": "৳২০০ (অফেরতযোগ্য), Bangla QR দিয়ে · পেমেন্ট যাচাই শেষ: ৩০ ডিসেম্বর ২০২৬, রাত ১১:৫৯"
      },
      {
        "k": "যোগ্যতা",
        "v": "মাস্টার্স অথবা ৪ বছর মেয়াদি স্নাতক — ফলাফল ২৭ ডিসেম্বর ২০২৬-এর মধ্যে প্রকাশিত হতে হবে"
      }
    ],
    "note": null,
    "stepsTitle": "📝 কীভাবে আবেদন করবে — ধাপে ধাপে",
    "steps": [
      "নিচের “এখনই আবেদন করো” বাটনে চাপ দিয়ে <b>erecruitment.bb.org.bd</b>-তে যাও।",
      "সেখানে <b>CV তৈরি</b> করে বিজ্ঞপ্তি নং <b>৯০/২০২৬</b> (সহকারী পরিচালক) বেছে নিয়ে <b>Online Application Form</b> পূরণ করো — মাস্টার্স অথবা ৪ বছর মেয়াদি স্নাতকের ফলাফল ২৭ ডিসেম্বর ২০২৬-এর মধ্যে প্রকাশিত থাকতে হবে।",
      "আবেদন ফি <b>৳২০০</b> (অফেরতযোগ্য) <b>Bangla QR</b> দিয়ে পরিশোধ করো।",
      "<b>২৭ ডিসেম্বর ২০২৬-এর আগেই</b> আবেদন শেষ করো, আর <b>৩০ ডিসেম্বর ২০২৬-এর মধ্যে পেমেন্ট ভেরিফিকেশন</b> সম্পন্ন করো।",
      "আবেদনের কপি আর পেমেন্টের প্রমাণ নিজের কাছে সংরক্ষণ করে রাখো।"
    ],
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://erecruitment.bb.org.bd",
        "text": "এখনই আবেদন করো →"
      },
      {
        "cls": "ghost-btn",
        "href": "https://www.bb.org.bd",
        "text": "বাংলাদেশ ব্যাংক ওয়েবসাইট"
      }
    ],
    "bookmark": {
      "id": "bb-ad",
      "title": "বাংলাদেশ ব্যাংক — Assistant Director, ১৫০ পদ",
      "meta": "চাকরি · ডেডলাইন ২৭ ডিসেম্বর ২০২৬",
      "url": "https://erecruitment.bb.org.bd"
    },
    "source": "সূত্র: অফিসিয়াল বিজ্ঞপ্তি নং ৯০/২০২৬ — students.bd, morejobsbd.com, ezjobsbangla.com, kamla.bd, voiceofstartup.bd ও ziggasa.com-এ একই তথ্য দিয়ে যাচাই করা (৫ ডিসেম্বর ২০২৬)।"
  },
  {
    "deadline": "2026-12-30T17:00:00+06:00",
    "portalTag": null,
    "org": "পোস্টমাস্টার জেনারেল-এর কার্যালয়, কেন্দ্রীয় সার্কেল, ঢাকা (বাংলাদেশ ডাক বিভাগ) · সরকারি চাকরি",
    "title": "১৯ ক্যাটাগরিতে ৪৯০ পদ — রানার ১২৭, মেইল অপারেটর ১১৩সহ",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "৩০ ডিসেম্বর ২০২৬, বিকাল ৫টা"
      },
      {
        "k": "মোট পদ",
        "v": "৪৯০টি, ১৯ ক্যাটাগরি (গ্রেড ১৪–২০)"
      },
      {
        "k": "আবেদন ফি",
        "v": "গ্রেড ১৪–১৬: ১১২ টাকা · গ্রেড ১৭–২০: ৫৬ টাকা (টেলিটক SMS)"
      },
      {
        "k": "বয়স",
        "v": "৩০ ডিসেম্বর ২০২৬ তারিখে ১৮–৩২ বছর"
      },
      {
        "k": "আবেদনের মাধ্যম",
        "v": "শুধু অনলাইন — pmgcc.teletalk.com.bd"
      }
    ],
    "note": {
      "cls": "note",
      "html": "⚠️ প্রতিটি পদ/ইউনিট শুধু নির্দিষ্ট জেলার স্থায়ী বাসিন্দাদের জন্য — আবেদনের আগে জেলার শর্ত মিলিয়ে নাও।"
    },
    "stepsTitle": "📝 কীভাবে আবেদন করবে — ধাপে ধাপে",
    "steps": [
      "নিচের বাটনে চাপ দিয়ে <b>pmgcc.teletalk.com.bd</b>-তে যাও।",
      "আবেদনের আগে দেখে নাও তোমার <b>জেলা</b> সংশ্লিষ্ট পদের তালিকায় আছে কিনা — প্রতিটি পদ নির্দিষ্ট জেলার স্থায়ী বাসিন্দাদের জন্য।",
      "Application Form পূরণ করে ছবি ও স্বাক্ষর আপলোডসহ সাবমিট করো।",
      "৭২ ঘণ্টার মধ্যে টেলিটক প্রিপেইড থেকে SMS করে ফি জমা দাও।"
    ],
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://pmgcc.teletalk.com.bd",
        "text": "এখনই আবেদন করো →"
      }
    ],
    "bookmark": {
      "id": "pmgcc-490",
      "title": "১৯ ক্যাটাগরিতে ৪৯০ পদ — রানার ১২৭, মেইল অপারেটর ১১৩সহ",
      "meta": "চাকরি · ডেডলাইন ৩০ ডিসেম্বর ২০২৬",
      "url": "https://pmgcc.teletalk.com.bd"
    },
    "source": "সূত্র: দুটি অফিসিয়াল বিজ্ঞপ্তি (২৬ নভেম্বর ২০২৬) — pmgcc.bdpost.gov.bd-এর তথ্যের সঙ্গে মিলিয়ে যাচাই করা (১৪ ডিসেম্বর ২০২৬)।"
  },
  {
    "deadline": "2026-12-31T16:00:00+06:00",
    "portalTag": null,
    "org": "স্বাস্থ্য প্রকৌশল অধিদপ্তর (HED) · সরকারি চাকরি",
    "title": "৬ ক্যাটাগরিতে ১১২ পদ — কম্পিউটার অপারেটর, অফিস সহায়কসহ",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "৩১ ডিসেম্বর ২০২৬, বিকাল ৪টা"
      },
      {
        "k": "আবেদনের সময়",
        "v": "১০ ডিসেম্বর সকাল ১০টা — ৩১ ডিসেম্বর বিকাল ৪টা"
      },
      {
        "k": "মোট পদ",
        "v": "১১২টি, ৬ ক্যাটাগরি (গ্রেড ১৩–২০)"
      },
      {
        "k": "আবেদন ফি",
        "v": "পদভেদে ৫৬–১১২ টাকা (টেলিটক SMS)"
      },
      {
        "k": "বয়স",
        "v": "১ ডিসেম্বর ২০২৬ তারিখে সর্বোচ্চ ৩২ বছর"
      },
      {
        "k": "আবেদনের মাধ্যম",
        "v": "শুধু অনলাইন — hed.teletalk.com.bd"
      }
    ],
    "note": null,
    "stepsTitle": "📝 কীভাবে আবেদন করবে — ধাপে ধাপে",
    "steps": [
      "নিচের বাটনে চাপ দিয়ে <b>hed.teletalk.com.bd</b>-তে গিয়ে Application Form খোলো।",
      "শুধু <b>একটি পদে</b> আবেদন করো, ছবি ও স্বাক্ষর আপলোডসহ ফর্ম সাবমিট করো।",
      "৭২ ঘণ্টার মধ্যে টেলিটক প্রিপেইড থেকে <b>16222</b>-এ SMS করে ফি জমা দাও।"
    ],
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://hed.teletalk.com.bd",
        "text": "এখনই আবেদন করো →"
      }
    ],
    "bookmark": {
      "id": "hed-112",
      "title": "৬ ক্যাটাগরিতে ১১২ পদ — কম্পিউটার অপারেটর, অফিস সহায়কসহ",
      "meta": "চাকরি · ডেডলাইন ৩১ ডিসেম্বর ২০২৬",
      "url": "https://hed.teletalk.com.bd"
    },
    "source": "সূত্র: অফিসিয়াল বিজ্ঞপ্তি, স্মারক 45.02.0000.010.06.001.26-4429 (৭ ডিসেম্বর ২০২৬) — hed.teletalk.com.bd-এর তথ্যের সঙ্গে মিলিয়ে যাচাই করা (১৪ ডিসেম্বর ২০২৬)।"
  },
  {
    "deadline": "2026-12-31T17:00:00+06:00",
    "portalTag": null,
    "org": "দুর্নীতি দমন কমিশন (দুদক) · সরকারি চাকরি",
    "title": "৬ ক্যাটাগরিতে ১৫৯ পদ — ডাটা এন্ট্রি/কন্ট্রোল অপারেটর একাই ১২০টি",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "৩১ ডিসেম্বর ২০২৬, বিকাল ৫টা"
      },
      {
        "k": "আবেদনের সময়",
        "v": "৯ ডিসেম্বর সকাল ১০টা — ৩১ ডিসেম্বর বিকাল ৫টা"
      },
      {
        "k": "মোট পদ",
        "v": "১৫৯টি, ৬ ক্যাটাগরি (গ্রেড ১১–১৬)"
      },
      {
        "k": "আবেদন ফি",
        "v": "১৬৮ / ১১২ টাকা (অনগ্রসর প্রার্থীদের ৫৬ টাকা)"
      },
      {
        "k": "বয়স",
        "v": "১ ডিসেম্বর ২০২৬ তারিখে ১৮–৩২ বছর"
      },
      {
        "k": "আবেদনের মাধ্যম",
        "v": "শুধু অনলাইন — acc.teletalk.com.bd"
      }
    ],
    "note": null,
    "stepsTitle": "📝 কীভাবে আবেদন করবে — ধাপে ধাপে",
    "steps": [
      "নিচের বাটনে চাপ দিয়ে <b>acc.teletalk.com.bd</b>-তে গিয়ে Application Form খোলো।",
      "৩ ডিসেম্বর ২০২৬-এর বিজ্ঞপ্তি বেছে শুধু <b>একটি পদে</b> আবেদন করো।",
      "ছবি (৩০০×৩০০) ও স্বাক্ষর (৩০০×৮০) আপলোড করে সাবমিট করো, Applicant's Copy ডাউনলোড করো।",
      "৭২ ঘণ্টার মধ্যে টেলিটক প্রিপেইড থেকে <b>16222</b>-এ SMS করে ফি জমা দাও।"
    ],
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://acc.teletalk.com.bd",
        "text": "এখনই আবেদন করো →"
      }
    ],
    "bookmark": {
      "id": "acc-159",
      "title": "৬ ক্যাটাগরিতে ১৫৯ পদ — ডাটা এন্ট্রি/কন্ট্রোল অপারেটর একাই ১২০টি",
      "meta": "চাকরি · ডেডলাইন ৩১ ডিসেম্বর ২০২৬",
      "url": "https://acc.teletalk.com.bd"
    },
    "source": "সূত্র: অফিসিয়াল বিজ্ঞপ্তি, স্মারক 04.01.0000.104.99.009.26.50117 (৩ ডিসেম্বর ২০২৬) — acc.org.bd ও টেলিটক পোর্টালের তথ্যের সঙ্গে মিলিয়ে যাচাই করা (১৪ ডিসেম্বর ২০২৬)।"
  },
  {
    "deadline": "2026-12-31T17:00:00+06:00",
    "portalTag": null,
    "org": "বাংলাদেশ পরিসংখ্যান ব্যুরো (বিবিএস) · সরকারি চাকরি",
    "title": "১৭ ক্যাটাগরিতে ১৯৬ পদ — পরিসংখ্যান সহকারী ২৪টিসহ",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "৩১ ডিসেম্বর ২০২৬, বিকাল ৫টা"
      },
      {
        "k": "আবেদনের সময়",
        "v": "১৭ ডিসেম্বর সকাল ১০টা — ৩১ ডিসেম্বর বিকাল ৫টা"
      },
      {
        "k": "মোট পদ",
        "v": "১৯৬টি, ১৭ ক্যাটাগরি (গ্রেড ১৩–২০)"
      },
      {
        "k": "আবেদন ফি",
        "v": "১১২ টাকা (ক্রম ১–১৪) · ৫৬ টাকা (ক্রম ১৫–১৭ ও অনগ্রসর প্রার্থী)"
      },
      {
        "k": "বয়স",
        "v": "১ ডিসেম্বর ২০২৬ তারিখে ১৮–৩২ বছর"
      },
      {
        "k": "আবেদনের মাধ্যম",
        "v": "শুধু অনলাইন — bbs.teletalk.com.bd"
      }
    ],
    "note": null,
    "stepsTitle": "📝 কীভাবে আবেদন করবে — ধাপে ধাপে",
    "steps": [
      "১৭ ডিসেম্বর সকাল ১০টা থেকে নিচের বাটনে চাপ দিয়ে <b>bbs.teletalk.com.bd</b>-তে গিয়ে Application Form খোলো।",
      "শুধু <b>একটি পদে</b> আবেদন করো, ছবি ও স্বাক্ষর আপলোডসহ সাবমিট করো।",
      "৭২ ঘণ্টার মধ্যে টেলিটক প্রিপেইড থেকে <b>16222</b>-এ SMS করে ফি জমা দাও।"
    ],
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://bbs.teletalk.com.bd",
        "text": "এখনই আবেদন করো →"
      }
    ],
    "bookmark": {
      "id": "bbs-196",
      "title": "১৭ ক্যাটাগরিতে ১৯৬ পদ — বাংলাদেশ পরিসংখ্যান ব্যুরো",
      "meta": "চাকরি · ডেডলাইন ৩১ ডিসেম্বর ২০২৬",
      "url": "https://bbs.teletalk.com.bd"
    },
    "source": "সূত্র: অফিসিয়াল বিজ্ঞপ্তি, স্মারক ৫২.০১.০০০০.০০০.১০৪.১১.০০১৩.২৬.৫১০৮ (১৪ ডিসেম্বর ২০২৬) — একাধিক সূত্রে পদসংখ্যা, তারিখ ও পোর্টাল মিলিয়ে যাচাই করা (১৫ ডিসেম্বর ২০২৬)।"
  },
  {
    "deadline": "2026-12-31T23:59:59+06:00",
    "portalTag": null,
    "org": "North South University · বেসরকারি বিশ্ববিদ্যালয়",
    "title": "৫টি পদ — Assistant Engineer (৪টি বিভাগ) + ১টি প্রশাসনিক পদ",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "৩১ ডিসেম্বর ২০২৬"
      },
      {
        "k": "পদসমূহ",
        "v": "Assistant Electro-mechanical Engineer, Assistant Civil Engineer, Assistant Electronic Control Systems Engineer, Assistant Electrical Engineer + ১টি প্রশাসনিক পদ"
      },
      {
        "k": "আবেদনের মাধ্যম",
        "v": "শুধু অফিসিয়াল career portal — jobs.northsouth.edu"
      }
    ],
    "note": null,
    "stepsTitle": "📝 কীভাবে আবেদন করবে — ধাপে ধাপে",
    "steps": [
      "নিচের বাটনে চাপ দিয়ে NSU-এর অফিসিয়াল career portal <b>jobs.northsouth.edu</b>-তে যাও।",
      "নিজের যোগ্যতা অনুযায়ী পোস্টটি বেছে নিয়ে <b>View Details</b>-এ ক্লিক করে পুরো বিজ্ঞপ্তি পড়ো।",
      "পোর্টালে <b>রেজিস্টার</b> করে অনলাইনে আবেদন সম্পন্ন করো।",
      "সবকিছু <b>৩১ ডিসেম্বর ২০২৬-এর আগেই</b> শেষ করো।"
    ],
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://jobs.northsouth.edu",
        "text": "আবেদনের পেজে যাও →"
      }
    ],
    "bookmark": {
      "id": "nsu-5",
      "title": "North South University — ৫টি পদ",
      "meta": "চাকরি · ডেডলাইন ৩১ ডিসেম্বর ২০২৬",
      "url": "https://jobs.northsouth.edu"
    },
    "source": "সূত্র: North South University-এর অফিসিয়াল career portal — jobs.northsouth.edu।"
  },
  {
    "deadline": "2027-01-04T16:00:00+06:00",
    "portalTag": null,
    "org": "বাংলাদেশ পানি উন্নয়ন বোর্ড (বাপাউবো) · সরকারি চাকরি",
    "title": "৪ ক্যাটাগরিতে ৮৭৯ পদ — ওয়ার্ক এসিস্ট্যান্ট ৪৬৮, অফিস সহায়ক ২৮৪সহ",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "৪ জানুয়ারি ২০২৭, বিকাল ৪টা"
      },
      {
        "k": "আবেদনের সময়",
        "v": "৩ ডিসেম্বর ২০২৬ সকাল ৯টা — ৪ জানুয়ারি ২০২৭ বিকাল ৪টা"
      },
      {
        "k": "মোট পদ",
        "v": "৮৭৯টি, ৪ ক্যাটাগরি (গ্রেড ৯–২০)"
      },
      {
        "k": "আবেদনের মাধ্যম",
        "v": "শুধু অনলাইন — jobs.bwdb.gov.bd"
      }
    ],
    "note": null,
    "stepsTitle": "📝 কীভাবে আবেদন করবে — ধাপে ধাপে",
    "steps": [
      "নিচের বাটনে চাপ দিয়ে <b>jobs.bwdb.gov.bd</b> পোর্টালে Registration করো।",
      "User ID ও Password দিয়ে login করে পছন্দের <b>একটি পদে</b> আবেদন করো।",
      "পরীক্ষার ফি পোর্টালেই অনলাইনে পরিশোধ করো — টেলিটক SMS নেই।",
      "User ID ও Password যত্নে রাখো — প্রবেশপত্র ডাউনলোডে লাগবে।"
    ],
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://jobs.bwdb.gov.bd",
        "text": "এখনই আবেদন করো →"
      }
    ],
    "bookmark": {
      "id": "bwdb-879",
      "title": "৪ ক্যাটাগরিতে ৮৭৯ পদ — বাংলাদেশ পানি উন্নয়ন বোর্ড",
      "meta": "চাকরি · ডেডলাইন ৪ জানুয়ারি ২০২৭",
      "url": "https://jobs.bwdb.gov.bd"
    },
    "source": "সূত্র: অফিসিয়াল বিজ্ঞপ্তি, স্মারক ৪২.০১.০০০০.০৩০.১১.০১০.২৫-১১৯৭ (২৫ নভেম্বর ২০২৬) — একাধিক সূত্রে পদসংখ্যা, তারিখ ও পোর্টাল মিলিয়ে যাচাই করা (১৫ ডিসেম্বর ২০২৬)।"
  },
  {
    "deadline": null,
    "portalTag": "বেসরকারি চাকরি · পোর্টাল কার্ড",
    "org": "Bdjobs ও LinkedIn Jobs — বেসরকারি খাতের চলমান বিজ্ঞপ্তি",
    "title": "এই মাসের বেসরকারি চাকরি — IT, ব্যাংক, NGO, গার্মেন্টস, সেলস ও আরও",
    "unverified": null,
    "badge": null,
    "desc": {
      "style": "color:var(--jmuted);margin:10px 0 0",
      "html": "এটি নির্দিষ্ট একটি বিজ্ঞপ্তি নয় — বেসরকারি কোম্পানির নতুন বিজ্ঞপ্তি প্রতিদিনই যোগ হয়, তাই এই মাসের চলমান বেসরকারি বিজ্ঞপ্তিগুলো সরাসরি এই দুই পোর্টালে গিয়ে দেখতে হয়। পছন্দের ক্যাটাগরি আর এলাকা দিয়ে ফিল্টার করে নাও।"
    },
    "facts": [],
    "note": null,
    "stepsTitle": "📝 কীভাবে আবেদন করবে — ধাপে ধাপে",
    "steps": [
      "নিচের বাটনে চাপ দিয়ে <b>Bdjobs</b> বা <b>LinkedIn Jobs</b>-এ যাও।",
      "নিজের ক্যাটাগরি (যেমন IT, Accounts, Marketing) আর পছন্দের এলাকা দিয়ে খুঁজে এই মাসের চলমান বিজ্ঞপ্তিগুলো বের করো।",
      "বিজ্ঞপ্তিটা ভালো করে পড়ো — যোগ্যতা, অভিজ্ঞতা আর <b>আবেদনের শেষ তারিখ</b> মিলিয়ে দেখো।",
      "সাইটে অ্যাকাউন্ট খুলে (বা লগইন করে) নিজের CV আপলোড করে ওই পদের “Apply” বাটনে আবেদন করো। CV না থাকলে এই সাইটের <b>CV Maker</b> দিয়ে আগে বানিয়ে নাও।",
      "ডেডলাইন পেরোনো বিজ্ঞপ্তিতে আবেদন করা যায় না — প্রতিটা বিজ্ঞপ্তির শেষ তারিখটা অবশ্যই দেখে নাও।"
    ],
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://www.bdjobs.com",
        "text": "Bdjobs-এ বেসরকারি চাকরি দেখো →"
      },
      {
        "cls": "ghost-btn",
        "href": "https://www.linkedin.com/jobs",
        "text": "LinkedIn Jobs"
      }
    ],
    "bookmark": null,
    "source": "পোর্টাল: bdjobs.com ও linkedin.com/jobs — বেসরকারি বিজ্ঞপ্তি এই পোর্টালগুলোতেই প্রতিদিন হালনাগাদ হয়।"
  }
];

export const remoteDeshi: JobItem[] = [
  {
    "deadline": "2026-12-15T23:59:59+06:00",
    "portalTag": null,
    "org": "DataHost BD · দেশি রিমোট",
    "title": "Sales Executive (Remote) — ৫টি পদ",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "১৫ ডিসেম্বর ২০২৬"
      },
      {
        "k": "ধরন",
        "v": "Full-time · Remote · ৫টি পদ"
      },
      {
        "k": "বেতন",
        "v": "Negotiable + প্রতিটি sale-এ commission"
      },
      {
        "k": "যোগ্যতা",
        "v": "কমপক্ষে HSC — strong communication skill থাকলে fresher-রাও আবেদন করতে পারবে"
      }
    ],
    "note": {
      "cls": "note",
      "html": "DataHost BD বাংলাদেশি hosting ও domain কোম্পানি — সম্পূর্ণ বাংলাদেশি কোম্পানিতে রিমোট কাজ।"
    },
    "stepsTitle": null,
    "steps": null,
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://datahostbd.com/careers/sales-executive-remote",
        "text": "Apply করো →"
      }
    ],
    "bookmark": {
      "id": "remote-datahost",
      "title": "Sales Executive (Remote) — DataHost BD",
      "meta": "দেশি রিমোট জব · ডেডলাইন ১৫ ডিসেম্বর ২০২৬",
      "url": "https://datahostbd.com/careers/sales-executive-remote"
    },
    "source": "সূত্র: datahostbd.com (কোম্পানির নিজের careers পেজ) — ৬ ডিসেম্বর ২০২৬ যাচাই করা।"
  },
  {
    "deadline": "2026-12-19T23:59:59+06:00",
    "portalTag": null,
    "org": "RAJU LAW Bangladesh Limited · দেশি রিমোট",
    "title": "Trainee Assistant – Case Manager (Remote) — ২৮টি পদ",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "১৯ ডিসেম্বর ২০২৬ (bdjobs অনুযায়ী; বিজ্ঞপ্তিতে ১৫ ডিসেম্বর EST-ও লেখা আছে — আগেই আবেদন করো)"
      },
      {
        "k": "ধরন",
        "v": "Full-time · Work from home (US Eastern সময়, সপ্তাহে ৫ দিন)"
      },
      {
        "k": "বেতন",
        "v": "৫০,০০০ টাকা/মাস (apprenticeship শেষে ৬০,০০০)"
      },
      {
        "k": "যোগ্যতা",
        "v": "সংশ্লিষ্ট বিষয়ে Master's — fresher-রাও encouraged (অভিজ্ঞতা সর্বোচ্চ ২ বছর)"
      }
    ],
    "note": {
      "cls": "note",
      "html": "US immigration law firm-এর বাংলাদেশ টিম — কাজের সময় US Eastern অনুযায়ী। নিজের laptop/desktop ও ভালো internet লাগবে।"
    },
    "stepsTitle": null,
    "steps": null,
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://jobs.bdjobs.com/jobdetails/?id=1557136",
        "text": "Apply করো →"
      }
    ],
    "bookmark": {
      "id": "remote-rajulaw",
      "title": "Trainee Assistant – Case Manager (Remote) — RAJU LAW",
      "meta": "দেশি রিমোট জব · ডেডলাইন ১৯ ডিসেম্বর ২০২৬",
      "url": "https://jobs.bdjobs.com/jobdetails/?id=1557136"
    },
    "source": "সূত্র: bdjobs.com-এর অফিসিয়াল বিজ্ঞপ্তি — ১৪ ডিসেম্বর ২০২৬ যাচাই করা।"
  },
  {
    "deadline": "2026-12-23T23:59:59+06:00",
    "portalTag": null,
    "org": "Noora Health Bangladesh · দেশি রিমোট",
    "title": "Tele Supporter",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "২৩ ডিসেম্বর ২০২৬"
      },
      {
        "k": "ধরন",
        "v": "Contractual (full-time hours, সপ্তাহে ৬ দিন)"
      },
      {
        "k": "বেতন",
        "v": "Negotiable"
      },
      {
        "k": "অভিজ্ঞতা",
        "v": "০–২ বছর (fresher-রাও পারবে)"
      }
    ],
    "note": {
      "cls": "note warn-note",
      "html": "🎓 শুধু graduate-দের জন্য: সংশ্লিষ্ট বিষয়ে Bachelor's/Master's degree লাগবে (Public Health, Social Sciences, Development Studies, Psychology, Nutrition বা Nursing) — SSC/HSC পাসে এই পদে আবেদন করা যাবে না।"
    },
    "stepsTitle": null,
    "steps": null,
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://www.bdjobs.com.bd/com_job_detail/263384",
        "text": "Apply করো →"
      }
    ],
    "bookmark": {
      "id": "remote-noora",
      "title": "Tele Supporter — Noora Health Bangladesh (Remote)",
      "meta": "দেশি রিমোট জব · ডেডলাইন ২৩ ডিসেম্বর ২০২৬ · শুধু graduate",
      "url": "https://www.bdjobs.com.bd/com_job_detail/263384"
    },
    "source": "সূত্র: bdjobs.com.bd — ৬ ডিসেম্বর ২০২৬ যাচাই করা।"
  },
  {
    "deadline": null,
    "portalTag": null,
    "org": "Stellar Service Management · দেশি রিমোট",
    "title": "Vendor Coordinator (Night Shift – Remote)",
    "unverified": null,
    "badge": {
      "type": "open",
      "d": "চলমান",
      "t": "ডেডলাইন নেই"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "ডেডলাইন নেই (প্রকাশ: ১ ডিসেম্বর ২০২৬)"
      },
      {
        "k": "ধরন",
        "v": "Full-time · Remote — Night Shift (US Eastern time)"
      },
      {
        "k": "বেতন",
        "v": "সর্বোচ্চ ২৫,০০০ টাকা"
      },
      {
        "k": "অভিজ্ঞতা",
        "v": "০–৪ বছর — strong English জানা fresher-রাও encouraged"
      }
    ],
    "note": {
      "cls": "note",
      "html": "US কোম্পানি বাংলাদেশে রিমোট টিম নিচ্ছে — কাজের সময় রাতের শিফট (US Eastern time অনুযায়ী)।"
    },
    "stepsTitle": null,
    "steps": null,
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://www.bdjobslive.com/bdjobs-details/vendor-coordinator-night-shift-remote-1m0EK",
        "text": "Apply করো →"
      }
    ],
    "bookmark": {
      "id": "remote-vendor",
      "title": "Vendor Coordinator (Night Shift – Remote) — Stellar Service Management",
      "meta": "দেশি রিমোট জব · ডেডলাইন নেই",
      "url": "https://www.bdjobslive.com/bdjobs-details/vendor-coordinator-night-shift-remote-1m0EK"
    },
    "source": "সূত্র: bdjobslive.com — ৬ ডিসেম্বর ২০২৬ যাচাই করা।"
  },
  {
    "deadline": null,
    "portalTag": null,
    "org": "Projukti Team · দেশি রিমোট",
    "title": "Trainee Sales Advisor (Remote)",
    "unverified": null,
    "badge": {
      "type": "open",
      "d": "চলমান",
      "t": "ডেডলাইন নেই"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "ডেডলাইন নেই"
      },
      {
        "k": "ধরন",
        "v": "Full-time · Remote (UK hours)"
      },
      {
        "k": "বেতন",
        "v": "২৫,০০০ – ৩৫,০০০ টাকা / মাস"
      },
      {
        "k": "অভিজ্ঞতা",
        "v": "Fresh graduate-রা explicitly welcome"
      }
    ],
    "note": {
      "cls": "note",
      "html": "UK EdTech কোম্পানি বাংলাদেশ থেকে নিয়োগ দিচ্ছে — কাজ হবে UK সময় অনুযায়ী।"
    },
    "stepsTitle": null,
    "steps": null,
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://niyog.co/jobs/trainee-sales-advisor-remote-371eae57",
        "text": "Apply করো →"
      }
    ],
    "bookmark": {
      "id": "remote-trainee-sales",
      "title": "Trainee Sales Advisor (Remote) — Projukti Team",
      "meta": "দেশি রিমোট জব · ডেডলাইন নেই",
      "url": "https://niyog.co/jobs/trainee-sales-advisor-remote-371eae57"
    },
    "source": "সূত্র: niyog.co — ৬ ডিসেম্বর ২০২৬ যাচাই করা।"
  },
  {
    "deadline": null,
    "portalTag": null,
    "org": "S99 Corp · দেশি রিমোট",
    "title": "Short-Form Video Editor",
    "unverified": null,
    "badge": {
      "type": "open",
      "d": "চলমান",
      "t": "ডেডলাইন নেই"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "ডেডলাইন নেই (প্রকাশ: ২ নভেম্বর ২০২৬)"
      },
      {
        "k": "ধরন",
        "v": "শুরুতে per-edit, পরে full-time · Remote"
      },
      {
        "k": "বেতন",
        "v": "৪০,০০০ – ৫৫,০০০ টাকা / মাস"
      },
      {
        "k": "দক্ষতা",
        "v": "TikTok/Reels edit-এর portfolio + CapCut skill"
      }
    ],
    "note": {
      "cls": "note",
      "html": "বেতনের অঙ্কটা Remotive-এর Bangladesh তালিকা পেজে দেখানো হয়েছে — মূল job page-এ বেতন লেখা নেই। এই listing শুধু Bangladesh-এর জন্য।"
    },
    "stepsTitle": null,
    "steps": null,
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://remotive.com/remote/jobs/design/short-form-video-editor-6459115",
        "text": "Apply করো →"
      }
    ],
    "bookmark": {
      "id": "remote-s99",
      "title": "Short-Form Video Editor — S99 Corp (Remote)",
      "meta": "দেশি রিমোট জব · ডেডলাইন নেই",
      "url": "https://remotive.com/remote/jobs/design/short-form-video-editor-6459115"
    },
    "source": "সূত্র: remotive.com — ৬ ডিসেম্বর ২০২৬ যাচাই করা।"
  }
];

export const remoteBideshi: JobItem[] = [
  {
    "deadline": null,
    "portalTag": null,
    "org": "SME Careers (SuperAnnotate) · বিদেশি রিমোট",
    "title": "Bengali Language Expert",
    "unverified": null,
    "badge": {
      "type": "open",
      "d": "চলমান",
      "t": "ডেডলাইন নেই"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "ডেডলাইন নেই (৬ ডিসেম্বর ২০২৬ খোলা যাচাই করা)"
      },
      {
        "k": "ধরন",
        "v": "Hourly contract (part-time) · Remote"
      },
      {
        "k": "বেতন",
        "v": "সর্বোচ্চ $15/hour"
      },
      {
        "k": "যোগ্যতা",
        "v": "Bangladesh eligible country হিসেবে স্পষ্টভাবে তালিকাভুক্ত"
      }
    ],
    "note": {
      "cls": "note",
      "html": "আবেদন করতে হবে অফিসিয়াল SME Careers পেজে — নিচের OpenJob পেজ থেকে সেই লিংক পাওয়া যাবে। Interview হবে English-এ।"
    },
    "stepsTitle": null,
    "steps": null,
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://openjob.tech/jobs/sme-bengali-language-expert-bengali-26-160/",
        "text": "Apply করো →"
      }
    ],
    "bookmark": {
      "id": "remote-sme-bengali",
      "title": "Bengali Language Expert — SME Careers (SuperAnnotate)",
      "meta": "বিদেশি রিমোট জব · সর্বোচ্চ $15/hour",
      "url": "https://openjob.tech/jobs/sme-bengali-language-expert-bengali-26-160/"
    },
    "source": "সূত্র: openjob.tech — ৬ ডিসেম্বর ২০২৬ যাচাই করা।"
  },
  {
    "deadline": null,
    "portalTag": null,
    "org": "micro1 · বিদেশি রিমোট",
    "title": "Bengali Transcription Expert",
    "unverified": null,
    "badge": {
      "type": "open",
      "d": "চলমান",
      "t": "ডেডলাইন নেই"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "ডেডলাইন নেই (৬ ডিসেম্বর ২০২৬ খোলা যাচাই করা)"
      },
      {
        "k": "ধরন",
        "v": "Contract · Remote"
      },
      {
        "k": "বেতন",
        "v": "$10–$22/hour"
      },
      {
        "k": "কাজ",
        "v": "Bengali audio শুনে transcription"
      }
    ],
    "note": {
      "cls": "note",
      "html": "Listing-এ eligible country-র নাম আলাদা করে বলা হয়নি; OpenJob-এর Bangladesh catalogue-এ এটা Bangladesh-এর বাসিন্দাদের জন্য খোলা role হিসেবে তালিকাভুক্ত আছে।"
    },
    "stepsTitle": null,
    "steps": null,
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://openjob.tech/jobs/micro1-bengali-transcription-expert-86d9/",
        "text": "Apply করো →"
      }
    ],
    "bookmark": {
      "id": "remote-micro1-transcription",
      "title": "Bengali Transcription Expert — micro1",
      "meta": "বিদেশি রিমোট জব · $10–$22/hour",
      "url": "https://openjob.tech/jobs/micro1-bengali-transcription-expert-86d9/"
    },
    "source": "সূত্র: openjob.tech — ৬ ডিসেম্বর ২০২৬ যাচাই করা।"
  },
  {
    "deadline": null,
    "portalTag": null,
    "org": "Mercor · বিদেশি রিমোট",
    "title": "Bengali Transcription Expert – AI Trainer",
    "unverified": null,
    "badge": {
      "type": "open",
      "d": "চলমান",
      "t": "ডেডলাইন নেই"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "ডেডলাইন নেই (প্রকাশ: ১৬ অক্টোবর ২০২৬, এখনো খোলা)"
      },
      {
        "k": "ধরন",
        "v": "Contract · Remote"
      },
      {
        "k": "বেতন",
        "v": "$10–$11/hour"
      },
      {
        "k": "যোগ্যতা",
        "v": "Native Bengali — annotation/transcription অভিজ্ঞতা থাকলে অগ্রাধিকার"
      }
    ],
    "note": {
      "cls": "note",
      "html": "Jobgether নিশ্চিত করেছে — এই role Bangladesh থেকে করা যাবে (\"available from: Bangladesh\")।"
    },
    "stepsTitle": null,
    "steps": null,
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://jobgether.com/offer/6ad1eee949c73d7b9987af14-bengali-transcription-expert---ai-trainer",
        "text": "Apply করো →"
      }
    ],
    "bookmark": {
      "id": "remote-mercor",
      "title": "Bengali Transcription Expert – AI Trainer — Mercor",
      "meta": "বিদেশি রিমোট জব · $10–$11/hour",
      "url": "https://jobgether.com/offer/6ad1eee949c73d7b9987af14-bengali-transcription-expert---ai-trainer"
    },
    "source": "সূত্র: jobgether.com (Mercor-এর listing) — ৬ ডিসেম্বর ২০২৬ যাচাই করা।"
  },
  {
    "deadline": null,
    "portalTag": null,
    "org": "micro1 · বিদেশি রিমোট",
    "title": "Food Delivery AI Response Evaluator",
    "unverified": null,
    "badge": {
      "type": "open",
      "d": "চলমান",
      "t": "ডেডলাইন নেই"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "ডেডলাইন নেই (৬ ডিসেম্বর ২০২৬ খোলা যাচাই করা)"
      },
      {
        "k": "ধরন",
        "v": "Contract · Remote"
      },
      {
        "k": "বেতন",
        "v": "$10–$30/hour"
      },
      {
        "k": "অভিজ্ঞতা",
        "v": "আগের AI অভিজ্ঞতা লাগবে না"
      }
    ],
    "note": {
      "cls": "note",
      "html": "তবে listing-এ food delivery, hospitality বা customer service-এ কাজের প্রমাণিত অভিজ্ঞতা চাওয়া হয়েছে।"
    },
    "stepsTitle": null,
    "steps": null,
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://openjob.tech/jobs/micro1-food-delivery-ai-response-evaluator-a7fe/",
        "text": "Apply করো →"
      }
    ],
    "bookmark": {
      "id": "remote-micro1-food",
      "title": "Food Delivery AI Response Evaluator — micro1",
      "meta": "বিদেশি রিমোট জব · $10–$30/hour",
      "url": "https://openjob.tech/jobs/micro1-food-delivery-ai-response-evaluator-a7fe/"
    },
    "source": "সূত্র: openjob.tech — ৬ ডিসেম্বর ২০২৬ যাচাই করা।"
  },
  {
    "deadline": null,
    "portalTag": null,
    "org": "AfterQuery · বিদেশি রিমোট",
    "title": "Voice Recording in English with a Bengali Accent",
    "unverified": null,
    "badge": {
      "type": "open",
      "d": "চলমান",
      "t": "ডেডলাইন নেই"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "ডেডলাইন নেই (২ ডিসেম্বর ২০২৬ খোলা যাচাই করা)"
      },
      {
        "k": "ধরন",
        "v": "Per-task gig — একবারের কাজ (~১৫ মিনিট)"
      },
      {
        "k": "পেমেন্ট",
        "v": "প্রতি recording $50"
      },
      {
        "k": "যোগ্যতা",
        "v": "স্বাভাবিক Bengali accent-এ English বলতে পারা + ফোনের mic"
      }
    ],
    "note": {
      "cls": "note warn-note",
      "html": "এটা বেতনের চাকরি না — একবারের paid recording task। প্রতি accent-এ মাত্র ৩–৫ জন speaker নেওয়া হয়, তাই জায়গা দ্রুত ভরে যায়। Listing-এ কোনো country restriction বলা হয়নি।"
    },
    "stepsTitle": null,
    "steps": null,
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://openjob.tech/jobs/afterquery-bengali-accent-english-voice-recording-756624/",
        "text": "Apply করো →"
      }
    ],
    "bookmark": {
      "id": "remote-afterquery",
      "title": "Voice Recording (Bengali Accent) — AfterQuery",
      "meta": "বিদেশি রিমোট জব · প্রতি recording $50",
      "url": "https://openjob.tech/jobs/afterquery-bengali-accent-english-voice-recording-756624/"
    },
    "source": "সূত্র: openjob.tech — ২ ডিসেম্বর ২০২৬ যাচাই করা।"
  },
  {
    "deadline": null,
    "portalTag": null,
    "org": "Geiger · বিদেশি রিমোট",
    "title": "Customer Advocate (Remote)",
    "unverified": null,
    "badge": {
      "type": "open",
      "d": "চলমান",
      "t": "ডেডলাইন নেই"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "ডেডলাইন নেই (প্রকাশ: ২ ডিসেম্বর ২০২৬)"
      },
      {
        "k": "ধরন",
        "v": "Full-time · Remote"
      },
      {
        "k": "বেতন",
        "v": "Listing-এ বেতন দেওয়া নেই"
      },
      {
        "k": "কাজের সময়",
        "v": "11:30am–8:00pm ET (US সময়)"
      }
    ],
    "note": {
      "cls": "note warn-note",
      "html": "⚠️ যোগ্যতা অনিশ্চিত: US কোম্পানির job — listing-এ Bangladesh থেকে আবেদন করা যাবে কিনা বলা হয়নি, এটা US-only হতে পারে। আবেদনের আগে listing-টা ভালো করে পড়ে নাও।"
    },
    "stepsTitle": null,
    "steps": null,
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://weworkremotely.com/remote-jobs/geiger-customer-advocate-remote-hours-11-30am-8-00pm-et",
        "text": "Apply করো →"
      }
    ],
    "bookmark": {
      "id": "remote-geiger",
      "title": "Customer Advocate (Remote) — Geiger",
      "meta": "বিদেশি রিমোট জব · যোগ্যতা অনিশ্চিত (US-only হতে পারে)",
      "url": "https://weworkremotely.com/remote-jobs/geiger-customer-advocate-remote-hours-11-30am-8-00pm-et"
    },
    "source": "সূত্র: weworkremotely.com — ৬ ডিসেম্বর ২০২৬ যাচাই করা।"
  }
];

export const scholarships: ScholarshipItem[] = [
  {
    "deadline": "2026-12-20T23:59:59+06:00",
    "portalTag": null,
    "org": "Prime Minister's Education Assistance Trust (PMEAT) — প্রধানমন্ত্রীর শিক্ষা সহায়তা ট্রাস্ট",
    "title": "ষষ্ঠ–দ্বাদশ শ্রেণি ও আলিম উপবৃত্তি ২০২৬ — প্রতিষ্ঠানের মাধ্যমে তথ্য এন্ট্রি",
    "unverified": null,
    "badge": {
      "type": "countdown"
    },
    "desc": null,
    "facts": [
      {
        "k": "ডেডলাইন",
        "v": "২০ ডিসেম্বর ২০২৬ (প্রতিষ্ঠানের মাধ্যমে তথ্য এন্ট্রি/জমা)"
      },
      {
        "k": "কারা পাবে",
        "v": "সব ছাত্রী (১০০%) এবং কমপক্ষে ৪০% অসচ্ছল ও মেধাবী ছাত্র — ষষ্ঠ থেকে দ্বাদশ শ্রেণি ও আলিম"
      },
      {
        "k": "আবেদনের ধরন",
        "v": "নিজে অনলাইনে নয় — নিজের স্কুল/কলেজ/মাদরাসার প্রধানের মাধ্যমে তথ্য জমা দিতে হবে"
      }
    ],
    "note": {
      "cls": "note",
      "html": "ডিগ্রি (পাস) ও ফাজিলের অনলাইন আবেদন ৮ ডিসেম্বর শেষ হয়েছে — এখন ষষ্ঠ–দ্বাদশ ও আলিমের তথ্য এন্ট্রি চলছে প্রতিষ্ঠানের মাধ্যমে।"
    },
    "stepsTitle": "📝 কীভাবে আবেদন করবে — ধাপে ধাপে",
    "steps": [
      "নিজের <b>স্কুল/কলেজ/মাদরাসার প্রধান বা উপবৃত্তি ফোকাল শিক্ষকের</b> সঙ্গে যোগাযোগ করো।",
      "প্রতিষ্ঠান যে তথ্য/কাগজ চায় (জন্ম নিবন্ধন, অভিভাবকের তথ্যসহ) তা <b>২০ ডিসেম্বর ২০২৬-এর আগেই</b> জমা দাও।",
      "তোমার তথ্য প্রতিষ্ঠান HSP-MIS সফটওয়্যারে এন্ট্রি করেছে কিনা নিশ্চিত হয়ে নাও।"
    ],
    "links": [
      {
        "cls": "apply-btn",
        "href": "https://www.pmeat.gov.bd",
        "text": "PMEAT ওয়েবসাইট →"
      }
    ],
    "bookmark": {
      "id": "pmeat-school",
      "title": "PMEAT ষষ্ঠ–দ্বাদশ ও আলিম উপবৃত্তি ২০২৬",
      "meta": "স্কলারশিপ · ডেডলাইন ২০ ডিসেম্বর ২০২৬",
      "url": "https://www.pmeat.gov.bd"
    },
    "source": "সূত্র: শিক্ষা মন্ত্রণালয়ের নির্দেশনা (১২ ডিসেম্বর ২০২৬) — একাধিক সংবাদ সূত্রে একই তারিখ মিলিয়ে যাচাই করা (১৪ ডিসেম্বর ২০২৬)।"
  }
];

export const foreignScholarships: ScholarshipItem[] = [
  {
    "name": "Chevening",
    "place": "যুক্তরাজ্য (UK)",
    "go": "অফিসিয়াল সাইট →",
    "url": "https://www.chevening.org",
    "bookmark": {
      "id": "chevening",
      "title": "Chevening Scholarship",
      "meta": "বিদেশি স্কলারশিপ · যুক্তরাজ্য (UK)",
      "url": "https://www.chevening.org"
    }
  },
  {
    "name": "Commonwealth Scholarship",
    "place": "যুক্তরাজ্য (UK)",
    "go": "অফিসিয়াল সাইট →",
    "url": "https://cscuk.fcdo.gov.uk",
    "bookmark": {
      "id": "commonwealth",
      "title": "Commonwealth Scholarship",
      "meta": "বিদেশি স্কলারশিপ · যুক্তরাজ্য (UK)",
      "url": "https://cscuk.fcdo.gov.uk"
    }
  },
  {
    "name": "MEXT",
    "place": "জাপান",
    "go": "অফিসিয়াল সাইট →",
    "url": "https://www.studyinjapan.go.jp",
    "bookmark": {
      "id": "mext",
      "title": "MEXT Scholarship",
      "meta": "বিদেশি স্কলারশিপ · জাপান",
      "url": "https://www.studyinjapan.go.jp"
    }
  },
  {
    "name": "DAAD",
    "place": "জার্মানি",
    "go": "অফিসিয়াল সাইট →",
    "url": "https://www.daad.de",
    "bookmark": {
      "id": "daad",
      "title": "DAAD Scholarship",
      "meta": "বিদেশি স্কলারশিপ · জার্মানি",
      "url": "https://www.daad.de"
    }
  },
  {
    "name": "Erasmus Mundus",
    "place": "ইউরোপ",
    "go": "অফিসিয়াল সাইট →",
    "url": "https://erasmus-plus.ec.europa.eu",
    "bookmark": {
      "id": "erasmus",
      "title": "Erasmus Mundus",
      "meta": "বিদেশি স্কলারশিপ · ইউরোপ",
      "url": "https://erasmus-plus.ec.europa.eu"
    }
  },
  {
    "name": "Australia Awards",
    "place": "অস্ট্রেলিয়া",
    "go": "অফিসিয়াল সাইট →",
    "url": "https://www.australiaawards.gov.au",
    "bookmark": {
      "id": "ausawards",
      "title": "Australia Awards",
      "meta": "বিদেশি স্কলারশিপ · অস্ট্রেলিয়া",
      "url": "https://www.australiaawards.gov.au"
    }
  },
  {
    "name": "Türkiye Burslari",
    "place": "তুরস্ক",
    "go": "অফিসিয়াল সাইট →",
    "url": "https://www.turkiyeburslari.gov.tr",
    "bookmark": {
      "id": "turkiye",
      "title": "Türkiye Burslari",
      "meta": "বিদেশি স্কলারশিপ · তুরস্ক",
      "url": "https://www.turkiyeburslari.gov.tr"
    }
  },
  {
    "name": "CSC (Chinese Government Scholarship)",
    "place": "চীন",
    "go": "অফিসিয়াল সাইট →",
    "url": "https://www.campuschina.org",
    "bookmark": {
      "id": "csc",
      "title": "CSC — Chinese Government Scholarship",
      "meta": "বিদেশি স্কলারশিপ · চীন",
      "url": "https://www.campuschina.org"
    }
  }
];

export const courses: CourseItem[] = [
  {
    "cat": "programming",
    "search": "cs50 harvard computer science programming কোডিং প্রোগ্রামিং",
    "meta": "💻 প্রোগ্রামিং",
    "free": "ফ্রি",
    "title": "CS50x 2026: CS50's Introduction to Computer Science",
    "org": "🏛️ Harvard University",
    "desc": "বিশ্বের সবচেয়ে জনপ্রিয় কম্পিউটার সায়েন্স কোর্স — Scratch, C, Python, SQL আর ওয়েব ডেভেলপমেন্টের ভিত্তি একসাথে। Harvard-এর নিজের সাইটে ফ্রি সার্টিফিকেটও পাওয়া যায়।",
    "url": "https://www.classcentral.com/course/independent-cs50x-2026-cs50-s-introduction-to-computer-science-535608",
    "linkText": "কোর্স দেখো →"
  },
  {
    "cat": "programming",
    "search": "python programming for everybody michigan coursera পাইথন প্রোগ্রামিং",
    "meta": "💻 প্রোগ্রামিং",
    "free": "ফ্রি",
    "title": "Programming for Everybody (Getting Started with Python)",
    "org": "🏛️ University of Michigan · Coursera",
    "desc": "একদম শূন্য থেকে Python শেখার সবচেয়ে সহজ শুরু — আগে কোনো কোডিং জানা না থাকলেও চলবে। Dr. Chuck-এর বিখ্যাত বিগিনার-বান্ধব কোর্স।",
    "url": "https://www.classcentral.com/course/coursera-python-4319",
    "linkText": "কোর্স দেখো →"
  },
  {
    "cat": "programming",
    "search": "python for everybody exploring information data পাইথন ডেটা",
    "meta": "💻 প্রোগ্রামিং",
    "free": "ফ্রি",
    "title": "Python for Everybody — Exploring Information",
    "org": "🏛️ University of Michigan",
    "desc": "Python-এর বেসিকের পরের ধাপ — ফাইল, রেগুলার এক্সপ্রেশন, ওয়েব সার্ভিস আর ডেটাবেস নিয়ে হাতে-কলমে কাজ শেখা যায়।",
    "url": "https://www.classcentral.com/course/independent-python-for-everybody-exploring-information-7363",
    "linkText": "কোর্স দেখো →"
  },
  {
    "cat": "ai",
    "search": "elements of ai helsinki artificial intelligence এআই কৃত্রিম বুদ্ধিমত্তা",
    "meta": "🤖 AI ও ডেটা",
    "free": "ফ্রি",
    "title": "Elements of AI",
    "org": "🏛️ University of Helsinki",
    "desc": "কোডিং বা জটিল গণিত ছাড়াই AI আসলে কী, কী পারে আর কী পারে না — সহজ ভাষায় বোঝার সেরা কোর্স। শেষ করলে ফ্রি সার্টিফিকেটও মেলে।",
    "url": "https://www.classcentral.com/course/independent-elements-of-ai-12469",
    "linkText": "কোর্স দেখো →"
  },
  {
    "cat": "ai",
    "search": "machine learning stanford andrew ng coursera মেশিন লার্নিং",
    "meta": "🤖 AI ও ডেটা",
    "free": "ফ্রি",
    "title": "Machine Learning",
    "org": "🏛️ Stanford University · Coursera",
    "desc": "Andrew Ng-এর কিংবদন্তি কোর্স — মেশিন লার্নিং, ডেটা মাইনিং আর স্ট্যাটিস্টিক্যাল প্যাটার্ন রিকগনিশনের মজবুত ভিত্তি গড়ার জন্য।",
    "url": "https://www.classcentral.com/course/machine-learning-835",
    "linkText": "কোর্স দেখো →"
  },
  {
    "cat": "ai",
    "search": "cs50 artificial intelligence python harvard edx এআই পাইথন",
    "meta": "🤖 AI ও ডেটা",
    "free": "ফ্রি",
    "title": "CS50's Introduction to Artificial Intelligence with Python",
    "org": "🏛️ Harvard University · edX",
    "desc": "Python দিয়ে আধুনিক AI-এর ভিত্তি — সার্চ অ্যালগরিদম, মেশিন লার্নিং, নিউরাল নেটওয়ার্ক আর NLP, হাতে-কলমে প্রজেক্টসহ।",
    "url": "https://www.classcentral.com/course/artificial-intelligence-harvard-university-cs50-s-18122",
    "linkText": "কোর্স দেখো →"
  },
  {
    "cat": "ai",
    "search": "google data analytics coursera ডেটা অ্যানালিটিক্স গুগল",
    "meta": "🤖 AI ও ডেটা",
    "free": "ফ্রি",
    "title": "Google Data Analytics",
    "org": "🏛️ Google · Coursera",
    "desc": "ডেটা অ্যানালিটিক্সে ক্যারিয়ার শুরুর প্রস্তুতি — স্প্রেডশিট, SQL, Python আর Tableau দিয়ে ডেটা পরিষ্কার, বিশ্লেষণ আর ভিজ্যুয়ালাইজ করা। ডিগ্রি বা অভিজ্ঞতা লাগবে না।",
    "url": "https://www.classcentral.com/course/google-data-analytics-566899",
    "linkText": "কোর্স দেখো →"
  },
  {
    "cat": "english",
    "search": "exploring english language culture british council ইংরেজি শেখা",
    "meta": "🗣️ ইংরেজি",
    "free": "ফ্রি",
    "title": "Exploring English: Language and Culture",
    "org": "🏛️ British Council · FutureLearn",
    "desc": "ব্রিটিশ জীবন ও সংস্কৃতি জানতে জানতে ইংরেজি ভাষার দক্ষতা বাড়ানোর কোর্স — ইন্টারমিডিয়েট পর্যায়ের শিক্ষার্থীদের জন্য।",
    "url": "https://www.classcentral.com/course/explore-english-language-culture-2135",
    "linkText": "কোর্স দেখো →"
  },
  {
    "cat": "english",
    "search": "english for the workplace british council job চাকরি ইংরেজি",
    "meta": "🗣️ ইংরেজি",
    "free": "ফ্রি",
    "title": "English for the Workplace",
    "org": "🏛️ British Council · FutureLearn",
    "desc": "চাকরি খোঁজা আর কর্মক্ষেত্রে চলার মতো ইংরেজি — চাকরির বিজ্ঞাপন বোঝা, ইন্টারভিউ আর অফিসের কথোপকথনের ভাষা শেখা যায়।",
    "url": "https://www.classcentral.com/course/workplace-english-6911",
    "linkText": "কোর্স দেখো →"
  },
  {
    "cat": "english",
    "search": "english skills for learning open university academic ইংরেজি একাডেমিক",
    "meta": "🗣️ ইংরেজি",
    "free": "ফ্রি",
    "title": "English: Skills for Learning",
    "org": "🏛️ The Open University · OpenLearn",
    "desc": "বিশ্ববিদ্যালয় পর্যায়ের পড়াশোনার জন্য ইংরেজি পড়া ও লেখার দক্ষতা — একাডেমিক রিডিং, নোট করা আর প্রবন্ধ লেখার কৌশল।",
    "url": "https://www.classcentral.com/course/openlearn-education-development-english-skills-learning-95451",
    "linkText": "কোর্স দেখো →"
  },
  {
    "cat": "business",
    "search": "fundamentals of digital marketing maryland coursera ডিজিটাল মার্কেটিং ব্যবসা",
    "meta": "💼 ব্যবসা",
    "free": "ফ্রি",
    "title": "Fundamentals of Digital Marketing",
    "org": "🏛️ University of Maryland · Coursera",
    "desc": "ডিজিটাল অর্থনীতি কীভাবে কাজ করে আর ই-কমার্স ও সোশ্যাল মিডিয়া মার্কেটিংয়ে সফল হওয়ার মূল ধারণাগুলো — SEO, অনলাইন বিজ্ঞাপন আর অ্যানালিটিক্সসহ।",
    "url": "https://www.classcentral.com/course/coursera-fundamentals-of-digital-marketing-smiths-copy-416500",
    "linkText": "কোর্স দেখো →"
  },
  {
    "cat": "business",
    "search": "financial markets yale coursera finance অর্থ বাজার ব্যবসা",
    "meta": "💼 ব্যবসা",
    "free": "ফ্রি",
    "title": "Financial Markets",
    "org": "🏛️ Yale University · Coursera",
    "desc": "নোবেলজয়ী অর্থনীতিবিদ Robert Shiller-এর কোর্স — শেয়ার বাজার, ব্যাংক, বীমা আর ঝুঁকি ব্যবস্থাপনা কীভাবে কাজ করে, সহজ করে বোঝানো হয়েছে।",
    "url": "https://www.classcentral.com/course/coursera-financial-markets-global-912",
    "linkText": "কোর্স দেখো →"
  },
  {
    "cat": "design",
    "search": "google ux design coursera figma ডিজাইন ইউএক্স",
    "meta": "🎨 ডিজাইন",
    "free": "ফ্রি",
    "title": "Google UX Design",
    "org": "🏛️ Google · Coursera",
    "desc": "UX ডিজাইনে ক্যারিয়ারের প্রস্তুতি — ব্যবহারকারী বোঝা, ওয়্যারফ্রেম, আর Figma-তে হাই-ফিডেলিটি প্রোটোটাইপ বানানো; শেষে নিজের পোর্টফোলিও তৈরি হবে।",
    "url": "https://www.classcentral.com/course/google-ux-design-567067",
    "linkText": "কোর্স দেখো →"
  },
  {
    "cat": "design",
    "search": "responsive web design freecodecamp html css ওয়েব ডিজাইন",
    "meta": "🎨 ডিজাইন",
    "free": "ফ্রি",
    "title": "Responsive Web Design",
    "org": "🏛️ freeCodeCamp",
    "desc": "HTML আর CSS দিয়ে ওয়েবসাইট বানানো ও সাজানো — Flexbox, Grid আর রেসপন্সিভ লেআউট প্রজেক্ট করে করে শেখা যায়। শেষ করলে ফ্রি সার্টিফিকেট মেলে।",
    "url": "https://www.classcentral.com/course/freecodecamp-2022-responsive-web-design-293801",
    "linkText": "কোর্স দেখো →"
  }
];

export const books: BookItem[] = [
  {
    "bclass": "ssc",
    "search": "বাংলা সাহিত্য bangla sahitya literature",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "বাংলা সাহিত্য",
    "desc": "বাংলা ১ম পত্র · বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/1EL_DZGQXh-w2qVVlHKo_BWOXkiPWGF3R/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "ssc",
    "search": "বাংলা সহপাঠ bangla sohopath",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "বাংলা সহপাঠ",
    "desc": "বাংলা ১ম পত্র · বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/1uNspy7qUYc8I8WffkaEVt9caBGlS_LCG/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "ssc",
    "search": "ব্যাকরণ ও নির্মিতি bangla grammar byakoron nirmiti",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "ব্যাকরণ ও নির্মিতি",
    "desc": "বাংলা ২য় পত্র · বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/14pcG6SDel6AUzrPZk2qzUjJb_9HYt-sg/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "ssc",
    "search": "english for today ইংরেজি",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "English For Today",
    "desc": "ইংরেজি ১ম পত্র · বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/1Y7ygihk1dAkbWcBbPG9oFU3F_CCZ1gGa/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "ssc",
    "search": "grammar and composition english ইংরেজি ব্যাকরণ",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "Grammar and Composition",
    "desc": "ইংরেজি ২য় পত্র · বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/1iVqQ5X3jw3UmnHKclSKkDyD4R2m9dY9J/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "ssc",
    "search": "গণিত math mathematics gonit",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "গণিত",
    "desc": "বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/1IuuYwHXUpTGHOpumKq-x6Th4h2xf1b9s/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "ssc",
    "search": "উচ্চতর গণিত higher math ucchotor gonit",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "উচ্চতর গণিত",
    "desc": "বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/1U_q1wBTUS1ngtfqRr21LB-nQGjxXrrsA/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "ssc",
    "search": "তথ্য ও যোগাযোগ প্রযুক্তি ict tottho jogajog projukti",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "তথ্য ও যোগাযোগ প্রযুক্তি",
    "desc": "বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/10DYq8yuMb3tgWgTZ7fXx_KThABOUJR6k/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "ssc",
    "search": "বিজ্ঞান science biggan",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "বিজ্ঞান",
    "desc": "বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/12dYZXPKDogQyp5QJUslpUB8QMJmXxLts/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "ssc",
    "search": "পদার্থবিজ্ঞান physics podartho biggan",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "পদার্থবিজ্ঞান",
    "desc": "বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/121GCSD2909n-ETowJfdtzqOoVcdAe9Fx/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "ssc",
    "search": "রসায়ন chemistry rosayon",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "রসায়ন",
    "desc": "বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/1m2QJVWBp1da99iU6GH-u0IldYflZuCFR/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "ssc",
    "search": "জীববিজ্ঞান biology jib biggan",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "জীববিজ্ঞান",
    "desc": "বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/1cbxXBB1uU4c7Q2rA54fpbmxVFSUKtZDA/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "ssc",
    "search": "হিসাববিজ্ঞান accounting hisab biggan",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "হিসাববিজ্ঞান",
    "desc": "বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/1cY77zp-vqOB2pPuVfyrFc2c8UHpt11Qk/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "ssc",
    "search": "ফিন্যান্স ও ব্যাংকিং finance banking",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "ফিন্যান্স ও ব্যাংকিং",
    "desc": "বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/1hUOZbxt7PhoCl_GIOFpBAGtUNMHRgfg_/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "ssc",
    "search": "অর্থনীতি economics orthoniti",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "অর্থনীতি",
    "desc": "বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/1aJVfyY6oBBqmbgcdIqD4LLggt4ULZLWe/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "ssc",
    "search": "পৌরনীতি ও নাগরিকতা civics pouroniti nagorikota",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "পৌরনীতি ও নাগরিকতা",
    "desc": "বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/12pHjW5lhDAuOjsfziQbFTX5wpPJwt7Tm/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "ssc",
    "search": "ভূগোল ও পরিবেশ geography bhugol poribesh",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "ভূগোল ও পরিবেশ",
    "desc": "বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/1Z0mkg4diaC-7Xaab3dEeCeHrqrx_flx_/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "ssc",
    "search": "বাংলাদেশের ইতিহাস ও বিশ্বসভ্যতা history bangladesh itihas",
    "meta": "নবম-দশম শ্রেণি · SSC",
    "title": "বাংলাদেশের ইতিহাস ও বিশ্বসভ্যতা",
    "desc": "বাংলা ভার্সন · ২০২৬ সংস্করণ",
    "url": "https://drive.google.com/file/d/14zEZ5cHXoJMAVeaGmlD0fpEYVnqYIkW0/view?usp=drive_link",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "hsc",
    "search": "সাহিত্যপাঠ sahityapath bangla literature",
    "meta": "একাদশ-দ্বাদশ শ্রেণি · HSC",
    "title": "সাহিত্যপাঠ",
    "desc": "বাংলা ১ম পত্র · NCTB",
    "url": "https://drive.egovcloud.gov.bd/index.php/s/U7e30Ou8ftha0MQ/download",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "hsc",
    "search": "সহপাঠ sahopath bangla literature",
    "meta": "একাদশ-দ্বাদশ শ্রেণি · HSC",
    "title": "সহপাঠ",
    "desc": "বাংলা ১ম পত্র · NCTB (সহপাঠ)",
    "url": "https://drive.egovcloud.gov.bd/index.php/s/6HZ1Sxjng3JbLWX/download",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "hsc",
    "search": "English for Today english textbook",
    "meta": "একাদশ-দ্বাদশ শ্রেণি · HSC",
    "title": "English for Today",
    "desc": "ইংরেজি ১ম পত্র · NCTB",
    "url": "https://drive.egovcloud.gov.bd/index.php/s/kWFtjEaSVKP8biY/download",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "hsc",
    "search": "তথ্য ও যোগাযোগ প্রযুক্তি ict computer",
    "meta": "একাদশ-দ্বাদশ শ্রেণি · HSC",
    "title": "তথ্য ও যোগাযোগ প্রযুক্তি",
    "desc": "তথ্য ও যোগাযোগ প্রযুক্তি · NCTB",
    "url": "https://drive.egovcloud.gov.bd/index.php/s/ZsvSVxyvPlKjwTS/download",
    "linkText": "⬇ ডাউনলোড"
  },
  {
    "bclass": "hsc",
    "search": "ict english version computer",
    "meta": "একাদশ-দ্বাদশ শ্রেণি · HSC",
    "title": "তথ্য ও যোগাযোগ প্রযুক্তি (ইংলিশ ভার্সন)",
    "desc": "ICT · English Version · NCTB",
    "url": "https://drive.egovcloud.gov.bd/index.php/s/Wrvq9ySoMHCFz1Q/download",
    "linkText": "⬇ ডাউনলোড"
  }
];

export const admission: unknown[] = [
  {
    "cat": "gen",
    "name": "ঢাকা বিশ্ববিদ্যালয় dhaka university du ঢাবি",
    "dates": "2026-12-05,2026-12-12,2026-12-19,2026-12-22,2026-12-26",
    "end": "2026-12-26",
    "time": "11:00",
    "hname": "ঢাকা বিশ্ববিদ্যালয়",
    "hdate": "১২ ডিসেম্বর ২০২৬",
    "url": "https://admission.eis.du.ac.bd",
    "catLabel": "🎓 সাধারণ",
    "daysLabel": "আর ৬ দিন বাকি",
    "title": "ঢাকা বিশ্ববিদ্যালয়",
    "en": "Dhaka University · DU",
    "dateHtml": "১২ ডিসেম্বর ২০২৬",
    "detail": "বিজ্ঞান ইউনিট — ১২ ডিসেম্বর · কলা, আইন ও সামাজিক বিজ্ঞান — ১৯ ডিসেম্বর · চারুকলা — ২২ ডিসেম্বর · ব্যবসায় শিক্ষা — ২৬ ডিসেম্বর · IBA — ৫ ডিসেম্বর (শেষ)",
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://admission.eis.du.ac.bd"
  },
  {
    "cat": "med",
    "name": "মেডিকেল medical mbbs bds ডেন্টাল dgme",
    "dates": "2026-12-18",
    "end": "2026-12-18",
    "time": "10:00",
    "hname": "মেডিকেল ভর্তি — MBBS / BDS",
    "hdate": "১৮ ডিসেম্বর ২০২৬",
    "url": "https://dgme.teletalk.com.bd",
    "catLabel": "🩺 মেডিকেল",
    "daysLabel": "আর ১২ দিন বাকি",
    "title": "মেডিকেল ভর্তি — MBBS / BDS",
    "en": "Medical Admission · MBBS & BDS",
    "dateHtml": "১৮ ডিসেম্বর ২০২৬",
    "detail": "পরীক্ষার সময়: সকাল ১০:০০ – ১১:১৫",
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://dgme.teletalk.com.bd"
  },
  {
    "cat": "gen",
    "name": "জগন্নাথ বিশ্ববিদ্যালয় jagannath university jnu জবি",
    "dates": "2027-01-01,2027-01-08,2027-01-15,2027-01-22",
    "end": "2027-01-23",
    "time": "11:00",
    "hname": "জগন্নাথ বিশ্ববিদ্যালয়",
    "hdate": "১ জানুয়ারি ২০২৭",
    "url": "https://admission.jnu.ac.bd",
    "catLabel": "🎓 সাধারণ",
    "daysLabel": "আর ২৬ দিন বাকি",
    "title": "জগন্নাথ বিশ্ববিদ্যালয়",
    "en": "Jagannath University · JnU",
    "dateHtml": "১ জানুয়ারি ২০২৭",
    "detail": "A ইউনিট — ১ জানুয়ারি · E ইউনিট — ৮ জানুয়ারি · B ইউনিট — ১৫ জানুয়ারি · C ও D ইউনিট — ২২–২৩ জানুয়ারি ২০২৭",
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://admission.jnu.ac.bd"
  },
  {
    "cat": "gen",
    "name": "বাংলাদেশ ইউনিভার্সিটি অব প্রফেশনালস bangladesh university of professionals bup বিইউপি",
    "dates": "2027-01-01,2027-01-02,2027-01-08,2027-01-09",
    "end": "2027-01-09",
    "time": "11:00",
    "hname": "বাংলাদেশ ইউনিভার্সিটি অব প্রফেশনালস",
    "hdate": "১ জানুয়ারি ২০২৭",
    "url": "https://bup.edu.bd",
    "catLabel": "🎓 সাধারণ",
    "daysLabel": "আর ২৬ দিন বাকি",
    "title": "বাংলাদেশ ইউনিভার্সিটি অব প্রফেশনালস",
    "en": "Bangladesh University of Professionals · BUP",
    "dateHtml": "১ জানুয়ারি ২০২৭",
    "detail": "পরীক্ষা: ১, ২, ৮ ও ৯ জানুয়ারি ২০২৭ (ইউনিটভিত্তিক)",
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://bup.edu.bd"
  },
  {
    "cat": "cluster",
    "name": "কৃষি গুচ্ছ agriculture cluster agri কৃষি বিশ্ববিদ্যালয়",
    "dates": "2027-01-02",
    "end": "2027-01-02",
    "time": "11:00",
    "hname": "কৃষি গুচ্ছ ভর্তি",
    "hdate": "২ জানুয়ারি ২০২৭",
    "url": "https://admission-agri.org",
    "catLabel": "🧩 গুচ্ছ",
    "daysLabel": "আর ২৭ দিন বাকি",
    "title": "কৃষি গুচ্ছ ভর্তি",
    "en": "Agriculture Cluster Admission",
    "dateHtml": "২ জানুয়ারি ২০২৭<span class=\"adm-tent\">সম্ভাব্য</span>",
    "detail": "কৃষি বিশ্ববিদ্যালয়গুলোর গুচ্ছ ভর্তি পরীক্ষা",
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://admission-agri.org"
  },
  {
    "cat": "eng",
    "name": "খুলনা প্রকৌশল khulna university of engineering kuet কুয়েট",
    "dates": "2027-01-08",
    "end": "2027-01-08",
    "time": "10:00",
    "hname": "খুলনা প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয়",
    "hdate": "৮ জানুয়ারি ২০২৭",
    "url": "https://admission.kuet.ac.bd",
    "catLabel": "⚙️ ইঞ্জিনিয়ারিং",
    "daysLabel": "আর ৩৩ দিন বাকি",
    "title": "খুলনা প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয়",
    "en": "Khulna University of Engineering & Technology · KUET",
    "dateHtml": "৮ জানুয়ারি ২০২৭",
    "detail": null,
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://admission.kuet.ac.bd"
  },
  {
    "cat": "gen",
    "name": "জাহাঙ্গীরনগর বিশ্ববিদ্যালয় jahangirnagar university ju জাবি",
    "dates": "2027-01-10",
    "end": "2027-01-21",
    "time": "11:00",
    "hname": "জাহাঙ্গীরনগর বিশ্ববিদ্যালয়",
    "hdate": "১০ – ২১ জানুয়ারি ২০২৭",
    "url": "https://admission.juniv.edu",
    "catLabel": "🎓 সাধারণ",
    "daysLabel": "আর ৩৫ দিন বাকি",
    "title": "জাহাঙ্গীরনগর বিশ্ববিদ্যালয়",
    "en": "Jahangirnagar University · JU",
    "dateHtml": "১০ – ২১ জানুয়ারি ২০২৭<span class=\"adm-tent\">সম্ভাব্য</span>",
    "detail": "ইউনিটভিত্তিক চূড়ান্ত তারিখ পরে জানানো হবে",
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://admission.juniv.edu"
  },
  {
    "cat": "eng",
    "name": "চট্টগ্রাম প্রকৌশল chittagong university of engineering cuet চুয়েট",
    "dates": "2027-01-23",
    "end": "2027-01-23",
    "time": "10:00",
    "hname": "চট্টগ্রাম প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয়",
    "hdate": "২৩ জানুয়ারি ২০২৭",
    "url": "https://www.cuet.ac.bd",
    "catLabel": "⚙️ ইঞ্জিনিয়ারিং",
    "daysLabel": "আর ৪৮ দিন বাকি",
    "title": "চট্টগ্রাম প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয়",
    "en": "Chittagong University of Engineering & Technology · CUET",
    "dateHtml": "২৩ জানুয়ারি ২০২৭<span class=\"adm-tent\">সম্ভাব্য</span>",
    "detail": null,
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://www.cuet.ac.bd"
  },
  {
    "cat": "gen",
    "name": "শাহজালাল বিজ্ঞান ও প্রযুক্তি shahjalal university sust সাস্ট",
    "dates": "2027-01-26",
    "end": "2027-01-27",
    "time": "11:00",
    "hname": "শাহজালাল বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়",
    "hdate": "২৬ – ২৭ জানুয়ারি ২০২৭",
    "url": "https://www.sust.edu",
    "catLabel": "🎓 সাধারণ",
    "daysLabel": "আর ৫১ দিন বাকি",
    "title": "শাহজালাল বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়",
    "en": "Shahjalal University of Science and Technology · SUST",
    "dateHtml": "২৬ – ২৭ জানুয়ারি ২০২৭<span class=\"adm-tent\">সম্ভাব্য</span>",
    "detail": null,
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://www.sust.edu"
  },
  {
    "cat": "eng",
    "name": "রাজশাহী প্রকৌশল rajshahi university of engineering ruet রুয়েট",
    "dates": "2027-01-28",
    "end": "2027-01-28",
    "time": "10:00",
    "hname": "রাজশাহী প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয়",
    "hdate": "২৮ জানুয়ারি ২০২৭",
    "url": "https://www.ruet.ac.bd",
    "catLabel": "⚙️ ইঞ্জিনিয়ারিং",
    "daysLabel": "আর ৫৩ দিন বাকি",
    "title": "রাজশাহী প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয়",
    "en": "Rajshahi University of Engineering & Technology · RUET",
    "dateHtml": "২৮ জানুয়ারি ২০২৭",
    "detail": null,
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://www.ruet.ac.bd"
  },
  {
    "cat": "eng",
    "name": "বাংলাদেশ টেক্সটাইল bangladesh university of textiles butex বুটেক্স",
    "dates": "2027-01-29",
    "end": "2027-01-29",
    "time": "10:00",
    "hname": "বাংলাদেশ টেক্সটাইল বিশ্ববিদ্যালয়",
    "hdate": "২৯ জানুয়ারি ২০২৭",
    "url": "https://www.butex.edu.bd",
    "catLabel": "⚙️ ইঞ্জিনিয়ারিং",
    "daysLabel": "আর ৫৪ দিন বাকি",
    "title": "বাংলাদেশ টেক্সটাইল বিশ্ববিদ্যালয়",
    "en": "Bangladesh University of Textiles · BUTEX",
    "dateHtml": "২৯ জানুয়ারি ২০২৭",
    "detail": null,
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://www.butex.edu.bd"
  },
  {
    "cat": "gen",
    "name": "চট্টগ্রাম বিশ্ববিদ্যালয় university of chittagong cu চবি",
    "dates": "2027-01-29,2027-01-30,2027-02-03,2027-02-04,2027-02-05,2027-02-06,2027-02-08",
    "end": "2027-02-08",
    "time": "11:00",
    "hname": "চট্টগ্রাম বিশ্ববিদ্যালয়",
    "hdate": "২৯ জানুয়ারি – ৮ ফেব্রুয়ারি ২০২৭",
    "url": "https://admission.cu.ac.bd",
    "catLabel": "🎓 সাধারণ",
    "daysLabel": "আর ৫৪ দিন বাকি",
    "title": "চট্টগ্রাম বিশ্ববিদ্যালয়",
    "en": "University of Chittagong · CU",
    "dateHtml": "২৯ জানুয়ারি – ৮ ফেব্রুয়ারি ২০২৭",
    "detail": "C — ২৯ জানুয়ারি · A — ৩০ জানুয়ারি · B1 — ৩ ফেব্রুয়ারি · B2 — ৪ ফেব্রুয়ারি · B — ৫ ফেব্রুয়ারি · D — ৬ ফেব্রুয়ারি · D1 — ৮ ফেব্রুয়ারি",
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://admission.cu.ac.bd"
  },
  {
    "cat": "eng",
    "name": "বাংলাদেশ প্রকৌশল বিশ্ববিদ্যালয় bangladesh university of engineering buet বুয়েট",
    "dates": "2027-02-01",
    "end": "2027-02-01",
    "time": "10:00",
    "hname": "বাংলাদেশ প্রকৌশল বিশ্ববিদ্যালয়",
    "hdate": "১ ফেব্রুয়ারি ২০২৭",
    "url": "https://www.buet.ac.bd",
    "catLabel": "⚙️ ইঞ্জিনিয়ারিং",
    "daysLabel": "আর ৫৭ দিন বাকি",
    "title": "বাংলাদেশ প্রকৌশল বিশ্ববিদ্যালয়",
    "en": "Bangladesh University of Engineering and Technology · BUET",
    "dateHtml": "১ ফেব্রুয়ারি ২০২৭",
    "detail": "আগের ১৬ জানুয়ারির তারিখ সার্কুলারে বদলে ১ ফেব্রুয়ারি হয়েছে",
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://www.buet.ac.bd"
  },
  {
    "cat": "gen",
    "name": "খুলনা বিশ্ববিদ্যালয় khulna university ku খুবি",
    "dates": "2027-02-04",
    "end": "2027-02-05",
    "time": "11:00",
    "hname": "খুলনা বিশ্ববিদ্যালয়",
    "hdate": "৪ – ৫ ফেব্রুয়ারি ২০২৭",
    "url": "https://ku.ac.bd",
    "catLabel": "🎓 সাধারণ",
    "daysLabel": "আর ৬০ দিন বাকি",
    "title": "খুলনা বিশ্ববিদ্যালয়",
    "en": "Khulna University · KU",
    "dateHtml": "৪ – ৫ ফেব্রুয়ারি ২০২৭",
    "detail": null,
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://ku.ac.bd"
  },
  {
    "cat": "gen",
    "name": "কুমিল্লা বিশ্ববিদ্যালয় comilla university cou কুবি",
    "dates": "2027-02-05,2027-02-06,2027-02-07",
    "end": "2027-02-07",
    "time": "11:00",
    "hname": "কুমিল্লা বিশ্ববিদ্যালয়",
    "hdate": "৫ ফেব্রুয়ারি ২০২৭",
    "url": "https://cou.ac.bd",
    "catLabel": "🎓 সাধারণ",
    "daysLabel": "আর ৬১ দিন বাকি",
    "title": "কুমিল্লা বিশ্ববিদ্যালয়",
    "en": "Comilla University · CoU",
    "dateHtml": "৫ ফেব্রুয়ারি ২০২৭",
    "detail": "A ইউনিট — ৫ ফেব্রুয়ারি · B ইউনিট — ৬ ফেব্রুয়ারি · C ইউনিট — ৭ ফেব্রুয়ারি ২০২৭",
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://cou.ac.bd"
  },
  {
    "cat": "eng",
    "name": "মিলিটারি ইনস্টিটিউট military institute of science mist এমআইএসটি",
    "dates": "2027-02-05,2027-02-06",
    "end": "2027-02-06",
    "time": "10:00",
    "hname": "মিলিটারি ইনস্টিটিউট অব সায়েন্স অ্যান্ড টেকনোলজি",
    "hdate": "৫ ফেব্রুয়ারি ২০২৭",
    "url": "https://mist.ac.bd",
    "catLabel": "⚙️ ইঞ্জিনিয়ারিং",
    "daysLabel": "আর ৬১ দিন বাকি",
    "title": "মিলিটারি ইনস্টিটিউট অব সায়েন্স অ্যান্ড টেকনোলজি",
    "en": "Military Institute of Science and Technology · MIST",
    "dateHtml": "৫ ফেব্রুয়ারি ২০২৭",
    "detail": "C ইউনিট — ৫ ফেব্রুয়ারি · A ও B ইউনিট — ৬ ফেব্রুয়ারি ২০২৭",
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://mist.ac.bd"
  },
  {
    "cat": "gen",
    "name": "রাজশাহী বিশ্ববিদ্যালয় university of rajshahi ru রাবি",
    "dates": "2027-02-12",
    "end": "2027-02-20",
    "time": "11:00",
    "hname": "রাজশাহী বিশ্ববিদ্যালয়",
    "hdate": "১২ – ২০ ফেব্রুয়ারি ২০২৭",
    "url": "https://admission.ru.ac.bd",
    "catLabel": "🎓 সাধারণ",
    "daysLabel": "আর ৬৮ দিন বাকি",
    "title": "রাজশাহী বিশ্ববিদ্যালয়",
    "en": "University of Rajshahi · RU",
    "dateHtml": "১২ – ২০ ফেব্রুয়ারি ২০২৭",
    "detail": null,
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://admission.ru.ac.bd"
  },
  {
    "cat": "cluster",
    "name": "gst গুচ্ছ cluster জিএসটি",
    "dates": "2027-03-19,2027-03-20,2027-03-21,2027-03-27",
    "end": "2027-03-27",
    "time": "11:00",
    "hname": "GST গুচ্ছ ভর্তি",
    "hdate": "১৯ মার্চ ২০২৭",
    "url": "https://gstadmission.ac.bd",
    "catLabel": "🧩 গুচ্ছ",
    "daysLabel": "আর ১০৩ দিন বাকি",
    "title": "GST গুচ্ছ ভর্তি",
    "en": "GST Cluster Admission · ২০+ বিশ্ববিদ্যালয়",
    "dateHtml": "১৯ মার্চ ২০২৭",
    "detail": "C ইউনিট — ১৯ মার্চ · B ইউনিট — ২০ মার্চ · A ইউনিট — ২১ মার্চ · আর্কিটেকচার ড্রয়িং — ২৭ মার্চ ২০২৭ (৫ ডিসেম্বরের অফিসিয়াল নোটিশ অনুযায়ী)",
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://gstadmission.ac.bd"
  },
  {
    "cat": "gen",
    "name": "জাতীয় বিশ্ববিদ্যালয় national university nu অনার্স",
    "dates": null,
    "end": null,
    "time": null,
    "hname": null,
    "hdate": null,
    "url": "https://www.nu.ac.bd/admissions",
    "catLabel": "🎓 সাধারণ",
    "daysLabel": "মেধা তালিকায় ভর্তি",
    "title": "জাতীয় বিশ্ববিদ্যালয়",
    "en": "National University · NU",
    "dateHtml": "ভর্তি পরীক্ষা হয় না",
    "detail": "SSC ও HSC-র ফলাফলের ভিত্তিতে মেধা তালিকায় ভর্তি",
    "visitText": "University visit করতে এখানে ক্লিক করো →",
    "visitUrl": "https://www.nu.ac.bd/admissions"
  }
];
