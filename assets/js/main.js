const products=[
{name:"Red Chilli Powder",type:"powder",emoji:"🌶️",tag:"Everyday Essential",desc:"Bold colour and balanced heat for everyday cooking."},
{name:"Byadgi Chilli Powder",type:"powder",emoji:"🌶️",tag:"Rich Colour",desc:"Deep red colour with a rich aromatic chilli character."},
{name:"Turmeric Powder",type:"powder",emoji:"🟡",tag:"Kitchen Essential",desc:"Warm golden colour and earthy flavour for Indian dishes."},
{name:"Coriander Powder",type:"powder",emoji:"🌿",tag:"Aromatic",desc:"Fresh earthy coriander notes for curries and gravies."},
{name:"Black Chilli Powder",type:"powder",emoji:"🌶️",tag:"Bold",desc:"Distinctive peppery chilli profile for bold recipes."},
{name:"Black Pepper Powder",type:"powder",emoji:"⚫",tag:"Premium",desc:"Warm peppery aroma and flavour for savoury dishes."},
{name:"Garam Masala",type:"blend",emoji:"✦",tag:"Signature Blend",desc:"Fragrant signature blend for curries and vegetables."},
{name:"Chicken Masala",type:"blend",emoji:"🍗",tag:"Popular",desc:"Balanced blend for rich and flavourful chicken dishes."},
{name:"Chicken 65 Masala",type:"blend",emoji:"🔥",tag:"Spicy",desc:"Aromatic seasoning for crispy Chicken 65."},
{name:"Fish Fry Masala",type:"blend",emoji:"🐟",tag:"Chef Favourite",desc:"Aromatic spice blend for delicious crispy fish fry."},
{name:"Kala Masala",type:"blend",emoji:"✦",tag:"Regional Favourite",desc:"Deep robust Maharashtrian-inspired masala profile."},
{name:"Egg Curry Masala",type:"blend",emoji:"🥚",tag:"Homestyle",desc:"Comforting spice blend for flavourful egg curries."}
];

function header(){
const h=document.querySelector(".site-header"); if(!h)return;
h.innerHTML=`<a class="logo" href="index.html"><span>K</span><b>KDM</b><small>MASALA</small></a>
<button class="menu-btn" aria-label="Menu">☰</button>
<nav class="main-nav"><a href="index.html">Home</a><a href="products.html">Products</a><a href="about.html">Our Story</a><a href="quality.html">Quality</a><a href="contact.html">Contact</a></nav>
<a class="btn btn-small" href="contact.html">Enquire Now</a>`;
const path=location.pathname.split("/").pop()||"index.html";
document.querySelectorAll(".main-nav a").forEach(a=>{if(a.getAttribute("href")===path)a.classList.add("active")});
document.querySelector(".menu-btn").onclick=()=>document.querySelector(".main-nav").classList.toggle("open");
}
function footer(){const f=document.getElementById("footer");if(f)f.innerHTML=`<div><b>KDM MASALA</b><br><span>The True Taste of Tradition.</span></div><div class="footer-links"><a href="products.html">Products</a><a href="about.html">About</a><a href="quality.html">Quality</a><a href="contact.html">Contact</a></div><div>© ${new Date().getFullYear()} PRATIK FOODS</div>`}
function card(p){return `<article class="product"><div class="product-visual"><span class="tag">${p.tag}</span><div class="pack">${p.emoji}<br>KDM<br>MASALA<small>${p.name.toUpperCase()}</small></div></div><div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p></div></article>`}
function renderProducts(target,filter="all"){const el=document.getElementById(target);if(!el)return;el.innerHTML=products.filter(p=>filter==="all"||p.type===filter).map(card).join("")}
header();footer();renderProducts("featuredProducts");renderProducts("allProducts");
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));btn.classList.add("active");renderProducts("allProducts",btn.dataset.filter)}));
const form=document.getElementById("contactForm");if(form)form.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(form);const msg=`Hello KDM MASALA, Name: ${d.get("name")}, Phone: ${d.get("phone")}, Email: ${d.get("email")||"N/A"}, Enquiry: ${d.get("enquiry")}, Message: ${d.get("message")}`;document.getElementById("formStatus").innerHTML=`Enquiry prepared. <a target="_blank" href="https://wa.me/919999999999?text=${encodeURIComponent(msg)}">Send via WhatsApp →</a>`;});
