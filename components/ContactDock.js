import { useEffect, useRef, useState } from "react";
import { enquiryContact, enquiryDraft } from "../lib/chat-enquiry.mjs";
import { contact } from "../lib/contact.mjs";
import { layouts, plots, lakh, visitUrl } from "../lib/inventory.mjs";

function ChatIcon({phone=false}) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.8a9 9 0 0 1-13.3 8L3 21l1.3-4.7A9 9 0 1 1 21 11.8Z"/>{phone?<path d="M8.1 7.2c-.7.2-1 1.2-.7 2.4 1 3.4 4.1 6.6 7.5 7 .9.1 1.8-.8 1.8-1.7l-2.6-1.3-.9 1c-2-.8-3.5-2.3-4.1-4.2l.9-.9-1.1-2.4Z" fill="currentColor" strokeWidth=".5"/>:<path d="M8 10h8m-8 4h5"/>}</svg>;
}
export default function ContactDock({lang,t,query}) {
  const [step,setStep]=useState(null);
  const [layout,setLayout]=useState(null);
  const [plot,setPlot]=useState(null);
  const [invalid,setInvalid]=useState(false);
  const [origin,setOrigin]=useState("");
  const trigger=useRef(null);
  const heading=useRef(null);
  useEffect(()=>setOrigin(window.location.origin),[]);
  useEffect(()=>{if(step)heading.current?.focus();},[step]);

  const pageLayout=layouts.find(l=>l.slug===query.slug);
  const pagePlot=pageLayout && plots.find(p=>p.layout===pageLayout.slug && p.number===query.plot);
  const salesUrl="https://wa.me/"+contact.whatsapp;
  const message=t("I'd like details about ","விவரங்கள் வேண்டும் · ")+(pageLayout?pageLayout.name[lang]:t("residential plots","குடியிருப்பு மனைகள்"));
  const url=(origin && pageLayout && visitUrl(pageLayout,pagePlot,lang,origin,contact.whatsapp)) || salesUrl+"?text="+encodeURIComponent(message);
  const stock=layout?plots.filter(p=>p.layout===layout.slug):[];
  const labels={available:t("Available","கிடைக்கிறது"),reserved:t("Reserved","முன்பதிவு"),sold:t("Sold","விற்கப்பட்டது")};
  const titles={
    start:t("How can we help?","எப்படி உதவலாம்?"),
    contact:t("Contact Nilam Estates","நிலம் எஸ்டேட்ஸ் தொடர்புக்கு"),
    layouts:t("Choose a layout","மனைப்பிரிவைத் தேர்ந்தெடுங்கள்"),
    plots:layout?.name[lang],
    details:t("Your plot enquiry","உங்கள் மனை விசாரணை")
  };
  function close(){setStep(null);trigger.current?.focus();}
  function back(){
    setStep(step==="details"?"plots":step==="plots"?"layouts":"start");
    setInvalid(false);
  }
  function submit(event){
    const form=new FormData(event.currentTarget);
    if(event.nativeEvent.submitter?.dataset.channel==="email"){
      const valid=plot?.status==="available" && enquiryContact(form.get("email"),form.get("phone"));
      setInvalid(!valid);
      if(!valid)event.preventDefault();
      return;
    }
    event.preventDefault();
    const draft=enquiryDraft(layout,plot,lang,window.location.origin,contact.whatsapp,form.get("email"),form.get("phone"));
    if(!draft){setInvalid(true);return;}
    setInvalid(false);
    window.open(draft,"_blank","noopener,noreferrer");
  }

  return <aside className="contact-dock" aria-label={t("Help and enquiries","உதவி மற்றும் விசாரணை")} onKeyDown={e=>{if(step && e.key==="Escape")close();}}>
    {step && <section className="chat-panel" aria-label={t("Plot assistant","மனை உதவியாளர்")}>
      <div className="chat-head"><strong>{t("Nilam plot assistant","நிலம் மனை உதவியாளர்")}</strong>
        <button onClick={close} aria-label={t("Close chat","உரையாடலை மூடு")}>×</button></div>
      <div className="guided-body">
        <h3 ref={heading} tabIndex={-1}>{titles[step]}</h3>
        {step==="start" && <div className="chat-options">
          <button onClick={()=>setStep("contact")}>{t("Contact","தொடர்பு")} <span aria-hidden="true">→</span></button>
          <button onClick={()=>setStep("layouts")}>{t("Visit layouts","மனைப்பிரிவுகளைப் பாருங்கள்")} <span aria-hidden="true">→</span></button>
        </div>}
        {step==="contact" && <div className="chat-options">
          <a href={"tel:+"+contact.phone}>{contact.displayPhone}</a>
          <a href={"mailto:"+contact.email}>{contact.email}</a>
          <a href={salesUrl} target="_blank" rel="noreferrer">{t("Contact us on WhatsApp","வாட்ஸ்அப்பில் தொடர்பு கொள்ளுங்கள்")} ↗</a>
        </div>}
        {step==="layouts" && <div className="chat-options">{layouts.map(l=>
          <button key={l.slug} onClick={()=>{setLayout(l);setStep("plots");}}>{l.name[lang]} <small>{l.locality[lang]}</small></button>)}</div>}
        {step==="plots" && <>
          <p>{t("Select an available plot.","கிடைக்கும் மனையைத் தேர்ந்தெடுங்கள்.")}</p>
          <div className="chat-options">{stock.map(p=><button key={p.number} disabled={p.status!=="available"} onClick={()=>{setPlot(p);setInvalid(false);setStep("details");}}>
            <strong>{t("Plot","மனை")} {p.number}</strong><small>{p.price!=null && lakh(p.price,lang)+" · "}{labels[p.status]}</small>
          </button>)}</div>
          {!stock.some(p=>p.status==="available") && <p>{t("No available plots in this layout.","இந்த மனைப்பிரிவில் மனைகள் தற்போது கிடைக்கவில்லை.")}</p>}
        </>}
        {step==="details" && <>
          <div className="chat-brief"><small>{layout.sample && t("Sample layout · ","மாதிரி மனைப்பிரிவு · ")}{layout.locality[lang]}</small>
            <h3>{layout.name[lang]} · {plot.number}</h3>
            <p>{plot.width} × {plot.depth} {t("ft","அடி")} · {plot.area.toLocaleString("en-IN")} {t("sq ft","ச.அடி")}</p>
            <strong>{plot.price!=null?lakh(plot.price,lang):t("On request","கோரிக்கையின் பேரில்")}</strong> · {labels[plot.status]}</div>
          <form className="chat-contact" method="post" onSubmit={submit}>
            <p>{t("Send your plot enquiry by WhatsApp or email.","உங்கள் மனை விசாரணையை வாட்ஸ்அப் அல்லது மின்னஞ்சல் மூலம் அனுப்புங்கள்.")}</p>
            <input type="hidden" name="_subject" value={`Nilam Estates enquiry · ${layout.name.en} · Plot ${plot.number}`}/>
            <input type="hidden" name="_template" value="table"/>
            <input type="hidden" name="Layout" value={layout.name[lang]}/>
            <input type="hidden" name="Location" value={layout.locality[lang]+", "+layout.district[lang]}/>
            <input type="hidden" name="Plot" value={plot.number}/>
            <input type="hidden" name="Dimensions" value={`${plot.width} × ${plot.depth} ft (${plot.area} sq ft)`}/>
            <input type="hidden" name="Total price" value={plot.price!=null?lakh(plot.price,lang):t("On request","கோரிக்கையின் பேரில்")}/>
            <label>{t("Email (required)","மின்னஞ்சல் (கட்டாயம்)")}<input required name="email" type="email" autoComplete="email" maxLength={254}/></label>
            <label>{t("Phone (required)","தொலைபேசி (கட்டாயம்)")}<input required name="phone" type="tel" autoComplete="tel" maxLength={25}/></label>
            {invalid && <small role="alert">{t("Enter a valid email and a 10–15 digit phone number.","சரியான மின்னஞ்சல் மற்றும் 10–15 இலக்க தொலைபேசி எண்ணை உள்ளிடுங்கள்.")}</small>}
            <button className="primary" type="submit">{t("Continue to WhatsApp","வாட்ஸ்அப்பில் தொடரவும்")}</button>
            <button className="email-submit" type="submit" data-channel="email" formAction={"https://formsubmit.co/"+contact.email}>{t("Submit by email","மின்னஞ்சலில் அனுப்பவும்")}</button>
          </form></>}
        {step!=="start" && <button className="chat-back" onClick={back}>← {t("Back","பின்னால்")}</button>}
      </div></section>}
    <button className="dock-button chat-toggle" ref={trigger} aria-expanded={!!step} aria-label={t("Open plot assistant","மனை உதவியாளர்")} onClick={()=>{if(step)close();else setStep("start");}}><ChatIcon/></button>
    <a className="dock-button whatsapp" href={url} target="_blank" rel="noreferrer" title="WhatsApp" aria-label="WhatsApp"><ChatIcon phone/></a>
  </aside>;
}
