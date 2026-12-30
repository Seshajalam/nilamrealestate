import Link from "next/link";
import { Icon, Shell, useLocale } from "../../components/Shell";
import { layouts, matches, lakh, queryLink } from "../../lib/inventory.mjs";

function Select({label, value, options, onChange}) {
  return <label className="filter-field"><span>{label}</span><span className="select-wrap"><select value={value || ""} onChange={event=>onChange(event.target.value)}>{options.map(([v,text])=><option key={v} value={v}>{text}</option>)}</select><Icon name="down"/></span></label>;
}
export default function Explore() {
  const {router, lang, t} = useLocale();
  const q = router.query;
  const results = layouts.map(layout=>({layout, available:matches(layout,q)})).filter(row=>row.available.length);
  const language = lang === "ta" ? lang : "";
  function update(patch) {router.replace(queryLink("/layouts",{...q,...patch,lang:language}),undefined,{scroll:false,shallow:true});}
  const localities = layouts.filter(l=>!q.district || l.district.en===q.district);
  const places = (items,field) => [...new Map(items.map(l=>[l[field].en,[l[field].en,l[field][lang]]])).values()];
  const clear = () => update({district:"",locality:"",size:"",budget:""});
  const filtered = !!(q.district || q.locality || q.size || q.budget);
  return <Shell title={t("Explore layouts","மனைப்பிரிவுகள்")}>
    <main className="wrap">
      <div className="catalog-intro"><h1>{t("Explore layouts","மனைப்பிரிவுகள்")}</h1><p>{t("Compare available plots by location, size and total price.","இடம், அளவு மற்றும் மொத்த விலையின் அடிப்படையில் மனைகளை ஒப்பிடுங்கள்.")}</p></div>
      <section className="filters" aria-label={t("Filter layouts","மனைப்பிரிவுகளை வடிகட்டவும்")}>
        <div className="filter-title"><span><Icon name="filter"/>{t("Filter layouts","வடிகட்டிகள்")}</span><button onClick={clear} disabled={!filtered}><Icon name="reset"/>{t("Reset","மீட்டமை")}</button></div>
        <div className="filter-grid">
          <Select label={t("District","மாவட்டம்")} value={q.district} onChange={district=>update({district,locality:""})} options={[["",t("All districts","அனைத்து மாவட்டங்கள்")],...places(layouts,"district")]}/>
          <Select label={t("Locality","பகுதி")} value={q.locality} onChange={locality=>update({locality})} options={[["",t("All localities","அனைத்து பகுதிகள்")],...places(localities,"locality")]}/>
          <Select label={t("Plot size","மனை அளவு")} value={q.size} onChange={size=>update({size})} options={[["",t("Any size","அனைத்து அளவுகள்")],["small",t("Under 1,200 sq ft","1,200 ச.அடிக்குக் கீழ்")],["medium",t("1,200–1,799 sq ft","1,200–1,799 ச.அடி")],["large",t("1,800+ sq ft","1,800+ ச.அடி")]]}/>
          <Select label={t("Total budget","மொத்த பட்ஜெட்")} value={q.budget} onChange={budget=>update({budget})} options={[["",t("Any budget","அனைத்து விலைகள்")],...[1500000,2000000,2500000,3500000].map(v=>[v,t("Up to ","அதிகபட்சம் ")+lakh(v,lang)])]}/>
        </div>
      </section>
      <section id="layouts" className="collection"><div className="section-title"><h2>{t("Available layouts","கிடைக்கும் மனைப்பிரிவுகள்")}</h2><span role="status">{lang==="ta" ? results.length+" மனைப்பிரிவுகள்" : results.length+" "+(results.length===1?"layout":"layouts")}</span></div>
        <div className="cards">{results.map(({layout,available})=>{
          const prices=available.map(p=>p.price).filter(p=>p!=null);
          const url=queryLink("/layouts/"+layout.slug,{district:q.district,locality:q.locality,size:q.size,budget:q.budget,lang:language});
          return <article key={layout.slug} className="catalog-card"><Link href={url} className="card">
            <div className="card-photo"><img src={layout.media[0]} alt={layout.name[lang]}/>{layout.sample&&<span className="sample">{t("Sample layout","மாதிரி மனைப்பிரிவு")}</span>}</div>
            <div className="card-body"><span className="location"><Icon name="pin"/>{layout.locality[lang]}, {layout.district[lang]}</span><h3>{layout.name[lang]}</h3>
              <div className="availability"><i/>{available.length} {filtered?t("matching plots","பொருந்தும் மனைகள்"):t("plots available","மனைகள் கிடைக்கின்றன")}</div>
              <div className="card-bottom"><span>{t("From","ஆரம்ப விலை")} <strong>{prices.length?lakh(Math.min(...prices),lang):t("On request","கோரிக்கையின் பேரில்")}</strong></span><span className="view">{t("View layout","விவரங்கள்")} <Icon name="arrow"/></span></div>
            </div></Link>
            <details className="plot-links"><summary>{t("See available plots","கிடைக்கும் மனைகள்")} ({available.length})</summary>{available.map(p=><Link key={p.number} href={queryLink("/layouts/"+layout.slug,{...q,plot:p.number})}><b>{t("Plot","மனை")} {p.number}</b><span>{p.area.toLocaleString("en-IN")} {t("sq ft","ச.அடி")}</span><strong>{p.price==null?t("On request","கோரிக்கையின் பேரில்"):lakh(p.price,lang)}</strong></Link>)}</details></article>;
        })}</div>
        {!results.length&&<div className="empty"><h3>{t("No matching plots","பொருந்தும் மனைகள் இல்லை")}</h3><button className="primary" onClick={clear}>{t("Clear filters","வடிகட்டிகளை நீக்கு")}</button></div>}
      </section>
    </main></Shell>;
}
