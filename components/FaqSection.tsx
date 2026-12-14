/*
 * দৃশ্যমান সাধারণ প্রশ্ন + হুবহু একই লেখার FAQPage স্কিমা (AEO/GEO)।
 * স্কিমার লেখা আর পেজে দেখা লেখা একই রাখতে দুটোই এই এক জায়গা থেকে আসে।
 */
export type FaqItem = { q: string; a: string };

export default function FaqSection({
  title = "সাধারণ প্রশ্ন",
  items,
}: {
  title?: string;
  items: FaqItem[];
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <section className="pb-2.5 pt-11">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h2 className="text-center text-[clamp(26px,4vw,36px)] font-bold">
        {title}
      </h2>
      <div className="mx-auto mt-6 max-w-[820px] space-y-3">
        {items.map((item) => (
          <details key={item.q} className="glass rounded-[18px] px-5 py-4">
            <summary className="cursor-pointer text-[16px] font-bold text-ink">
              {item.q}
            </summary>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
