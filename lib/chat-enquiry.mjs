import { visitUrl } from "./inventory.mjs";

export function enquiryContact(email, phone) {
  const address = email.trim();
  const digits = phone.trim().replace(/[\s()-]/g, "");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address) || !/^\+?[1-9]\d{9,14}$/.test(digits)) return null;
  return { address, digits };
}

export function enquiryDraft(layout, plot, lang, origin, salesNumber, email, phone) {
  const details = enquiryContact(email, phone);
  if (!details) return null;
  const { address, digits } = details;
  const visit = visitUrl(layout, plot, lang, origin, salesNumber);
  if (!visit) return null;
  const url = new URL(visit);
  const labels = lang === "ta" ? ["மின்னஞ்சல்", "தொலைபேசி"] : ["Email", "Phone"];
  url.searchParams.set("text", [url.searchParams.get("text"), labels[0]+" · "+address, labels[1]+" · "+digits].join("\n"));
  return url.href;
}
