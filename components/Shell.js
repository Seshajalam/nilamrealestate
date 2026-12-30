import ContactDock from "./ContactDock";
import { contact } from "../lib/contact.mjs";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { queryLink } from "../lib/inventory.mjs";

const strokes = {
  pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  area: <><rect x="4" y="4" width="16" height="16" rx="1"/><path d="m8 16 8-8m-5 0h5v5"/></>,
  plots: <><rect x="3" y="4" width="18" height="16" rx="1"/><path d="M10 4v16m0-8h11"/></>,
  down: <path d="m7 10 5 5 5-5"/>, reset: <><path d="M4 10a8 8 0 1 1 1 8M4 4v6h6"/></>,
  filter: <><path d="M3 7h7m5 0h6M3 17h11m5 0h2"/><circle cx="12" cy="7" r="2"/><circle cx="16" cy="17" r="2"/></>,
  globe: <><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  expand: <path d="M14 4h6v6M4 14v6h6m10-16-7 7m-9 9 7-7"/>,
};
export function Icon({ name }) {
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{strokes[name]}</svg>;
}
export function Brand() {
  return <span className="brand"><svg width="42" height="42" viewBox="0 0 44 44" fill="none" aria-hidden="true"><rect width="44" height="44" rx="10" fill="#274838"/><g stroke="#e2cc90" strokeWidth="1.6" strokeLinejoin="round"><path d="m6 28 12-16 6 8 5-6 9 14M7 29l12-5 18 6M9 33l12-5m-5 8 12-6"/></g><circle cx="31" cy="9" r="2" fill="#e2cc90"/></svg><span>Nilam <em>Estates</em></span></span>;
}
export function useLocale() {
  const router = useRouter();
  const lang = router.query.lang === "ta" ? "ta" : "en";
  return {router, lang, t: (en, ta) => lang === "en" ? en : ta};
}
export function Shell({ children, title, browseUrl }) {
  const {router,lang,t} = useLocale();
  const home = queryLink("/", {lang:lang === "ta" ? lang : ""});
  useEffect(() => {document.documentElement.lang = lang;}, [lang]);
  return <>
    <Head><title>{title} · Nilam Estates</title><meta name="viewport" content="width=device-width, initial-scale=1"/><meta name="description" content={t("Explore residential layouts in Tamil Nadu and compare individual plots.","தமிழ்நாட்டில் உள்ள குடியிருப்பு மனைப்பிரிவுகள் மற்றும் மனைகளை ஒப்பிடுங்கள்.")}/></Head>
    <header><div className="nav wrap"><Link href={home} aria-label={t("Nilam Estates home","நிலம் எஸ்டேட்ஸ் முகப்பு")}><Brand/></Link>
      <nav><Link className="nav-link active" href={browseUrl || queryLink("/layouts",{lang:lang==="ta"?lang:""})}>{t("Explore layouts","மனைப்பிரிவுகள்")}</Link><a className="nav-link" href="#contact">{t("Contact","தொடர்பு")}</a>
      <button className="lang" onClick={()=>router.replace(queryLink(router.asPath.split(/[?#]/)[0], {...router.query, slug:"", lang:lang === "en" ? "ta":""}),undefined,{scroll:false,shallow:true})}><Icon name="globe"/>{t("தமிழ்","English")}</button></nav></div></header>
    {children}
    <ContactDock lang={lang} t={t} query={router.query}/>
    <footer>
      <section className="sales-contact" id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">{t("Ask about a property or arrange a site visit.","மனை பற்றிக் கேளுங்கள் அல்லது நேரில் பார்வையிட ஏற்பாடு செய்யுங்கள்.")}</h2>
        <p>{t("Mobile","கைபேசி")} <a href={"tel:+"+contact.phone}>{contact.displayPhone}</a></p>
        <p>{t("Email","மின்னஞ்சல்")} <a href={"mailto:"+contact.email}>{contact.email}</a></p>
        <a className="contact-action" href={"https://wa.me/"+contact.whatsapp} target="_blank" rel="noreferrer">{t("Contact us on WhatsApp","வாட்ஸ்அப்பில் தொடர்பு கொள்ளுங்கள்")}</a>
      </section>
      <div className="wrap foot"><Brand/><span>{t("Residential plots in Tamil Nadu","தமிழ்நாட்டில் வீட்டு மனைகள்")}</span></div>
    </footer>
  </>;
}
