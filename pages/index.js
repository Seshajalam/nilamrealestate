import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Shell, Icon, useLocale } from "../components/Shell";
import { layouts, matches, lakh, queryLink, sitePath } from "../lib/inventory.mjs";

function Hero({t, browse}) {
  const [slide,setSlide] = useState(0);
  const [paused,setPaused] = useState(true);
  const [videoFallback,setVideoFallback] = useState(false);
  const video = useRef(null);
  const slides = [
    {src:sitePath("/media/nilam-estates.mp4"),poster:sitePath("/media/nilam-estates-poster.webp"),label:t("Show estate video","தளக் காணொளி")},
    {src:sitePath("/media/layout-tour.mp4"),poster:sitePath("/media/layout-tour-poster.webp"),label:t("Show layout video","மனைப்பிரிவு காணொளி")},
    {src:sitePath("/media/plot-tour.mp4"),poster:sitePath("/media/plot-tour-poster.webp"),label:t("Show plot video","மனைக் காணொளி")},
  ];
  const total = slides.length;
  function showSlide(index) {
    setVideoFallback(false);
    setSlide(index);
  }
  useEffect(()=>{
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync=()=>setPaused(motion.matches);
    sync(); motion.addEventListener("change",sync);
    return ()=>motion.removeEventListener("change",sync);
  },[]);
  useEffect(()=>{
    const clip=video.current;
    if(paused) {
      clip?.pause();
      return;
    }
    if(clip && !videoFallback) {
      let active=true;
      clip.play().catch(()=>{if(active)setVideoFallback(true);});
      return ()=>{active=false;};
    }
    const timer=setTimeout(()=>showSlide((slide+1)%total),6000);
    return ()=>clearTimeout(timer);
  },[paused,slide,videoFallback,total]);
  return <section className="hero cinema" aria-label={t("Layout slideshow","மனைப்பிரிவு படத்தொடர்")} onFocus={e=>{if(!e.currentTarget.contains(e.relatedTarget))setPaused(true);}}>
    <video key={slides[slide].src} ref={video} className="slide-photo on" src={slides[slide].src} poster={slides[slide].poster} muted playsInline preload="metadata" aria-hidden="true" onError={()=>setVideoFallback(true)} onEnded={()=>{if(!paused)showSlide((slide+1)%total);}}/>
    <div className="hero-copy"><span className="hero-kicker"><span/>{t("Residential plots","குடியிருப்பு மனைகள்")}</span>
    <h1>{t("Find your plot in","உங்களுக்கான மனை")}<br/><em>{t("Tamil Nadu.","தமிழ்நாட்டில்.")}</em></h1>
    <p>{t("Explore residential layouts, compare plots, and choose a site to visit.","மனைப்பிரிவுகளைத் தேடி, மனைகளை ஒப்பிட்டு, நேரில் பார்க்க ஓர் இடத்தைத் தேர்ந்தெடுங்கள்.")}</p>
    <Link className="primary hero-link" href={browse}>{t("Explore layouts","மனைப்பிரிவுகள்")} <Icon name="arrow"/></Link></div>
    <div className="slide-controls">{slides.map(({src,label},i)=><button key={src} aria-label={label} aria-pressed={i===slide} onClick={()=>{setPaused(true);showSlide(i);}}><i/></button>)}<button className="playback" aria-label={paused?t("Play slideshow","தொடங்கு"):t("Pause slideshow","இடைநிறுத்து")} onMouseDown={e=>e.preventDefault()} onClick={()=>{if(paused)setVideoFallback(false);setPaused(p=>!p);}}>{paused?"▶":"Ⅱ"}</button></div>
  </section>;
}
export default function Home() {
  const {router,lang,t}=useLocale();
  useEffect(()=>{
    if(router.isReady && ["district","locality","size","budget"].some(key=>router.query[key])) {
      router.replace(queryLink("/layouts",router.query));
    }
  },[router.isReady,router.asPath]);
  const available=layouts.filter(l=>matches(l,{}).length);
  const [chosen,setChosen]=useState("");
  const featured=available.find(l=>l.slug===chosen)||available[0];
  const stock=featured?matches(featured,{}):[];
  const prices=stock.map(p=>p.price).filter(p=>p!=null);
  const language={lang:lang==="ta"?lang:""};
  const browse=queryLink("/layouts",language);
  return <Shell title={t("Residential plots","குடியிருப்பு மனைகள்")}><main className="landing">
    <Hero t={t} browse={browse}/>
    {featured&&<section className="layout-atlas">
      <div className="atlas-index">
        <h2>{t("Featured layouts","சிறப்பு மனைப்பிரிவுகள்")}</h2>
        <div className="atlas-choices">{available.map(l=><button key={l.slug} aria-pressed={featured===l} onClick={()=>setChosen(l.slug)}>
          <span><small>{l.district[lang]}</small><strong>{l.name[lang]}</strong></span><Icon name="arrow"/>
        </button>)}</div>
        <Link className="text-link" href={browse}>{t("Explore all layouts","அனைத்து மனைப்பிரிவுகள்")} <Icon name="arrow"/></Link>
      </div>
      <div className="atlas-feature" aria-live="polite">
        <Link href={queryLink("/layouts/"+featured.slug,language)}><img src={featured.media[0]} alt={featured.name[lang]} loading="lazy"/></Link>
        <div className="atlas-caption"><div><span className="location">{featured.sample&&t("Sample layout · ","மாதிரி மனைப்பிரிவு · ")}{featured.locality[lang]}</span><h3>{featured.name[lang]}</h3></div>
        {prices.length>0&&<strong>{t("From ","ஆரம்ப விலை ")+lakh(Math.min(...prices),lang)}</strong>}</div>
        <p>{featured.description[lang]}</p><Link className="text-link" href={queryLink("/layouts/"+featured.slug,language)}>{t("View available plots","கிடைக்கும் மனைகள்")} ({stock.length}) <Icon name="arrow"/></Link>
      </div>
    </section>}
    <section className="visit-guide"><img src={sitePath("/media/road.webp")} loading="lazy" alt=""/><div><h2>{t("Plan your site visit","நேரில் பார்வையிடத் திட்டமிடுங்கள்")}</h2><p>{t("Shortlist a plot by size and facing. Open its layout for road access and area directions, then send the plot number to sales through WhatsApp.","அளவு மற்றும் திசையை வைத்து மனையைத் தேர்வு செய்யுங்கள். சாலை வசதி மற்றும் வழித்தடத்தைப் பார்த்து, மனை எண்ணை வாட்ஸ்அப்பில் விற்பனைக் குழுவுக்கு அனுப்புங்கள்.")}</p><Link href={browse} className="text-link">{t("Choose a plot","மனையைத் தேர்ந்தெடுங்கள்")} <Icon name="arrow"/></Link></div></section>
  </main></Shell>;
}
