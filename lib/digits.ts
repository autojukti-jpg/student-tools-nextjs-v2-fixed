const BN = "০১২৩৪৫৬৭৮৯";

/** বাংলা সংখ্যা → ইংরেজি: "১২৩" → "123" */
export function bnToEn(s: string): string {
  return String(s).replace(/[০-৯]/g, (d) => String(BN.indexOf(d)));
}

/** ইংরেজি সংখ্যা → বাংলা: 123 → "১২৩" */
export function bn(n: number, digits = 0): string {
  return n.toLocaleString("bn-BD", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}
