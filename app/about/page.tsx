import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "আমাদের সম্পর্কে — Student Tools",
  description:
    "Student Tools কী, কাদের জন্য, আর কী কী ফ্রি সুবিধা আছে — চাকরির বিজ্ঞপ্তি, স্কলারশিপ, CGPA ক্যালকুলেটর, CV Maker, রেজাল্ট চেকার আর জব পরীক্ষার প্রস্তুতি।",
};

const features = [
  {
    href: "/jobs",
    title: "চাকরির বিজ্ঞপ্তি",
    desc: "সরকারি ও বেসরকারি চাকরির যাচাই করা বিজ্ঞপ্তি, ডেডলাইনসহ। প্রতি সোমবার হালনাগাদ হয়।",
  },
  {
    href: "/scholarships",
    title: "স্কলারশিপ",
    desc: "দেশি ও বিদেশি স্কলারশিপের তথ্য — আবেদনের যোগ্যতা আর অফিসিয়াল লিংকসহ।",
  },
  {
    href: "/cgpa-calculator",
    title: "CGPA Calculator",
    desc: "ডিপ্লোমা CGPA হিসাব করো — BTEB Probidhan-এর যাচাই করা ওজন অনুযায়ী।",
  },
  {
    href: "/cv-maker",
    title: "CV Maker",
    desc: "ফ্রিতে নিজের CV বানাও আর সেই CV দিয়ে চাকরি খুঁজো।",
  },
  {
    href: "/result",
    title: "রেজাল্ট চেকার",
    desc: "ডিপ্লোমা, SSC/HSC আর BSc রেজাল্ট দেখো — রোল আর রেজিস্ট্রেশন নম্বর দিয়ে।",
  },
  {
    href: "/job-exam",
    title: "জব পরীক্ষার প্রস্তুতি",
    desc: "MCQ পরীক্ষা দাও — BCS, ব্যাংক, প্রাইমারি শিক্ষক আর NTRCA-র আগের প্রশ্নের ধাঁচে।",
  },
  {
    href: "/courses",
    title: "ফ্রি কোর্স",
    desc: "বিনামূল্যের অনলাইন কোর্স — প্রোগ্রামিং, AI, ইংরেজি, ডিজিটাল মার্কেটিং আর আরও।",
  },
  {
    href: "/books",
    title: "বই",
    desc: "পাঠ্যবই আর সহায়ক বইয়ের তালিকা — NCTB-র বইসহ।",
  },
];

const team = [
  {
    name: "Md Mridul Ahamed",
    role: "Co-founder & COO",
    link: "https://project-deployment-2194d7.netlify.app/",
    photo: "/mridul-team.jpg",
    initial: "M",
  },
  {
    name: "Md Shahriar Hossain Emon",
    role: "Co-founder & CEO",
    link: "https://sarkermdemon73-blip.github.io/Personal-portfolio-website-/",
    photo: "/team/emon.jpg",
    initial: "E",
  },
  {
    name: "Md Azizul Haq",
    role: "Co-founder & CTO",
    photo: "/team/azizul-haq.jpg",
    initial: "A",
  },
  {
    name: "Piyas Roy",
    role: "Co-founder & CMO",
    photo: "/team/piyas-roy.jpg",
    initial: "P",
  },
  {
    name: "Md Jahidul Islam",
    role: "Co-founder & CFO",
    photo: "/team/jahidul-islam.jpg",
    initial: "J",
  },
];

