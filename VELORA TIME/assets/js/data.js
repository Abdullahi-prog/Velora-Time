export const DB_KEYS={products:"velora_products",cart:"velora_cart",orders:"velora_orders",seeded:"velora_seeded",session:"velora_admin_session"};
export const money=(value)=>new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(Number(value)||0);
export const defaultProducts=[
{id:"vt-001",name:"Aurelia Slim 36",price:58000,image:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&h=700&q=80",description:"A restrained champagne-dial watch with a brushed case and supple leather strap for polished daily wear.",category:"budget",brand:"Velora",rating:4.6,stock:14,discountPrice:52000,tags:["slim","leather","daily"]},
{id:"vt-002",name:"Monaco Dusk Steel",price:92000,image:"https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&fit=crop",description:"A clean steel bracelet watch with a smoked grey dial and compact case profile.",category:"budget",brand:"Velora",rating:4.7,stock:11,tags:["steel","minimal","office"]},
{id:"vt-003",name:"Cedarline Date",price:74000,image:"https://picsum.photos/seed/velora-cedarline-date/900/700",description:"Warm indices and a practical date window make this a refined weekday companion.",category:"budget",brand:"Velora",rating:4.4,stock:19,discountPrice:69000,tags:["date","classic","brown strap"]},
{id:"vt-004",name:"Noir Coast Mesh",price:66000,image:"https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=900&h=700&q=80",description:"Matte black dial, Milanese mesh bracelet, and a quiet silhouette for evening dressing.",category:"budget",brand:"Velora",rating:4.5,stock:8,tags:["mesh","black dial","evening"]},
{id:"vt-005",name:"Ivory Index Quartz",price:45000,image:"https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&fit=crop",description:"A reliable quartz watch with ivory dial clarity and narrow polished markers.",category:"budget",brand:"Velora",rating:4.2,stock:24,tags:["quartz","ivory","starter"]},
{id:"vt-006",name:"Bronze Vale 40",price:88000,image:"https://picsum.photos/seed/velora-bronze-vale/900/700",description:"Muted bronze accents, sapphire-look mineral crystal, and a smooth tan strap.",category:"budget",brand:"Velora",rating:4.7,stock:10,tags:["bronze","tan strap","gift"]},
{id:"vt-007",name:"Pearl Court Petite",price:63000,image:"https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&h=700&q=80",description:"A petite pearl-tone dial designed for low-profile elegance and stacked bracelets.",category:"budget",brand:"Velora",rating:4.5,stock:17,tags:["petite","pearl","dress"]},
{id:"vt-008",name:"Ridgefield Chrono",price:118000,image:"https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&fit=crop",description:"A sporty chronograph-inspired layout softened by polished pushers and balanced spacing.",category:"budget",brand:"Velora",rating:4.6,stock:9,tags:["chrono","sport","steel"]},
{id:"vt-009",name:"Linen Dial Classic",price:79000,image:"https://picsum.photos/seed/velora-linen-dial/900/700",description:"Subtle linen dial texture and a slim case offer character without visual clutter.",category:"budget",brand:"Velora",rating:4.3,stock:16,tags:["texture","classic","minimal"]},
{id:"vt-010",name:"Harbour Blue 39",price:105000,image:"https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=900&h=700&q=80",description:"Deep blue dial, polished bezel, and versatile bracelet for workdays and weekends.",category:"budget",brand:"Velora",rating:4.8,stock:12,discountPrice:97000,tags:["blue dial","bracelet","versatile"]},
{id:"vt-011",name:"Sable Field Automatic",price:185000,image:"https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&fit=crop",description:"An automatic field watch with sand-colored lume, domed crystal, and stitched leather.",category:"premium",brand:"Velora Atelier",rating:4.8,stock:7,tags:["automatic","field","lume"]},
{id:"vt-012",name:"Eclipse Open Heart",price:265000,image:"https://picsum.photos/seed/velora-eclipse-open-heart/900/700",description:"Open-heart movement display framed by a smoky dial and rose-tone chapter ring.",category:"premium",brand:"Velora Atelier",rating:4.9,stock:5,tags:["open heart","automatic","rose tone"]},
{id:"vt-013",name:"Mariner Ceramic GMT",price:410000,image:"https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=900&h=700&q=80",description:"A travel-ready GMT-style watch with ceramic bezel feel and high-contrast legibility.",category:"premium",brand:"Velora Atelier",rating:4.9,stock:4,discountPrice:389000,tags:["gmt","ceramic","travel"]},
{id:"vt-014",name:"Regent Moonphase",price:520000,image:"https://images.pexels.com/photos/364822/pexels-photo-364822.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&fit=crop",description:"Moonphase complication styling, layered dial, and an alligator-grain strap for formal wear.",category:"premium",brand:"Velora Atelier",rating:5,stock:3,tags:["moonphase","formal","collector"]},
{id:"vt-015",name:"Orion Skeleton",price:620000,image:"https://picsum.photos/seed/velora-orion-skeleton/900/700",description:"A skeletonized statement piece with polished bridges and architectural depth.",category:"premium",brand:"Velora Atelier",rating:4.8,stock:2,tags:["skeleton","statement","mechanical"]},
{id:"vt-016",name:"Maison Gold Reserve",price:890000,image:"https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&h=700&q=80",description:"A flagship dress watch with gold-tone case, reserve indicator, and hand-finished detailing.",category:"premium",brand:"Velora Maison",rating:5,stock:2,tags:["flagship","gold tone","reserve"]},
{id:"vt-017",name:"Ashford Ultra Thin",price:340000,image:"https://images.pexels.com/photos/236900/pexels-photo-236900.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&fit=crop",description:"Ultra-thin case architecture and a satin silver dial for black-tie minimalism.",category:"premium",brand:"Velora Atelier",rating:4.7,stock:6,tags:["ultra thin","dress","silver"]},
{id:"vt-018",name:"Crownline Day-Date",price:295000,image:"https://picsum.photos/seed/velora-crownline-daydate/900/700",description:"Day-date practicality with applied markers and a five-link bracelet silhouette.",category:"premium",brand:"Velora Atelier",rating:4.8,stock:5,tags:["day date","bracelet","executive"]},
{id:"vt-019",name:"Terra Bronze Diver",price:455000,image:"https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=900&h=700&q=80",description:"A bronze-tone diver-inspired watch with strong bezel grip and warm vintage character.",category:"premium",brand:"Velora Atelier",rating:4.9,stock:4,tags:["diver","bronze","vintage"]},
{id:"vt-020",name:"Celeste Diamond Bezel",price:735000,image:"https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&fit=crop",description:"A refined occasion watch with crystal-set bezel styling and a luminous mother-of-pearl effect.",category:"premium",brand:"Velora Maison",rating:5,stock:3,tags:["occasion","bezel","luminous"]},
{id:"vt-021",name:"Westport Green Automatic",price:225000,image:"https://picsum.photos/seed/velora-westport-green/900/700",description:"Emerald sunburst dial, automatic movement, and polished baton markers.",category:"premium",brand:"Velora Atelier",rating:4.8,stock:6,tags:["green dial","automatic","sunburst"]},
{id:"vt-022",name:"Lineage Two-Tone",price:155000,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&h=700&q=80",description:"Two-tone bracelet styling with a champagne dial for a confident everyday statement.",category:"budget",brand:"Velora",rating:4.6,stock:13,tags:["two tone","champagne","statement"]},
{id:"vt-023",name:"Slate Pilot 42",price:132000,image:"https://images.pexels.com/photos/1034065/pexels-photo-1034065.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&fit=crop",description:"Large Arabic numerals, slate dial, and a brushed case inspired by cockpit instruments.",category:"budget",brand:"Velora",rating:4.5,stock:10,tags:["pilot","slate","legible"]},
{id:"vt-024",name:"Opal Square Dress",price:84000,image:"https://picsum.photos/seed/velora-opal-square/900/700",description:"A square-case dress watch with opal-tone dial and narrow leather strap.",category:"budget",brand:"Velora",rating:4.4,stock:15,tags:["square","opal","dress"]},
{id:"vt-025",name:"Grand Tonneau Reserve",price:575000,image:"https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=900&h=700&q=80",description:"A curved tonneau case with reserve display styling and a richly layered dial.",category:"premium",brand:"Velora Maison",rating:4.9,stock:3,tags:["tonneau","reserve","collector"]}
];

export function seedDatabase(){
  if(localStorage.getItem(DB_KEYS.seeded) !== "v2"){
    localStorage.setItem(DB_KEYS.products,JSON.stringify(defaultProducts));
    if(!localStorage.getItem(DB_KEYS.cart)) {
      localStorage.setItem(DB_KEYS.cart,JSON.stringify([]));
    }
    if(!localStorage.getItem(DB_KEYS.orders)) {
      localStorage.setItem(DB_KEYS.orders,JSON.stringify([]));
    }
    localStorage.setItem(DB_KEYS.seeded,"v2");
  }
}

const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
export const getProducts=()=>read(DB_KEYS.products,[]);
export const saveProducts=(products)=>localStorage.setItem(DB_KEYS.products,JSON.stringify(products));
export const getOrders=()=>read(DB_KEYS.orders,[]);
export const saveOrders=(orders)=>localStorage.setItem(DB_KEYS.orders,JSON.stringify(orders));
export const getCart=()=>read(DB_KEYS.cart,[]);
export const saveCart=(cart)=>localStorage.setItem(DB_KEYS.cart,JSON.stringify(cart));
export const getProduct=(id)=>getProducts().find((p)=>p.id===id);
export function getCartDetailed(){const products=getProducts();return getCart().map((item)=>{const product=products.find((p)=>p.id===item.id);return product?{...item,product,lineTotal:(product.discountPrice||product.price)*item.qty}:null}).filter(Boolean)}
export function cartTotal(){return getCartDetailed().reduce((sum,item)=>sum+item.lineTotal,0)}
export function addToCart(id,qty=1){const product=getProduct(id);if(!product)throw new Error("Watch not found");const cart=getCart();const found=cart.find((item)=>item.id===id);if(found){found.qty=Math.min(product.stock,found.qty+qty)}else{cart.push({id,qty:Math.min(product.stock,qty)})}saveCart(cart);return cart}
export function updateCartQty(id,qty){const product=getProduct(id);const next=getCart().map((item)=>item.id===id?{...item,qty:Math.max(1,Math.min(product?.stock||1,Number(qty)||1))}:item);saveCart(next)}
export function removeFromCart(id){saveCart(getCart().filter((item)=>item.id!==id))}
export function clearCart(){saveCart([])}
export function cartCount(){return getCart().reduce((sum,item)=>sum+item.qty,0)}
export function createProductId(){return `vt-${Date.now().toString(36)}`}
export function createOrder(customer){const items=getCartDetailed();const order={id:`VO-${Date.now().toString().slice(-6)}`,customer,items,total:cartTotal(),status:"New",date:new Date().toISOString()};const orders=[order,...getOrders()];saveOrders(orders);clearCart();return order}
export function escapeText(value){return String(value??"").replace(/[&<>"]/g,(char)=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[char]))}