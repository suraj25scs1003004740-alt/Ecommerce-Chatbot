// CartMuse: an original, rule-based shopping concierge demo.
// All catalogue data is fictional and stored locally in this file.
const catalogue=[
 {id:1,name:"Moss & Mug Ceramic Set",price:799,kind:"gift",tags:["art","gift","home","mindful"],why:"Hand-finished look for slow coffee mornings",impact:"Small-batch style"},
 {id:2,name:"Sketchbook + Pencil Duo",price:549,kind:"gift",tags:["art","gift","creative","stationery"],why:"A lovely starter set for someone who sketches",impact:"Low-waste paper"},
 {id:3,name:"ReLoop Steel Bottle",price:649,kind:"mindful",tags:["mindful","daily","reusable","work"],why:"A reusable everyday hydration companion",impact:"Reusable pick"},
 {id:4,name:"Focus Desk Light",price:1199,kind:"work",tags:["work","desk","study","home"],why:"Warm adjustable light for focused evenings",impact:"Long-use essential"},
 {id:5,name:"Soft Landing Desk Mat",price:899,kind:"work",tags:["work","desk","home","design"],why:"A calmer, tidier base for your workspace",impact:"Everyday utility"},
 {id:6,name:"Pocket Plant Starter Kit",price:499,kind:"gift",tags:["gift","plant","mindful","home"],why:"A tiny green companion for a windowsill",impact:"Nature-inspired"},
 {id:7,name:"Canvas Carry-All",price:699,kind:"mindful",tags:["mindful","daily","bag","gift"],why:"A versatile reusable carry bag",impact:"Reusable pick"},
 {id:8,name:"Cloud Notes Journal",price:399,kind:"gift",tags:["art","gift","creative","stationery","work"],why:"For plans, sketches, lists, and bright ideas",impact:"Compact and practical"}
];
let cart=[];
const messages=document.querySelector("#messages"),input=document.querySelector("#input");
function add(text,who="bot",html=""){
 const row=document.createElement("div");row.className=`msg ${who}`;
 const bubble=document.createElement("div");bubble.className="bubble";bubble.textContent=text;row.appendChild(bubble);
 if(html){const extra=document.createElement("div");extra.innerHTML=html;row.appendChild(extra)}
 const time=document.createElement("time");time.textContent=new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}).toUpperCase();row.appendChild(time);
 messages.appendChild(row);messages.scrollTop=messages.scrollHeight;
}
function cards(items){return `<div class="results">${items.map(p=>`<div class="item"><strong>${p.name}</strong><p>${p.why}</p><div class="meta"><span class="price">₹${p.price.toLocaleString("en-IN")}</span><span class="tag">${p.impact}</span></div></div>`).join("")}</div>`}
function show(items,intro){add(intro);add("", "bot",cards(items))}
function budgetFrom(t){const m=t.match(/(?:under|below|within|budget(?: of)?|₹|rs\.?)\s*₹?\s*([0-9,]+)/i);return m?Number(m[1].replace(/,/g,"")):null}
function answer(raw){
 const t=raw.toLowerCase(),budget=budgetFrom(t);
 if(/^(hi|hello|hey)\b/.test(t))return "Hello, lovely human. 🌿 What are we shopping for today—a person, a purpose, or a little treat for yourself?";
 if(/cart|basket|checkout/.test(t))return cart.length?`Your idea basket has ${cart.length} pick(s):\n${cart.map(x=>"• "+x.name+" — ₹"+x.price).join("\n")}\nTotal: ₹${cart.reduce((s,x)=>s+x.price,0).toLocaleString("en-IN")}\n\nThis demo doesn't take payments.`:"Your idea basket is empty. Ask me for a shortlist and tell me which picks you want to save.";
 if(/compare/.test(t)){const picks=catalogue.slice(0,4);return "Here's a quick comparison: the journal and sketchbook duo suit creative gifting; the ceramic set feels more home-focused. The lower-cost options are the journal (₹399) and sketchbook duo (₹549)."}
 if(/gift|friend|present|birthday|art/.test(t)){
  let items=catalogue.filter(p=>p.tags.some(x=>["gift","art","creative"].includes(x)));
  if(budget)items=items.filter(p=>p.price<=budget);
  if(!items.length)return `I couldn't find a gift within ₹${budget}. Want to stretch the budget a little or explore a different kind of gift?`;
  show(items,"Gift brief received. These picks have a creative or personal feel:");
  return null;
 }
 if(/work|desk|study|office|starter kit|bundle/.test(t)){
  let items=catalogue.filter(p=>p.tags.some(x=>["work","desk","study"].includes(x)));
  if(budget)items=items.filter(p=>p.price<=budget);
  show(items,"For a useful work/study setup, I'd start with these practical pieces:");
  return null;
 }
 if(/mindful|sustain|reus|eco|everyday/.test(t)){
  let items=catalogue.filter(p=>p.kind==="mindful"||p.impact.toLowerCase().includes("reusable"));
  if(budget)items=items.filter(p=>p.price<=budget);
  show(items,"A few reusable or everyday-minded options from the sample catalogue:");
  return null;
 }
 if(/show|catalog|browse|all products|find products/.test(t)){
  let items=catalogue.filter(p=>!budget||p.price<=budget);
  show(items,budget?`Here are the sample products priced under ₹${budget.toLocaleString("en-IN")}:`:"Here's the full CartMuse sample edit:");
  return null;
 }
 if(/price|budget|cheap|cost/.test(t))return "I can filter by budget. Try a brief like “gift under ₹1000” or “work desk bundle under ₹2500”.";
 if(/delivery|shipping|deliver/.test(t))return "For this portfolio demo, delivery is illustrative only: a real store could show delivery estimates after the shopper enters a PIN code. No live courier service is connected.";
 if(/return|refund|exchange/.test(t))return "A real store should display its seller-specific return window and eligibility before checkout. This demo doesn't process real orders or returns.";
 if(/payment|pay|upi|card/.test(t))return "CartMuse is a front-end portfolio demo, so it never asks for payment details. A production store would connect a secure payment provider through a backend.";
 if(/help|what can you do/.test(t))return "I can create gift shortlists, suggest work/study bundles, surface mindful everyday picks, filter by a budget, compare ideas, and keep a local idea basket. Try: “gift under ₹1000 for an art lover.”";
 return "Let's make that brief a little clearer. Are you shopping for a gift, a work/study setup, or mindful everyday essentials? Add a budget if you have one.";
}
function send(value){if(!value.trim())return;add(value,"user");const response=answer(value);if(response)setTimeout(()=>add(response),180)}
document.querySelector("#form").addEventListener("submit",e=>{e.preventDefault();send(input.value);input.value=""});
document.querySelectorAll("[data-prompt]").forEach(b=>b.addEventListener("click",()=>send(b.dataset.prompt)));
document.querySelector("#reset").addEventListener("click",()=>{cart=[];messages.innerHTML="";add("Fresh page, fresh possibilities. 🌼 What would you like to find?")});