export default function AboutPage() {
  return (
    <div className="pb-10 pt-10">
      <Link href="/" className="text-sm font-bold text-accent">
        ← হোমে ফিরে যাও
      </Link>
      <h1 className="mt-4 text-[clamp(30px,5vw,44px)] font-bold leading-tight">
        আমাদের সম্পর্কে
      </h1>
      <p className="mt-2 max-w-[680px] text-[17px] leading-[1.7] text-muted">
        Student Tools বাংলাদেশি শিক্ষার্থীদের জন্য একটি সম্পূর্ণ ফ্রি ওয়েবসাইট।
        পড়াশোনা আর ক্যারিয়ারের জন্য যা যা দরকার — চাকরির খবর, স্কলারশিপ,
        CGPA হিসাব, CV বানানো, রেজাল্ট দেখা আর পরীক্ষার প্রস্তুতি — সব এক
        জায়গায়।
      </p>

      <div className="glass mt-8 rounded-[20px] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-navy">কাদের জন্য</h2>
        <p className="mt-2 text-[16px] leading-[1.7] text-muted">
          SSC আর HSC শিক্ষার্থী, ডিপ্লোমা শিক্ষার্থী, আর বিশ্ববিদ্যালয়ের
          শিক্ষার্থী — সবার জন্যই এই সাইট। যারা চাকরি খুঁজছে, স্কলারশিপে
          বিদেশে পড়তে চায়, বা নিজের CGPA আর CV ঠিক করতে চায় — তাদের
          জন্যই Student Tools।
        </p>
      </div>

      <div className="glass mt-6 rounded-[20px] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-navy">যা যা পাবে</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {features.map((f) => (
            <Link
              key={f.href}
              href={f.href}
              className="rounded-2xl border border-navy/10 bg-white/70 p-4 transition hover:border-accent/40 hover:bg-white"
            >
              <p className="text-[16px] font-bold text-navy">{f.title}</p>
              <p className="mt-1 text-[14.5px] leading-relaxed text-muted">
                {f.desc}
              </p>
              <span className="mt-3 inline-block rounded-full bg-navy px-4 py-2 text-[14px] font-bold text-white">
                খুলে দেখো
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="glass mt-6 rounded-[20px] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-navy">আমাদের টিম</h2>
        <p className="mt-2 text-[16px] leading-[1.7] text-muted">
          Student Tools-এর পেছনে আছে AutoJukti টিম — শিক্ষার্থীদের জন্য
          সঠিক তথ্য আর ফ্রি টুল বানানোই আমাদের কাজ।
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <div
              key={m.name}
              className="rounded-2xl border border-navy/10 bg-white/70 p-4 text-center transition hover:border-accent/40 hover:bg-white"
            >
              {m.photo ? (
                <div className="mx-auto h-48 w-48 overflow-hidden rounded-2xl bg-white shadow-sm">
                  <Image
                    src={asset(m.photo)}
                    alt={m.name}
                    width={384}
                    height={384}
                    quality={95}
                    priority
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ) : (
                <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-2xl bg-navy/10 text-[64px] font-bold text-navy">
                  {m.initial}
                </div>
              )}
              <p className="mt-3 text-[17px] font-bold text-navy">{"link" in m && m.link ? (<a href={m.link} target="_blank" rel="noopener noreferrer" className="underline">{m.name}</a>) : m.name}</p>
              <p className="mt-0.5 text-[14.5px] font-semibold text-muted">{m.role}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-accent/20 bg-accent/5 p-4 text-center">
          <p className="text-[15px] font-semibold text-navy">
            💻 এই ওয়েবসাইট ডেভেলপ ও বিল্ড করেছেন —{" "}
            <a href="https://project-deployment-2194d7.netlify.app/" target="_blank" rel="noopener noreferrer" className="font-bold text-accent underline">Md Mridul Ahamed</a> ও{" "}
            <a href="https://sarkermdemon73-blip.github.io/Personal-portfolio-website-/" target="_blank" rel="noopener noreferrer" className="font-bold text-accent underline">Md Shahriar Hossain Emon</a>
          </p>
        </div>
      </div>

      <div className="glass mt-6 rounded-[20px] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-navy">তথ্য কতটা নির্ভরযোগ্য</h2>
        <p className="mt-2 text-[16px] leading-[1.7] text-muted">
          চাকরির বিজ্ঞপ্তি আর স্কলারশিপের তথ্য অফিসিয়াল সূত্র থেকে যাচাই
          করে দেওয়া হয়। চাকরির তথ্য প্রতি সপ্তাহে সোমবার হালনাগাদ হয়।
          তবু আবেদনের আগে অফিসিয়াল বিজ্ঞপ্তিটা নিজে একবার দেখে নেওয়াই
          ভালো — ডেডলাইন আর যোগ্যতা সবসময় অফিসিয়াল সাইটেই চূড়ান্ত।
        </p>
      </div>

      <div className="glass mt-6 rounded-[20px] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-navy">যোগাযোগ</h2>
        <p className="mt-2 text-[16px] leading-[1.7] text-muted">
          কোনো তথ্য ভুল মনে হলে, নতুন কিছু যোগ করতে চাইলে, বা যেকোনো
          প্রশ্ন থাকলে আমাদের লেখো —{" "}
          <a
            href="mailto:autojukti@gmail.com"
            className="font-bold text-accent underline"
          >
            autojukti@gmail.com
          </a>

        </p>
        <Link href="/contact" className="mt-4 inline-block rounded-full bg-accent px-6 py-3 font-bold text-white shadow-lg shadow-accent/30">
          যোগাযোগ করো
        </Link>
        <p className="mt-4 text-[15px] text-muted">
          Student Tools তৈরি করেছে{" "}
          <span className="font-bold text-navy">AutoJukti</span> — Smart
          Automation for Smart Business!
        </p>
      </div>
    </div>
  );
}
