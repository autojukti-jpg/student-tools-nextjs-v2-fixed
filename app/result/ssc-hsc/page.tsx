"use client";

import { Fragment, useCallback, useEffect, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import {
  EBR_API,
  RES_BAD_RESPONSE,
  RES_NET_ERR,
  btnGhostCls,
  btnPrimaryCls,
  digitsOnly,
  inputCls,
  isObj,
  labelCls,
  prettyKey,
  ErrorBox,
  LoadingBox,
  OfficialLink,
  PrintButton,
  PrintStyles,
  PrivacyNote,
} from "@/lib/result-shared";
import { bnToEn } from "@/lib/digits";
import { asset } from "@/lib/asset";
import { track } from "@/lib/track";

/*
 * SSC / HSC রেজাল্ট — শিক্ষা বোর্ড। রোল + রেজিস্ট্রেশন নম্বর +
 * ছবির Captcha লাগে।
 * ফ্লো পুরনো ট্যাব-ওয়ালা পাতা থেকে হুবহু নেওয়া।
 */

type EbrExam = "ssc" | "hsc";
type EbrData = Record<string, unknown>;

const BOARDS: { value: string; label: string }[] = [
  { value: "dhaka", label: "ঢাকা" },
  { value: "barisal", label: "বরিশাল" },
  { value: "chittagong", label: "চট্টগ্রাম" },
  { value: "comilla", label: "কুমিল্লা" },
  { value: "dinajpur", label: "দিনাজপুর" },
  { value: "jessore", label: "যশোর" },
  { value: "rajshahi", label: "রাজশাহী" },
  { value: "sylhet", label: "সিলেট" },
  { value: "mymensingh", label: "ময়মনসিংহ" },
  { value: "madrasah", label: "মাদ্রাসা" },
  { value: "tec", label: "টেকনিক্যাল" },
];

const EBR_YEARS = ["2024", "2025", "2026"];

/*
 * বোর্ডের "Web Based Result Publication System" layout-এর মতো SSC/HSC
 * result card — green (#2E7D32) header, Student Information Summary,
 * Subject-wise Grade/Marks, Continuous Assessment — zebra striping সহ।
 * API-র field name-গুলো ভিন্ন হতে পারে, তাই candidate key দিয়ে scan করা;
 * না পেলে সেই ঘর [NOT SHOWN] / "—" দেখায়।
 */

type InfoRow = { label: string; value: string };
type SubjectRow = { code: string; name: string; grade: string; ca: boolean };

const INFO_FIELDS: { label: string; keys: string[] }[] = [
  { label: "Roll No", keys: ["rollno", "roll", "roll_number", "rol"] },
  { label: "Registration No", keys: ["regno", "registrationno", "registration", "reg", "reg_number"] },
  { label: "Student Name", keys: ["studentname", "name", "student", "candidate_name", "candidatename"] },
  { label: "Father Name", keys: ["fathername", "fathers_name", "father", "fathersname"] },
  { label: "Mother Name", keys: ["mothername", "mothers_name", "mother", "mothersname"] },
  { label: "Board", keys: ["board", "board_name"] },
  { label: "Session", keys: ["session", "year"] },
  { label: "Group", keys: ["group", "group_name", "division"] },
  { label: "Type", keys: ["type", "candidate_type", "candidateType"] },
  { label: "Gender", keys: ["gender", "sex"] },
  { label: "Date of Birth", keys: ["dob", "date_of_birth", "birthdate", "birth_date"] },
  { label: "Name of Institute", keys: ["institute", "institutename", "institution", "institute_name"] },
];

/* বোর্ডের CA (continuous assessment) সাবজেক্ট — শুধু 147 Physical Education
   আর 156 Career Education। 150 (Bangladesh and Global Studies) আর 154 (ICT)
   মূল বিষয়, CA নয়। */
const isCaSubject = (code: string, name: string) => {
  const n = parseInt(code.replace(/\D/g, ""), 10);
  if (n === 147 || n === 156) return true;
  return /physical education|career education/i.test(name);
};

/* object-এ candidate key খুঁজে value আনা (nested-ও এক level পর্যন্ত)। */
function pickField(data: EbrData, keys: string[]): string {
  const normKey = (k: string) => k.replace(/[_\s]/g, "").toLowerCase();
  const wanted = keys.map(normKey);
  const usable = (v: unknown) =>
    v !== null && v !== undefined && v !== "" && !Array.isArray(v);
  const find = (o: EbrData, fuzzy: boolean): string => {
    for (const [k, v] of Object.entries(o)) {
      if (!usable(v)) continue;
      const nk = normKey(k);
      const hit = fuzzy
        ? wanted.some((w) => w.length >= 5 && nk.indexOf(w) >= 0)
        : wanted.indexOf(nk) >= 0;
      if (hit) return isObj(v) ? JSON.stringify(v) : String(v);
    }
    return "";
  };
  const search = (fuzzy: boolean): string => {
    let val = find(data, fuzzy);
    if (val) return val;
    for (const v of Object.values(data)) {
      if (isObj(v)) {
        val = find(v, fuzzy);
        if (val) return val;
      }
    }
    return "";
  };
  /* আগে হুবহু মিল, না পেলে নামের অংশ মিলিয়ে (যেমন father_name, f_name)। */
  return search(false) || search(true);
}

/* বোর্ডের অফিসিয়াল subject নাম (স্ক্রিনশটের বানান হুবহু) — API নাম না দিলে
   code থেকে এই নাম বসবে, যাতে বানান সবসময় বোর্ডের মতোই থাকে। */
const SUBJECT_NAMES: Record<string, string> = {
  "101": "BANGLA",
  "107": "ENGLISH",
  "109": "MATHEMATICS",
  "110": "GEOGRAPHY AND ENVIRONMENT",
  "111": "ISLAM AND MORAL EDUCATION",
  "112": "HINDU RELIGION AND MORAL EDUCATION",
  "113": "BUDDHIST RELIGION AND MORAL EDUCATION",
  "114": "CHRISTIAN RELIGION AND MORAL EDUCATION",
  "121": "ARABIC",
  "123": "SANSKRIT",
  "124": "PALI",
  "126": "HIGHER MATHEMATICS",
  "127": "SCIENCE",
  "134": "AGRICULTURE STUDIES",
  "136": "PHYSICS",
  "137": "CHEMISTRY",
  "138": "BIOLOGY",
  "140": "CIVICS AND CITIZENSHIP",
  "143": "BUSINESS ENTREPRENEURSHIP",
  "146": "ACCOUNTING",
  "147": "PHYSICAL EDUCATION, HEALTH AND SPORTS",
  "148": "ARTS AND CRAFTS",
  "149": "MUSIC",
  "150": "BANGLADESH AND GLOBAL STUDIES",
  "151": "HOME SCIENCE",
  "152": "FINANCE AND BANKING",
  "153": "HISTORY OF BANGLADESH AND WORLD CIVILIZATION",
  "154": "INFORMATION AND COMMUNICATION TECHNOLOGY",
  "156": "CAREER EDUCATION",
};

/* HSC বিষয় কোড — SSC-র সাথে কিছু কোড মিলে যায় (109, 126, 129…),
   তাই HSC-তে আলাদা তালিকা। বোর্ডের Grade Sheet-এর বানান। */
const HSC_SUBJECT_NAMES: Record<string, string> = {
  "101": "BANGLA", "102": "BANGLA",
  "107": "ENGLISH", "108": "ENGLISH",
  "109": "ECONOMICS", "110": "ECONOMICS",
  "117": "SOCIOLOGY", "118": "SOCIOLOGY",
  "121": "LOGIC", "122": "LOGIC",
  "123": "PSYCHOLOGY", "124": "PSYCHOLOGY",
  "125": "GEOGRAPHY", "126": "GEOGRAPHY",
  "129": "STATISTICS", "130": "STATISTICS",
  "133": "ARABIC", "134": "ARABIC",
  "137": "SANSKRIT", "138": "SANSKRIT",
  "139": "PALI", "140": "PALI",
  "174": "PHYSICS", "175": "PHYSICS",
  "176": "CHEMISTRY", "177": "CHEMISTRY",
  "178": "BIOLOGY", "179": "BIOLOGY",
  "180": "ENGINEERING DRAWING AND WORKSHOP PRACTICE",
  "182": "ENGINEERING DRAWING AND WORKSHOP PRACTICE",
  "183": "ENGINEERING DRAWING AND WORKSHOP PRACTICE",
  "216": "LIGHT MUSIC", "217": "LIGHT MUSIC",
  "218": "CLASSICAL MUSIC", "219": "CLASSICAL MUSIC",
  "225": "ARTS AND CRAFTS", "226": "ARTS AND CRAFTS",
  "227": "DRAMA", "228": "DRAMA",
  "239": "AGRICULTURE", "240": "AGRICULTURE",
  "249": "ISLAMIC STUDIES", "250": "ISLAMIC STUDIES",
  "253": "ACCOUNTING", "254": "ACCOUNTING",
  "265": "HIGHER MATHEMATICS", "266": "HIGHER MATHEMATICS",
  "267": "ISLAMIC HISTORY AND CULTURE", "268": "ISLAMIC HISTORY AND CULTURE",
  "269": "CIVICS AND GOOD GOVERNANCE", "270": "CIVICS AND GOOD GOVERNANCE",
  "271": "SOCIAL WORK", "272": "SOCIAL WORK",
  "273": "HOME SCIENCE", "274": "HOME SCIENCE",
  "275": "INFORMATION AND COMMUNICATION TECHNOLOGY",
  "277": "BUSINESS ORGANISATION AND MANAGEMENT",
  "278": "BUSINESS ORGANISATION AND MANAGEMENT",
  "279": "FOOD AND NUTRITION", "280": "FOOD AND NUTRITION",
  "282": "HOME MANAGEMENT AND FAMILY LIFE",
  "283": "HOME MANAGEMENT AND FAMILY LIFE",
  "284": "ART AND TEXTILE", "285": "ART AND TEXTILE",
  "286": "PRODUCTION MANAGEMENT AND MARKETING",
  "287": "PRODUCTION MANAGEMENT AND MARKETING",
  "288": "SOIL SCIENCE", "289": "SOIL SCIENCE",
  "292": "FINANCE, BANKING AND INSURANCE",
  "293": "FINANCE, BANKING AND INSURANCE",
  "298": "CHILD DEVELOPMENT", "299": "CHILD DEVELOPMENT",
  "304": "HISTORY", "305": "HISTORY",
}

/* data-র মধ্যে subject-সেরা array খোঁজে (code + name/grade থাকলে)। */
function extractSubjects(data: EbrData, exam: EbrExam = "ssc"): SubjectRow[] {
  const NAMES = exam === "hsc" ? HSC_SUBJECT_NAMES : SUBJECT_NAMES;
  const norm = (o: EbrData) => {
    const code = String(o["code"] ?? o["subjectCode"] ?? o["subject_code"] ?? "");
    const rawName = String(o["name"] ?? o["subjectName"] ?? o["subject_name"] ?? o["title"] ?? "");
    const name = rawName && rawName !== code ? rawName : NAMES[code] ?? rawName;
    /* বোর্ডের আসল letter grade-ই নেওয়া হয় (A+, A, A- হুবহু)।
       শুধু point থাকলে বোর্ডের নিয়মে letter বসে: 5.00=A+, 4.00=A,
       3.50=A-, 3.00=B, 2.00=C, 1.00=D, 0=F। */
    let grade = "";
    let point: number | null = null;
    for (const v of Object.values(o)) {
      const sv = String(v ?? "").trim();
      if (/^(A\+|A-|A|B|C|D|F)$/.test(sv) && sv.length > grade.length) grade = sv;
      if (/^[0-5](\.\d{1,2})?$/.test(sv)) {
        const n = parseFloat(sv);
        if ([5, 4, 3.5, 3, 2, 1, 0].includes(n)) point = n;
      }
    }
    if (point !== null) {
      const byPoint: Record<string, string> = {
        "5": "A+", "4": "A", "3.5": "A-", "3": "B", "2": "C", "1": "D", "0": "F",
      };
      grade = byPoint[String(point)] ?? grade;
    }
    return code && (name || grade) ? { code, name: name || code, grade, ca: false } : null;
  };
  const scan = (o: EbrData, depth: number): SubjectRow[] => {
    if (depth > 3) return [];
    const all: SubjectRow[] = [];
    const seen = new Set<string>();
    for (const v of Object.values(o)) {
      if (Array.isArray(v) && v.length && v.every((x) => isObj(x))) {
        const rows = (v as EbrData[]).map(norm).filter((r): r is SubjectRow => r !== null);
        for (const r of rows) {
          if (seen.has(r.code)) continue;
          seen.add(r.code);
          all.push({ ...r, ca: isCaSubject(r.code, r.name) });
        }
      } else if (isObj(v)) {
        for (const r of scan(v, depth + 1)) {
          if (seen.has(r.code)) continue;
          seen.add(r.code);
          all.push(r);
        }
      }
    }
    return all;
  };
  const fromArray = scan(data, 0);
  if (fromArray.length) return fromArray;

  /* বোর্ড কখনো subject-গুলো এক লাইনের লেখা হিসেবে পাঠায়, যেমন
     "101(A+),107(A),109(A+)" বা "101: A+, 107: A" — সেটাও পড়া হয়। */
  const parseText = (text: string): SubjectRow[] => {
    const rows: SubjectRow[] = [];
    const seen = new Set<string>();
    const re = /\b(1\d{2}|2\d{2})\b\s*[:\-]?\s*\(?\s*(A\+|A-|A|B|C|D|F)(?![A-Za-z])/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
      const code = m[1];
      if (seen.has(code)) continue;
      seen.add(code);
      const name = NAMES[code] ?? code;
      rows.push({ code, name, grade: m[2], ca: isCaSubject(code, name) });
    }
    return rows;
  };
  /* বোর্ড মূল subject আর CA আলাদা লাইনে পাঠায়
     (display_details + display_details_ca) — দুটোই মিলিয়ে নেওয়া হয়। */
  const textRows: SubjectRow[] = [];
  const textSeen = new Set<string>();
  for (const v of Object.values(data)) {
    if (typeof v === "string" && v.length > 10) {
      for (const r of parseText(v)) {
        if (textSeen.has(r.code)) continue;
        textSeen.add(r.code);
        textRows.push(r);
      }
    }
  }
  if (textRows.length >= 3) {
    /* বোর্ডের Grade Sheet-এর সাজানো অনুযায়ী ক্রম। */
    const order = ["101", "107", "109", "150", "111", "136", "137", "126", "154", "138", "147", "156"];
    const rank = (c: string) => {
      const i = order.indexOf(c);
      return i === -1 ? order.length : i;
    };
    return textRows.sort((a, b) => rank(a.code) - rank(b.code));
  }
  for (const v of Object.values(data)) {
    if (isObj(v)) {
      /* object map আকারে এলে: { "101": "A+", "107": "A" } */
      const rows: SubjectRow[] = [];
      for (const [k, val] of Object.entries(v)) {
        if (/^\d{3}$/.test(k) && typeof val === "string") {
          const name = NAMES[k] ?? k;
          rows.push({ code: k, name, grade: val, ca: isCaSubject(k, name) });
        }
      }
      if (rows.length >= 3) return rows;
    }
  }
  return [];
}

const gradeOf = (d: EbrData): string => {
  const g = pickField(d, ["gpa", "cgpa", "totalgpa", "finalgpa", "overallgpa", "gradepoint", "totalpoint", "point"]);
  return g;
};

const SSC_GREEN = "#2E7D32";
const zebra = (i: number): CSSProperties => ({
  background: i % 2 ? "#f1f8f1" : "#ffffff",
});
const cellTd: CSSProperties = {
  padding: "7px 8px",
  fontSize: "13.5px",
  color: "#1a2a1a",
  wordBreak: "break-word",
};

function SscHscResultCard({
  data,
  exam,
  year,
  onSearchAgain,
}: {
  data: EbrData;
  exam: EbrExam;
  year: string;
  onSearchAgain: () => void;
}) {
  const get = (keys: string[]) => pickField(data, keys);

  /* বোর্ডের পাঠানো আসল মানই খুঁজে বের করা — key-এর নাম যাই হোক,
     মান দেখে চেনা (REGULAR/IRREGULAR, PASSED/FAILED, GPA সংখ্যা)।
     নিজ থেকে কোনো মান বানানো হয় না। */
  const scalars: string[] = [];
  const collectScalars = (o: EbrData, depth: number) => {
    if (depth > 4) return;
    /* subject-এর object (code আছে) বাদ — ওখানকার point GPA নয়। */
    const isSubjectObj = ["code", "subjectCode", "subject_code"].some((k) => k in o);
    for (const v of Object.values(o)) {
      if (Array.isArray(v)) {
        for (const x of v) if (isObj(x)) collectScalars(x, depth + 1);
      } else if (isObj(v)) {
        collectScalars(v, depth + 1);
      } else if (v !== null && v !== undefined && v !== "" && !isSubjectObj) {
        scalars.push(String(v).trim());
      }
    }
  };
  collectScalars(data, 0);
  const findValue = (re: RegExp) => scalars.find((v) => re.test(v)) ?? "";

  const resDetail = scalars.find((v) => /GPA\s*=\s*\[?[\d.]+\]?/i.test(v)) ?? "";
  const gpaFromDetail = resDetail.match(/GPA\s*=\s*\[?([\d.]+)\]?/i)?.[1] ?? "";
  const gpa =
    gpaFromDetail ||
    gradeOf(data) ||
    scalars.find((v) => /^[0-5]\.\d{2}$/.test(v)) ||
    "";
  const rawResult =
    get(["resultstatus", "passstatus", "finalstatus", "status", "passfail", "passed", "result"]) ||
    findValue(/^(PASSED|FAILED|PASS|FAIL)$/i);
  const resultText = /^pass/i.test(rawResult)
    ? "PASSED"
    : /^fail/i.test(rawResult)
      ? "FAILED"
      : gpa
        ? parseFloat(gpa) > 0
          ? "PASSED"
          : "FAILED"
        : rawResult;
  const typeText =
    get(["studtype", "type", "candidatetype", "studenttype", "restype", "examtype", "regtype", "category"]) ||
    findValue(/^(REGULAR|IRREGULAR)$/i);
  const subjects = extractSubjects(data, exam);

  /* বোর্ডের পুরনো Grade Sheet-এর মতো দুই কলামে তথ্য:
     বামে Roll/Board/Group/Type/Result/GPA, ডানে Name/Father/Mother/DOB/Institute। */
  const left: InfoRow[] = [
    { label: "Roll No", value: get(["rollno", "roll", "rollnumber", "rol"]) },
    { label: "Board", value: get(["board", "boardname"]) },
    { label: "Group", value: get(["studgroup", "group", "groupname", "division", "grp"]) },
    { label: "Type", value: typeText },
    { label: "Result", value: resultText },
    { label: "GPA", value: gpa },
  ];
  const right: InfoRow[] = [
    { label: "Name", value: get(["studentname", "candidatename", "fullname", "sname", "name", "student"]) },
    { label: "Father's Name", value: get(["fathername", "fathersname", "fname", "father"]) },
    { label: "Mother's Name", value: get(["mothername", "mothersname", "mname", "mother"]) },
    { label: "Date of Birth", value: get(["dob", "dateofbirth", "birthdate", "birth"]) },
    { label: "Institute", value: get(["institutename", "instname", "institutionname", "institute", "institution", "schoolname", "collegename", "school", "college"]) },
    { label: "", value: "" },
  ];
  const infoRows = left.map((l, i) => ({ l, r: right[i] }));

  const title =
    exam === "ssc"
      ? `SSC/Dakhil/Equivalent Result ${year}`
      : `HSC/Alim/Equivalent Result ${year}`;

  return (
    <div>
      <div
        id="result-print-area"
        style={{
          border: "1px solid #b9c9b9",
          borderRadius: 10,
          overflow: "hidden",
          background: "#fff",
          fontFamily: "inherit",
        }}
      >
        {/* header: বাংলাদেশের লোগো + সবুজ ব্যান্ড (বোর্ডের Grade Sheet-এর মতো) */}
        <div style={{ display: "flex", alignItems: "stretch", gap: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "10px 14px",
              background: "#fff",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/bangladesh-logo.png")}
              alt="Bangladesh"
              style={{ width: 72, height: 72, objectFit: "contain" }}
            />
          </div>
          <div
            style={{
              flex: 1,
              background: "linear-gradient(180deg,#3d9b4f,#2E7D32)",
              color: "#fff",
              padding: "14px 18px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <p style={{ margin: 0, fontSize: "19px", fontWeight: 800 }}>Ministry of Education</p>
            <p style={{ margin: "2px 0 0", fontSize: "17px", fontWeight: 700 }}>
              Intermediate and Secondary Education Boards Bangladesh
            </p>
            <p style={{ margin: "4px 0 0", fontSize: "12.5px", opacity: 0.9, textAlign: "right" }}>
              Official Website of Education Board
            </p>
          </div>
        </div>

        <div style={{ padding: "16px 20px 18px" }}>
          <h4
            style={{
              margin: "0 0 14px",
              textAlign: "center",
              fontSize: "19px",
              fontWeight: 800,
              color: "#1a2a1a",
            }}
          >
            {title}
          </h4>

          {/* Student information — দুই কলাম */}
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              {infoRows.map(({ l, r }, i) => (
                <tr key={l.label} style={zebra(i)}>
                  <td style={{ ...cellTd, width: "16%", fontWeight: 700, color: "#374a37" }}>{l.label}</td>
                  <td style={{ ...cellTd, width: "34%", fontWeight: 600, textTransform: "uppercase" }}>
                    {l.value || "—"}
                  </td>
                  <td style={{ ...cellTd, width: "18%", fontWeight: 700, color: "#374a37" }}>{r.label}</td>
                  <td style={{ ...cellTd, width: "32%", fontWeight: 600, textTransform: "uppercase" }}>
                    {r.label ? r.value || "—" : ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Grade Sheet */}
          <h4
            style={{
              margin: "20px 0 10px",
              textAlign: "center",
              fontSize: "18px",
              fontWeight: 800,
              color: "#1a2a1a",
            }}
          >
            Grade Sheet
          </h4>
          {subjects.length ? (
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                border: "1px solid #d5ddd5",
              }}
            >
              <thead>
                <tr style={{ background: "#9aa5a0", color: "#fff" }}>
                  <th style={{ ...tdHead, width: 90, color: "#fff" }}>Code</th>
                  <th style={{ ...tdHead, color: "#fff" }}>Subject</th>
                  <th style={{ ...tdHead, width: 90, textAlign: "center", color: "#fff" }}>Grade</th>
                </tr>
              </thead>
              <tbody>
                {subjects.map((s, i) => (
                  <tr key={`${s.code}-${i}`} style={zebra(i)}>
                    <td style={cellTd}>{s.code}</td>
                    <td style={{ ...cellTd, textTransform: "uppercase", fontWeight: 600 }}>{s.name}</td>
                    <td style={{ ...cellTd, textAlign: "center", fontWeight: 700 }}>{s.grade || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p style={{ textAlign: "center", color: "#4a5a4a", fontSize: "14.5px" }}>
              Subject-wise grade এই রেজাল্টে পাওয়া যায়নি।
            </p>
          )}

          <div className="no-print" style={{ textAlign: "center", marginTop: 18 }}>
            <button
              type="button"
              onClick={onSearchAgain}
              style={{
                background: "none",
                border: "none",
                color: "#1a56c4",
                fontSize: "16px",
                fontWeight: 700,
                cursor: "pointer",
                textDecoration: "underline",
              }}
            >
              Search Again
            </button>
          </div>
        </div>

        {/* footer */}
        <div style={{ background: "#f1f8f1", padding: "10px 18px", borderTop: "1px solid #cfe6cf" }}>
          <p style={{ margin: 0, fontSize: "12.5px", color: "#4a5a4a" }}>
            This result is a summary of the official board result. Verify against the
            board&apos;s official publication for final confirmation.
          </p>
        </div>
      </div>

      <div className="no-print mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-full px-6 py-2.5 text-[15px] font-bold text-white"
          style={{ background: SSC_GREEN }}
        >
          🖨 Print
        </button>
      </div>
    </div>
  );
}

/* board-style card-এর জন্য: subject-সহ structured ডেটা আছে কি না। */
function hasStructuredResult(data: EbrData): boolean {
  return extractSubjects(data).length > 0 || INFO_FIELDS.some((f) => pickField(data, f.keys));
}

const tdHead: React.CSSProperties = {
  padding: "7px 12px",
  fontSize: "14px",
  fontWeight: 700,
  color: "#374a37",
  textAlign: "left",
  border: "1px solid #cfe6cf",
};

/* বোর্ড API-র shape না বুঝেও কিছু না দেখানোর চেয়ে generic table ভালো —
   board-style card-এ subject না পাওয়া গেলে এটাই fallback। */
function BoardResult({ data }: { data: EbrData }) {
  let gpaVal: string | null = null;
  let mainRows: Record<string, unknown>[] | null = null;
  let mainTitle = "";
  const extraTables: { title: string; rows: Record<string, unknown>[] }[] = [];
  const info: { label: string; value: string }[] = [];

  Object.keys(data).forEach((k) => {
    const v = data[k];
    if (v === null || v === undefined || v === "") return;
    if (Array.isArray(v)) {
      if (v.length && v.every((x) => isObj(x))) {
        if (!mainRows) {
          mainRows = v as Record<string, unknown>[];
          mainTitle = k;
        } else {
          extraTables.push({ title: k, rows: v as Record<string, unknown>[] });
        }
      } else if (v.length) {
        info.push({ label: prettyKey(k), value: v.join(", ") });
      }
      return;
    }
    if (isObj(v)) {
      Object.keys(v).forEach((k2) => {
        const v2 = v[k2];
        if (v2 !== null && v2 !== undefined && v2 !== "" && typeof v2 !== "object") {
          if (/gpa/i.test(k2) && gpaVal === null) gpaVal = String(v2);
          info.push({ label: prettyKey(k2), value: String(v2) });
        }
      });
      return;
    }
    if (/gpa/i.test(k) && gpaVal === null) gpaVal = String(v);
    info.push({ label: prettyKey(k), value: String(v) });
  });

  const renderTable = (title: string, rows: Record<string, unknown>[]) => {
    const cols: string[] = [];
    rows.forEach((r) => {
      Object.keys(r).forEach((k) => {
        if (
          cols.indexOf(k) < 0 &&
          !isObj(r[k]) &&
          !Array.isArray(r[k])
        )
          cols.push(k);
      });
    });
    if (!cols.length) return null;
    return (
      <div className="mt-4 overflow-x-auto rounded-xl border border-navy/10 bg-white/80 p-4">
        <h4 className="text-[16px] font-bold capitalize text-navy">
          {prettyKey(title)}
        </h4>
        <table className="mt-2 w-full border-collapse text-[15px]">
          <thead>
            <tr>
              {cols.map((c) => (
                <th
                  key={c}
                  className="border-b border-navy/15 px-2 py-2 text-left font-bold text-navy"
                >
                  {prettyKey(c)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-navy/5">
                {cols.map((c) => (
                  <td key={c} className="px-2 py-2">
                    {r[c] === null || r[c] === undefined ? "" : String(r[c])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div id="result-print-area">
      {info.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {info.map((f, i) => (
            <div key={i} className="rounded-xl bg-white/80 px-4 py-3">
              <span className="block text-sm capitalize text-muted">{f.label}</span>
              <b className="text-[17px] text-navy">{f.value}</b>
            </div>
          ))}
        </div>
      )}
      {gpaVal !== null && gpaVal !== "" && (
        <div className="mt-5 rounded-2xl bg-navy px-5 py-4 text-center text-white">
          <span className="block text-sm opacity-80">GPA</span>
          <b className="font-display text-[44px] font-extrabold leading-none">
            {gpaVal}
          </b>
        </div>
      )}
      {mainRows && renderTable(mainTitle, mainRows)}
      {extraTables.map((t, i) => (
        <div key={i}>{renderTable(t.title, t.rows)}</div>
      ))}
      <p className="mt-4 text-sm text-muted">
        ফলাফল শিক্ষা বোর্ডের অফিসিয়াল রেজাল্ট সিস্টেম থেকে নেওয়া
      </p>
    </div>
  );
}

function EbrForm() {
  const [exam, setExam] = useState<EbrExam>("ssc");
  const [board, setBoard] = useState("dhaka");
  const [year, setYear] = useState("2025");
  const [roll, setRoll] = useState("");
  const [reg, setReg] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [session, setSession] = useState("");
  const [captchaImg, setCaptchaImg] = useState("");
  const [captchaState, setCaptchaState] = useState<"idle" | "loading" | "error">("idle");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [captchaHint, setCaptchaHint] = useState("");
  const [result, setResult] = useState<EbrData | null>(null);

  const loadCaptcha = useCallback(async (ex: EbrExam) => {
    setCaptchaState("loading");
    setCaptchaImg("");
    try {
      const res = await fetch(
        `${EBR_API}?action=captcha&exam=${encodeURIComponent(ex)}`,
      );
      const j: unknown = await res.json().catch(() => null);
      if (!isObj(j) || !j.success || !j.captchaImage) {
        setCaptchaState("error");
        return;
      }
      setSession(typeof j.session === "string" ? j.session : "");
      let src = String(j.captchaImage);
      if (!src.startsWith("data:")) src = `data:image/jpeg;base64,${src}`;
      setCaptchaImg(src);
      setCaptchaState("idle");
      setCaptcha("");
    } catch {
      setCaptchaState("error");
    }
  }, []);

  /* পরীক্ষা বদলালে নতুন Captcha আনো (পুরনো সাইটের মতো lazy-load)। */
  useEffect(() => {
    loadCaptcha(exam);
  }, [exam, loadCaptcha]);

  const check = async () => {
    // বাংলা সংখ্যা (০-৯) হলেও সঠিক থাকে — আগে ইংরেজিতে বদলে নেওয়া।
    const cleanRoll = digitsOnly(bnToEn(roll));
    const cleanReg = digitsOnly(bnToEn(reg));
    const cleanCaptcha = captcha.trim();
    if (!cleanRoll || !cleanReg || !cleanCaptcha) {
      setError("সব ঘর পূরণ করো — রোল, রেজিস্ট্রেশন নম্বর আর ছবির Captcha লেখাটা লিখতে হবে");
      setResult(null);
      return;
    }
    setLoading(true);
    setError("");
    setCaptchaHint("");
    setResult(null);
    try {
      const url =
        `${EBR_API}?action=result&exam=${encodeURIComponent(exam)}` +
        `&year=${encodeURIComponent(year)}` +
        `&board=${encodeURIComponent(board)}` +
        `&roll=${encodeURIComponent(cleanRoll)}` +
        `&reg=${encodeURIComponent(cleanReg)}` +
        `&captcha=${encodeURIComponent(cleanCaptcha)}` +
        `&session=${encodeURIComponent(session)}`;
      const res = await fetch(url);
      const j: unknown = await res.json().catch(() => null);
      if (!j || typeof j !== "object") {
        setError(RES_BAD_RESPONSE);
        return;
      }
      const obj = j as { success?: boolean; error?: string; data?: unknown };
      if (obj.success && isObj(obj.data)) {
        setResult(obj.data);
        // লগইন থাকলে রেজাল্ট চেকের ইতিহাস অ্যাকাউন্টে থাকবে —
        // রোল/রেজিস্ট্রেশন নম্বর কখনোই সেভ হয় না।
        try {
          const raw = JSON.stringify(obj.data);
          const gpa =
            raw.match(/GPA\s*=\s*\[?([\d.]+)\]?/i)?.[1] ||
            gradeOf(obj.data as EbrData) ||
            "";
          track("result_check", {
            exam: exam === "ssc" ? "SSC" : "HSC",
            board,
            year,
            gpa,
            result: gpa ? (parseFloat(gpa) > 0 ? "PASSED" : "FAILED") : "",
          });
        } catch {
          /* ইতিহাস সেভ না হলেও রেজাল্ট দেখাবে */
        }
        return;
      }
      const err = obj.error
        ? String(obj.error)
        : "ফলাফল পাওয়া যায়নি — তথ্যগুলো মিলিয়ে আবার চেষ্টা করো";
      setError(err);
      if (/captcha/i.test(err)) {
        loadCaptcha(exam);
        setCaptchaHint(
          "Captcha মেলেনি — উপরে নতুন Captcha দেওয়া হলো, ছবির লেখাটা দেখে আবার লিখে চেষ্টা করো।",
        );
      }
    } catch {
      setError(RES_NET_ERR);
    } finally {
      setLoading(false);
    }
  };

  /* Search Again — আগের result মুছে, নতুন Captcha দিয়ে আবার সার্চ করা। */
  const searchAgain = () => {
    setResult(null);
    setError("");
    setCaptcha("");
    setCaptchaHint("");
    loadCaptcha(exam);
  };

  return (
    <div>
      <h3 className="text-[20px] font-bold text-navy">
        {exam === "ssc" ? "SSC Result" : "HSC Result"}
      </h3>
      <p className="mt-1 text-[15px] text-muted">
        বোর্ড, সাল, রোল আর রেজিস্ট্রেশন নম্বর দিয়ে তোমার {exam.toUpperCase()}{" "}
        রেজাল্ট দেখো
      </p>

      <div className="mt-5 flex gap-3" role="group" aria-label="পরীক্ষা বেছে নাও">
        {(["ssc", "hsc"] as EbrExam[]).map((e) => (
          <button
            key={e}
            type="button"
            onClick={() => {
              setExam(e);
              setResult(null);
              setError("");
            }}
            className={`rounded-full px-5 py-2.5 text-[15px] font-bold ${
              exam === e
                ? "bg-navy text-white"
                : "border border-navy/20 bg-white/75 text-navy"
            }`}
          >
            {e.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={labelCls}>Board *</span>
          <select
            value={board}
            onChange={(e) => setBoard(e.target.value)}
            className={inputCls}
          >
            {BOARDS.map((b) => (
              <option key={b.value} value={b.value}>
                {b.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={labelCls}>Year / সাল *</span>
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className={inputCls}
          >
            {EBR_YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={labelCls}>Roll Number *</span>
          <input
            type="text"
            value={roll}
            onChange={(e) => setRoll(e.target.value)}
            placeholder="তোমার রোল নম্বর লেখো"
            inputMode="numeric"
            autoComplete="off"
            className={inputCls}
          />
        </label>
        <label className="block">
          <span className={labelCls}>Registration Number *</span>
          <input
            type="text"
            value={reg}
            onChange={(e) => setReg(e.target.value)}
            placeholder="তোমার রেজিস্ট্রেশন নম্বর লেখো"
            inputMode="numeric"
            autoComplete="off"
            className={inputCls}
          />
        </label>
        <label className="block sm:col-span-2">
          <span className={labelCls}>Captcha *</span>
          <span className="flex flex-wrap items-center gap-3">
            <span className="flex min-h-[52px] min-w-[160px] items-center justify-center overflow-hidden rounded-xl border border-navy/20 bg-white/85">
              {captchaState === "loading" ? (
                <span className="px-3 text-sm text-muted">Captcha আসছে…</span>
              ) : captchaState === "error" ? (
                <span className="px-3 text-sm text-muted">
                  Captcha আনা যায়নি — &quot;নতুন&quot; চাপো
                </span>
              ) : captchaImg ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="Captcha ছবি" src={captchaImg} className="max-h-[52px]" />
              ) : (
                <span className="px-3 text-sm text-muted">Captcha আসছে…</span>
              )}
            </span>
            <input
              type="text"
              value={captcha}
              onChange={(e) => setCaptcha(e.target.value)}
              placeholder="ছবির লেখাটা লেখো"
              autoComplete="off"
              className={`${inputCls} w-[220px] max-w-full`}
            />
            <button
              type="button"
              onClick={() => loadCaptcha(exam)}
              className={btnGhostCls}
            >
              ↻ নতুন
            </button>
          </span>
        </label>
      </div>

      <button
        type="button"
        onClick={check}
        disabled={loading}
        className={`${btnPrimaryCls} mt-5`}
      >
        {loading ? "Result আসছে…" : "View Result"}
      </button>
      {loading && <LoadingBox />}
      {!loading && error && (
        <>
          <ErrorBox msg={error} />
          {captchaHint && (
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              {captchaHint}
            </p>
          )}
        </>
      )}
      {/* নতুন board-style card (subject-সহ ডেটা পেলে এটাই দেখাবে),
         না পেলে পুরনো generic table fallback। */}
      {!loading && result && (
        <div className="mt-6">
          {hasStructuredResult(result) ? (
            <SscHscResultCard data={result} exam={exam} year={year} onSearchAgain={searchAgain} />
          ) : (
            <>
              <BoardResult data={result} />
              <PrintButton />
            </>
          )}
        </div>
      )}
      {(!result || error) && (
        <OfficialLink
          href="https://eboardresults.com"
          label="শিক্ষা বোর্ডের অফিসিয়াল রেজাল্ট সাইটে দেখো"
        />
      )}
      <PrivacyNote />
    </div>
  );
}

export default function SscHscResultPage() {
  return (
    <div className="pb-10 pt-10">
      <PrintStyles />
      {/* card-এর green theme-এর রং print-এও থাকবে + বাটন/টপবার hide */}
      <style>{`
        #result-print-area { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
        @media print {
          .no-print { display: none !important; }
        }
      `}</style>
      <Link href="/result" className="text-sm font-bold text-accent">
        ← সব রেজাল্ট
      </Link>
      <h1 className="mt-4 text-[clamp(30px,5vw,44px)] font-bold leading-tight">
        SSC / HSC রেজাল্ট
      </h1>
      <p className="mt-2 max-w-[640px] text-[17px] leading-[1.6] text-muted">
        শিক্ষা বোর্ডের SSC আর HSC রেজাল্ট — রোল নম্বর, রেজিস্ট্রেশন নম্বর
        আর ছবির Captcha লাগবে।
      </p>
      <div className="glass mt-8 rounded-[20px] p-6 sm:p-8">
        <EbrForm />
      </div>
    </div>
  );
}
