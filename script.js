const products = [
  {id:1,name:"School Supplies Starter Kit",price:149,category:"School Supplies",emoji:"📚",description:"Notebooks, pens, pencil, eraser and highlighter in one student-priced set."},
  {id:2,name:"Project Materials Pack",price:129,category:"Projects",emoji:"✂️",description:"Illustration board, colored paper, glue, scissors and tape for class projects."},
  {id:3,name:"Tech Accessories Bundle",price:299,category:"Tech",emoji:"🎧",description:"USB flash drive, charging cable and earphones for online and lab work."},
  {id:4,name:"CampusCart Shirt",price:249,category:"Apparel",emoji:"👕",description:"Comfortable everyday navy shirt. Sample sizes: S to XL."},
  {id:5,name:"Exam Week Essentials",price:99,category:"School Supplies",emoji:"✏️",description:"Test booklet, ballpens, correction tape and a clear envelope."}
];
let cart = {};
let activeCategory = "All";
const $ = id => document.getElementById(id);
const money = value => "₱" + value.toFixed(2);

function renderProducts(){
  const term = $("searchInput").value.trim().toLowerCase();
  const visible = products.filter(p => (activeCategory==="All" || p.category===activeCategory) &&
    (p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)));
  $("productGrid").innerHTML = visible.length ? visible.map(p=>`
    <article class="product-card">
      <div class="product-visual"><span class="category-label">${p.category}</span>${p.emoji}</div>
      <div class="product-info"><h3>${p.name}</h3><p>${p.description}</p>
        <div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">＋ Add to cart</button></div>
      </div>
    </article>`).join("") : `<div class="no-results">No products found. Try another search.</div>`;
}
function renderCart(){
  const entries = Object.entries(cart).filter(([,qty])=>qty>0);
  const count = entries.reduce((sum,[,qty])=>sum+qty,0);
  const subtotal = entries.reduce((sum,[id,qty])=>sum+products.find(p=>p.id===Number(id)).price*qty,0);
  const fee = $("deliveryMethod").value==="delivery" && count ? 60 : 0;
  $("cartCount").textContent = count;
  $("cartItems").innerHTML = entries.length ? entries.map(([id,qty])=>{
    const p=products.find(x=>x.id===Number(id));
    return `<div class="cart-item"><div class="cart-item-emoji">${p.emoji}</div><div><strong>${p.name}</strong><small>${money(p.price)} each</small><div class="quantity"><button data-change="${id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${qty}</span><button data-change="${id}" data-delta="1" aria-label="Increase quantity">＋</button><button class="remove-btn" data-remove="${id}">Remove</button></div></div><strong>${money(p.price*qty)}</strong></div>`;
  }).join("") : `<p class="empty-cart">Your cart is empty. Add something useful for campus life!</p>`;
  $("subtotal").textContent=money(subtotal); $("deliveryFee").textContent=money(fee); $("grandTotal").textContent=money(subtotal+fee);
}
function showCart(){ $("cartPanel").classList.add("open"); $("overlay").classList.add("show"); $("cartPanel").setAttribute("aria-hidden","false"); }
function hideCart(){ $("cartPanel").classList.remove("open"); $("overlay").classList.remove("show"); $("cartPanel").setAttribute("aria-hidden","true"); }
$("productGrid").addEventListener("click",e=>{const btn=e.target.closest("[data-add]");if(!btn)return;const id=btn.dataset.add;cart[id]=(cart[id]||0)+1;renderCart();btn.textContent="Added ✓";setTimeout(()=>btn.textContent="＋ Add to cart",900);});
$("cartItems").addEventListener("click",e=>{
  const change=e.target.closest("[data-change]"),remove=e.target.closest("[data-remove]");
  if(change){const id=change.dataset.change;cart[id]=Math.max(0,(cart[id]||0)+Number(change.dataset.delta));if(!cart[id])delete cart[id];}
  if(remove)delete cart[remove.dataset.remove];
  renderCart();
});
$("filters").addEventListener("click",e=>{const btn=e.target.closest("[data-category]");if(!btn)return;activeCategory=btn.dataset.category;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));renderProducts();});
$("searchInput").addEventListener("input",renderProducts);
$("deliveryMethod").addEventListener("change",renderCart);
$("openCart").addEventListener("click",showCart);$("closeCart").addEventListener("click",hideCart);$("overlay").addEventListener("click",hideCart);
$("checkoutBtn").addEventListener("click",()=>{
  if(!Object.keys(cart).length){$("cartItems").innerHTML='<p class="empty-cart">Your cart is empty. Add a product first.</p>';return;}
  const total=$("grandTotal").textContent;
  $("confirmationText").textContent=`Your selected items have a sample total of ${total}. This is only a class-project demonstration. No order was sent, no payment was made, and no products will be delivered.`;
  hideCart();$("confirmationModal").classList.add("show");
});
function closeModal(){$("confirmationModal").classList.remove("show");}
$("closeModal").addEventListener("click",closeModal);$("doneBtn").addEventListener("click",closeModal);
$("confirmationModal").addEventListener("click",e=>{if(e.target===$("confirmationModal"))closeModal();});
$("menuToggle").addEventListener("click",()=>{const open=$("mainNav").classList.toggle("open");$("menuToggle").setAttribute("aria-expanded",String(open));});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>{$("mainNav").classList.remove("open");$("menuToggle").setAttribute("aria-expanded","false");}));
renderProducts();renderCart();
