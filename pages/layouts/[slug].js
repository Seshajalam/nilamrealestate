import { contact } from "../../lib/contact.mjs";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { Shell, Icon, useLocale } from "../../components/Shell";
import { layouts, plots, matches, rupees, queryLink, visitUrl } from "../../lib/inventory.mjs";

const statuses = {available:["Available","கிடைக்கிறது"],reserved:["Reserved","முன்பதிவு"],sold:["Sold","விற்கப்பட்டது"]};
const faces = {east:["East facing","கிழக்கு நோக்கியது"],west:["West facing","மேற்கு நோக்கியது"],north:["North facing","வடக்கு நோக்கியது"],south:["South facing","தெற்கு நோக்கியது"]};
const number = n => n.toLocaleString("en-IN");
export default function LayoutPage({slug}) {
  const {router,lang,t} = useLocale();
  const layout = layouts.find(l=>l.slug===slug);
  const inventory = plots.filter(p=>p.layout===slug);
  const q=router.query;
  const selection=inventory.find(p=>p.number===q.plot);
  const [origin,setOrigin]=useState("");
  const [zoom,setZoom]=useState(1);
  const drawing=useRef(null);
  const panel=useRef(null);
  const filterQuery={district:q.district,locality:q.locality,size:q.size,budget:q.budget,lang:lang==="ta"?lang:""};
  const browse=queryLink("/layouts",filterQuery);
  const availableBrowse=queryLink("/layouts",{lang:filterQuery.lang});
  const matching=matches(layout,q);
  const filtered=Boolean(q.district||q.locality||q.size||q.budget);
  const ordered=filtered?[...matching,...inventory.filter(p=>!matching.includes(p))]:inventory;
  useEffect(()=>{setOrigin(window.location.origin);},[]);
  async function selectPlot(p) {
    await router.push(queryLink("/layouts/"+slug,{...filterQuery,plot:p.number}),undefined,{shallow:true,scroll:false});
    if(window.matchMedia("(max-width: 760px)").matches) panel.current?.scrollIntoView({block:"start"});
  }
  return <Shell title={layout.name[lang]} browseUrl={browse}><main className="wrap detail">
    <Link className="back" href={browse+"#layouts"}>← {t("Explore layouts","மனைப்பிரிவுகள்")}</Link>
    <div className="detail-heading"><div><div className="location"><Icon name="pin"/>{layout.locality[lang]}, {layout.district[lang]}</div><h1>{layout.name[lang]}</h1></div>{layout.sample&&<span className="sample inline">{t("Sample layout","மாதிரி மனைப்பிரிவு")}</span>}</div>
    <div className="gallery">{layout.media.map((url,i)=><img key={url} src={url} alt={layout.name[lang]+" — "+(i?t("site view","தளக் காட்சி"):t("layout overview","மனைப்பிரிவு காட்சி"))}/>)}</div>
    <div className="overview"><section><h2>{t("About the layout","மனைப்பிரிவு பற்றி")}</h2><p>{layout.description[lang]}</p><strong>{t("Road access","சாலை வசதி")}</strong><p>{layout.access[lang]}</p></section>
    <section><h2>{t("Getting there","செல்லும் வழி")}</h2><p>{layout.directions[lang]}</p><a className="text-link" href={layout.map} target="_blank" rel="noreferrer"><Icon name="pin"/>{t("View area on map","பகுதியை வரைபடத்தில் காண்க")} ↗</a></section></div>
    <section className="plot-section"><div className="section-title"><h2>{t("Choose a plot","மனையைத் தேர்ந்தெடுங்கள்")}</h2><span>{inventory.length} {t("plots","மனைகள்")}</span></div>
      <div className="plot-grid"><div className="plot-list">
        {filtered&&<p className="match-note">{matching.length} {t("available plots match your filters. Matches appear first.","மனைகள் உங்கள் வடிகட்டிகளுடன் பொருந்துகின்றன. அவை முதலில் காட்டப்படும்.")}</p>}
        {ordered.map(p=><button key={p.number} className={"plot-row "+(selection===p?"picked":"")} aria-pressed={selection===p} onClick={()=>selectPlot(p)}>
          <span><b>{t("Plot","மனை")} {p.number}</b><small>{p.width} × {p.depth} {t("ft","அடி")} · {number(p.area)} {t("sq ft","ச.அடி")}</small></span>
          <span><strong>{p.price!=null?rupees(p.price):t("On request","கோரிக்கையின் பேரில்")}</strong><span className={"status "+p.status}>{t(...statuses[p.status])}</span></span></button>)}
      </div><div className="plot-side">
        <section ref={panel} className="selection" aria-live="polite">{selection?<>
          <div className="selection-head"><h3>{t("Plot","மனை")} {selection.number}</h3><span className={"status "+selection.status}>{t(...statuses[selection.status])}</span></div>
          <dl><div><dt>{t("Dimensions","அளவுகள்")}</dt><dd>{selection.width} × {selection.depth} {t("ft","அடி")}</dd></div><div><dt>{t("Area","பரப்பளவு")}</dt><dd>{number(selection.area)} {t("sq ft","ச.அடி")}</dd></div>
          <div><dt>{t("Total price","மொத்த விலை")}</dt><dd>{selection.price!=null?rupees(selection.price):t("On request","கோரிக்கையின் பேரில்")}</dd></div>
          {selection.price!=null&&selection.area>0&&<div><dt>{t("Price per sq ft","ச.அடி விலை")}</dt><dd>{rupees(Math.round(selection.price/selection.area))}</dd></div>}
          {selection.verified&&<div><dt>{t("Last verified","கடைசி சரிபார்ப்பு")}</dt><dd>{selection.verified}</dd></div>}</dl>
          <div className="features">{selection.facing&&<span>{t(...faces[selection.facing])}</span>}{selection.corner&&<span>{t("Corner plot","மூலை மனை")}</span>}{selection.road&&<span>{selection.road} {t("ft road","அடி சாலை")}</span>}</div>
          {selection.status==="available"?<>{origin&&<a className="primary" target="_blank" rel="noreferrer" href={visitUrl(layout,selection,lang,origin,contact.whatsapp)}>{t("Request a site visit on WhatsApp","வாட்ஸ்அப்பில் வருகை கோருங்கள்")} <Icon name="arrow"/></a>}
</>:<Link className="text-link" href={availableBrowse+"#layouts"}>{t("Browse available layouts","கிடைக்கும் மனைப்பிரிவுகள்")} <Icon name="arrow"/></Link>}
        </>:<><h3>{q.plot?t("Plot not found","மனை கிடைக்கவில்லை"):t("Plot details","மனை விவரங்கள்")}</h3><p>{t("Choose a plot from the list to see its features and visit options.","வசதிகள் மற்றும் வருகை விவரங்களைப் பார்க்க பட்டியலில் ஒரு மனையைத் தேர்ந்தெடுக்கவும்.")}</p></>}</section>
        {layout.drawing&&<section className="drawing"><h3>{t("Layout drawing","மனைப்பிரிவு வரைபடம்")}</h3><button className="drawing-open" onClick={()=>{setZoom(1);drawing.current.showModal();}}><img alt={t("Sample plot plan","மாதிரி மனை வரைபடம்")} src={layout.drawing}/><span><Icon name="expand"/>{t("Enlarge drawing","பெரிதாக்கு")}</span></button></section>}
      </div></div>
    </section>
    {layout.drawing&&<dialog ref={drawing} className="modal plan-modal"><div className="plan-tools"><strong>{t("Layout drawing","மனைப்பிரிவு வரைபடம்")}</strong><button disabled={zoom<=1} aria-label={t("Zoom out","சிறிதாக்கு")} onClick={()=>setZoom(v=>v-0.5)}>−</button><span>{zoom*100}%</span><button disabled={zoom>=3} aria-label={t("Zoom in","பெரிதாக்கு")} onClick={()=>setZoom(v=>v+0.5)}>+</button><button aria-label={t("Close","மூடு")} onClick={()=>drawing.current.close()}><Icon name="close"/></button></div><div className="plan-scroll"><img style={{width:(zoom*100)+"%"}} src={layout.drawing} alt={t("Sample schematic showing plots A1 to B3","A1 முதல் B3 வரை காட்டும் மாதிரி வரைபடம்")}/></div></dialog>}
    </main></Shell>;
}
export function getStaticPaths() {
  return {paths: layouts.map(({slug})=>({params:{slug}})), fallback:false};
}
export function getStaticProps({params}) {
  return layouts.some(l=>l.slug===params.slug)?{props:{slug:params.slug}}:{notFound:true};
}
