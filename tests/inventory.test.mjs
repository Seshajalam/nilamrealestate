import test from "node:test";
import assert from "node:assert/strict";
import {layouts, plots, matches, visitUrl} from "../lib/inventory.mjs";

const [palar, arcot] = layouts;
test("area and budget must match the same available plot", () => {
  assert.equal(matches(arcot,{budget:"1500000",size:"medium"}).length,0);
  assert.deepEqual(matches(palar,{district:"Vellore",locality:"Katpadi",budget:"2000000",size:"medium"}).map(p=>p.number),["A1","B1"]);
  assert.deepEqual(matches(palar,{locality:"Arcot"}),[]);
});
test("selling the cheapest plot updates discovery and preserves its identity", () => {
  const before = matches(palar,{});
  const cheapest = before.reduce((a,b)=>a.price<b.price?a:b);
  const updated = plots.map(p=>p===cheapest?{...p,status:"sold"}:p);
  const after = matches(palar,{},updated);
  assert.equal(after.length,before.length-1);
  assert.equal(Math.min(...after.map(p=>p.price)),1920000);
  const oldSelection = updated.find(p=>p.layout===palar.slug && p.number===cheapest.number);
  assert.equal(oldSelection.status,"sold");
  assert.equal(visitUrl(palar,oldSelection,"en","https://example.com"),null);
  assert.deepEqual(matches(palar,{},updated.map(p=>({...p,status:"sold"}))),[]);
});
test("visit drafts identify the layout, locality, and localized permanent plot link", () => {
  for(const lang of ["en","ta"]) {
    const url=new URL(visitUrl(arcot,plots.find(p=>p.layout===arcot.slug),lang,"https://example.com","919999999999"));
    assert.equal(url.pathname,"/919999999999");
    const draft=url.searchParams.get("text");
    assert.ok(draft.includes(arcot.name[lang])&&draft.includes(arcot.locality[lang]));
    const shared=new URL(draft.split("\n").at(-1));
    assert.equal(shared.pathname,"/layouts/arcot-meadows");
    assert.equal(shared.searchParams.get("plot"),"01");
    assert.equal(shared.searchParams.get("lang"),lang==="ta"?"ta":null);
  }
  assert.equal(visitUrl(palar,plots.find(p=>p.status==="reserved"),"en","https://example.com"),null);
});
import { enquiryDraft } from "../lib/chat-enquiry.mjs";

test("chat enquiry needs both contact details and an available plot", () => {
  const layout=layouts[0];
  const available=matches(layout,{})[0];
  const draft=(email,phone,plot=available)=>enquiryDraft(layout,plot,"en","https://example.com","919999999999",email,phone);
  for(const [email,phone] of [["","9876543210"],["buyer@example.com",""],["invalid","9876543210"],["buyer@example.com","short"]]) {
    assert.equal(draft(email,phone),null);
  }
  assert.equal(draft("buyer@example.com","9876543210",{...available,status:"sold"}),null);
  const url=new URL(draft("buyer@example.com","+91 98765 43210"));
  assert.equal(url.pathname,"/919999999999");
  const message=url.searchParams.get("text");
  for(const item of [available.number,layout.name.en,"buyer@example.com","+919876543210"]) assert.ok(message.includes(item));
});
