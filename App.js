const WA = "94754288940";

const catData = [
  ["🛍️","All","#ffe4e6"],
  ["👕","Fashion","#ffedd5"],
  ["🎧","Electronics","#dbeafe"],
  ["🛋️","Home & Living","#dcfce7"],
  ["💄","Beauty","#fce7f3"],
  ["🛒","Groceries","#fef3c7"],
  ["🚗","Vehicles","#e0e7ff"],
  ["⚽","Sports","#ccfbf1"]
];

document.getElementById("cats").innerHTML = catData.map(c =>
  `<div class="cat" onclick="filterCat('${c[1]}')">
     <span style="background:${c[2]}">${c[0]}</span>${c[1]}
   </div>`
).join("");

let saved = JSON.parse(localStorage.getItem("ml_seller_items") || "[]");
let items = [...saved, ...PRODUCTS];
let cart = JSON.parse(localStorage.getItem("ml_cart") || "[]");

const $ = id => document.getElementById(id);

function toast(msg) {
  let t = $("toast");
  t.textContent = "✓  " + msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

function save() {
  localStorage.setItem("ml_cart", JSON.stringify(cart));
  $("count").textContent = cart.length;
}

function card(p) {
  let i = items.indexOf(p);
  let off = Math.round((1 - p.price / p.old) * 100);
  return `
  <article class="card">
    <img src="${p.img}" onclick="showDetail(${i})">
    <span class="off">-${off}%</span>
    <span class="heart" onclick="toast('Saved to wishlist')">♡</span>
    <div class="cardBody">
      <h3 onclick="showDetail(${i})">${p.name}</h3>
      <div class="stars">★★★★★ 4.9</div>
      <div class="price">Rs. ${p.price.toLocaleString()}</div>
      <span class="old">Rs. ${p.old.toLocaleString()}</span>
      <div class="loc">📍 ${p.loc || "Colombo"}</div>
      <button class="add" onclick="addCart(${i})">Add to Cart</button>
    </div>
  </article>`;
}

function render(list) {
  $("products").innerHTML = list.length ? list.map(card).join("") : "<p>No products found.</p>";
  $("flash").innerHTML = items.slice(0, 5).map(card).join("");
}

function searchItems() {
  let q = $("search").value.toLowerCase();
  render(items.filter(p => p.name.toLowerCase().includes(q)));
}

function filterCat(c) {
  render(c === "All" ? items : items.filter(p => p.cat === c));
  $("shop").scrollIntoView({behavior:"smooth"});
}

function showDetail(i) {
  let p = items[i];
  let d = $("detail");
  d.style.display = "block";
  d.innerHTML = `
    <img src="${p.img}">
    <h2>${p.name}</h2>
    <div class="stars">★★★★★ 4.9 | 120 reviews</div>
    <div class="price" style="font-size:28px">Rs. ${p.price.toLocaleString()}</div>
    <p>${p.desc}</p>
    <p>📍 ${p.loc || "Colombo"} • 🚚 2-4 days • 💵 Cash on Delivery</p>
    <button class="add" onclick="addCart(${i})">Add to Cart</button>`;
  d.scrollIntoView({behavior:"smooth"});
}

function addCart(i) {
  cart.push(items[i]);
  save();
  toast("Added to cart");
}

function showCart() {
  let box = $("cartBox");
  box.style.display = "block";
  $("cartItems").innerHTML = cart.length
    ? cart.map((p,i) => `<p><b>${p.name}</b><br>Rs. ${p.price.toLocaleString()}
        <a href="#" onclick="removeCart(${i});return false">Remove</a></p>`).join("")
    : "<p>Your cart is empty.</p>";
  let t = cart.reduce((a,p) => a + p.price, 0);
  $("total").textContent = cart.length
    ? "Total: Rs. " + (t + 350).toLocaleString() + " (incl. delivery)" : "";
  box.scrollIntoView({behavior:"smooth"});
}

function removeCart(i) {
  cart.splice(i, 1);
  save();
  showCart();
  toast("Removed from cart");
}

function orderWhatsApp() {
  if (!cart.length) return toast("Your cart is empty");
  if (!$("cName").value || !$("cPhone").value || !$("cAddress").value)
    return toast("Please complete your details");
  let t = cart.reduce((a,p) => a + p.price, 0) + 350;
  let msg = "New MarketLanka Order%0A----------------%0A" +
    cart.map(p => p.name + " - Rs. " + p.price.toLocaleString()).join("%0A") +
    "%0A----------------%0ATotal: Rs. " + t.toLocaleString() +
    "%0A%0AName: " + $("cName").value +
    "%0APhone: " + $("cPhone").value +
    "%0AAddress: " + $("cAddress").value;
  window.open("https://wa.me/" + WA + "?text=" + msg);
}

function toggleSeller() {
  let b = $("sellerBox");
  b.style.display = b.style.display === "block" ? "none" : "block";
  b.scrollIntoView({behavior:"smooth"});
}

function addProduct() {
  if (!$("sName").value || !$("sPrice").value)
    return toast("Enter product name and price");
  let p = {
    name: $("sName").value,
    price: +$("sPrice").value,
    old: +$("sPrice").value * 2,
    cat: $("sCat").value,
    loc: "Colombo",
    img: $("sImg").value || items[0].img,
    desc: "Quality product from a MarketLanka seller."
  };
  saved.unshift(p);
  localStorage.setItem("ml_seller_items", JSON.stringify(saved));
  items.unshift(p);
  render(items);
  toast("Product published");
  $("sName").value = $("sPrice").value = $("sImg").value = "";
}

setInterval(() => {
  let d = new Date();
  $("timer").textContent =
    String(23 - d.getHours()).padStart(2,"0") + ":" +
    String(59 - d.getMinutes()).padStart(2,"0") + ":" +
    String(59 - d.getSeconds()).padStart(2,"0");
}, 1000);

save();
render(items);
