const products = [
 {id:1,title:"Orbital Desk Sculpture",category:"Art & Collectibles",creator:"Studio North",price:8.50,file:"STL + 3MF",image:"https://images.unsplash.com/photo-1631556097152-c39479bbff09?auto=format&fit=crop&w=700&q=80",description:"A modern sculptural accent designed to bring a bold geometric touch to your workspace. Includes STL and 3MF files."},
 {id:2,title:"Modular Planter Set",category:"Home & Living",creator:"Forma Objects",price:6.00,file:"STL",image:"https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=700&q=80",description:"A clean modular planter system. Mix sizes and create a custom arrangement for your home."},
 {id:3,title:"Precision Tool Organizer",category:"Tools & Workshop",creator:"MakerFoundry",price:4.75,file:"3MF",image:"https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=700&q=80",description:"A practical organizer concept for keeping small workshop tools and accessories in order."},
 {id:4,title:"Flexi Creature Figure",category:"Toys & Games",creator:"TinyMotion Lab",price:5.25,file:"STL",image:"https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&w=700&q=80",description:"A playful articulated collectible concept for makers. Check print settings and scale before production."},
 {id:5,title:"Minimal Wave Vase",category:"Home & Living",creator:"Atelier Form",price:7.00,file:"STL + 3MF",image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=80",description:"A flowing decorative vase with a contemporary silhouette, designed for vase-mode printing where suitable."},
 {id:6,title:"Geometric Dice Tower",category:"Toys & Games",creator:"PlayForge",price:3.90,file:"STL",image:"https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=700&q=80",description:"A geometric tabletop accessory for game nights. Print and customize with your preferred colors."},
 {id:7,title:"Cable Dock Station",category:"Accessories",creator:"DeskHabit",price:2.99,file:"3MF",image:"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=700&q=80",description:"A compact desk cable dock concept to help keep charging cables accessible and tidy."},
 {id:8,title:"Architectural Light Shade",category:"Home & Living",creator:"Layered Studio",price:9.50,file:"STL + 3MF",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80",description:"A decorative lampshade concept. Use an appropriate light source and heat-safe materials."}
];
let favorites = new Set();
let cart = [];
let activeCategory = "All";
const $ = s => document.querySelector(s);
const money = n => `$${n.toFixed(2)}`;
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
function renderProducts(){
 const term=$("#searchInput").value.trim().toLowerCase();
 let list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&[p.title,p.category,p.creator].join(" ").toLowerCase().includes(term));
 const sort=$("#sortFilter").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 $("#products").innerHTML=list.map(p=>`<article class="product-card">
  <div class="product-image" data-open="${p.id}"><img src="${p.image}" alt="${p.title}" loading="lazy"><span class="file-badge">${p.file}</span><button class="heart ${favorites.has(p.id)?"on":""}" data-fav="${p.id}" aria-label="Add ${p.title} to favorites">${favorites.has(p.id)?"♥":"♡"}</button></div>
  <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.title}</h3><span class="creator-name">by ${p.creator}</span><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">+ Add</button></div></div>
 </article>`).join("");
 $("#emptyState").classList.toggle("hidden",list.length!==0);
 $("#favCount").textContent=favorites.size;$("#cartCount").textContent=cart.length;
}
function openProduct(id){const p=products.find(x=>x.id===id);$("#productDetail").innerHTML=`<div class="product-detail"><img src="${p.image}" alt="${p.title}"><span class="product-category">${p.category} · ${p.file}</span><h2>${p.title}</h2><span class="creator-name">Designed by ${p.creator}</span><p>${p.description}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="btn btn-primary" id="detailAdd">Add to bag ↗</button></div></div>`;$("#productDialog").showModal();$("#detailAdd").onclick=()=>{addToCart(id);$("#productDialog").close()}}
function addToCart(id){cart.push(id);renderProducts();toast("Added to your bag")}
function renderCart(){const counts={};cart.forEach(id=>counts[id]=(counts[id]||0)+1);const entries=Object.entries(counts);$("#cartItems").innerHTML=entries.length?entries.map(([id,count])=>{const p=products.find(x=>x.id===Number(id));return `<div class="cart-row"><span>${p.title} × ${count}</span><b>${money(p.price*count)}</b></div>`}).join(""):"<p class='muted'>Your bag is empty.</p>";$("#cartTotal").innerHTML=`<span>Total</span><span>${money(cart.reduce((sum,id)=>sum+products.find(p=>p.id===id).price,0))}</span>`}
document.addEventListener("click",e=>{
 const fav=e.target.closest("[data-fav]");if(fav){const id=Number(fav.dataset.fav);favorites.has(id)?favorites.delete(id):favorites.add(id);renderProducts();return}
 const add=e.target.closest("[data-add]");if(add){addToCart(Number(add.dataset.add));return}
 const open=e.target.closest("[data-open]");if(open&&!e.target.closest("[data-fav]"))openProduct(Number(open.dataset.open));
 if(e.target.matches("[data-close]"))e.target.closest("dialog").close();
});
$("#searchInput").addEventListener("input",renderProducts);$("#categoryFilter").addEventListener("change",e=>{activeCategory=e.target.value;document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("selected",c.dataset.category===activeCategory));renderProducts()});$("#sortFilter").addEventListener("change",renderProducts);
document.querySelectorAll(".chip").forEach(chip=>chip.addEventListener("click",()=>{activeCategory=chip.dataset.category;$("#categoryFilter").value=activeCategory;document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("selected",c===chip));renderProducts()}));
$("#cartBtn").onclick=()=>{renderCart();$("#cartDialog").showModal()};$("#favoritesBtn").onclick=()=>{activeCategory="All";$("#searchInput").value="";renderProducts();toast(favorites.size?`You have ${favorites.size} saved design(s)`:"No favorites yet")};
$("#signInBtn").onclick=()=>$("#accountDialog").showModal();$("#uploadBtn").onclick=()=>$("#uploadDialog").showModal();
$("#uploadForm").addEventListener("submit",e=>{e.preventDefault();$("#uploadMessage").textContent="Demo received. Connect storage and database to publish this listing.";toast("Demo listing form completed");});
$("#accountForm").addEventListener("submit",e=>{e.preventDefault();toast("Authentication is not connected yet");$("#accountDialog").close()});
$("#checkoutBtn").onclick=()=>toast("Checkout is a demo. Payment integration is required.");
$("#newsletterForm").addEventListener("submit",e=>{e.preventDefault();$("#newsletterMessage").textContent="Thanks for your interest! Connect an email service to activate subscriptions.";e.target.reset()});
$("#year").textContent=new Date().getFullYear();renderProducts();
