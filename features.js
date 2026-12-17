// MarketLanka extra features - wishlist, notifications, location, account
let wishlist = JSON.parse(localStorage.getItem("ml_wishlist") || "[]");

// Extra products for empty categories
items.push(
  {name:"Fresh Vegetables Pack",price:1290,old:1990,cat:"Groceries",loc:"Colombo",img:"https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600",desc:"Fresh daily vegetables."},
  {name:"Rice 5kg Premium",price:1490,old:1890,cat:"Groceries",loc:"Kandy",img:"https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600",desc:"Premium quality rice."},
  {name:"Car Phone Holder",price:1990,old:3990,cat:"Vehicles",loc:"Colombo",img:"https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600",desc:"Strong grip car holder."},
  {name:"Motorbike Helmet",price:7990,old:12990,cat:"Vehicles",loc:"Gampaha",img:"https://images.unsplash.com/photo-1557803175-2358fb1a4c0d?w=600",desc:"Certified safety helmet."},
  {name:"Football Pro",price:2990,old:4990,cat:"Sports",loc:"Colombo",img:"https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=600",desc:"Official size football."},
  {name:"Yoga Mat Premium",price:2490,old:4490,cat:"Sports",loc:"Negombo",img:"https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600",desc:"Non-slip exercise mat."}
);
render(items);

// Panel ekak hadana helper eka
function panel(id, html) {
  let old = document.getElementById(id);
  if (old) old.remove();
  let d = document.createElement("div");
  d.id = id;
  d.className = "box";
  d.style.display = "block";
  d.innerHTML = html + `<button class="add" onclick="document.getElementById('${id}').remove()">Close</button>`;
  document.querySelector("header").after(d);
  d.scrollIntoView({behavior:"smooth"});
}

// Heart click - aththa wishlist eka
document.addEventListener("click", function(e) {
  if (!e.target.classList.contains("heart")) return;
  e.stopPropagation();
  let name = e.target.closest(".card").querySelector("h3").textContent;
  if (wishlist.includes(name)) {
    wishlist = wishlist.filter(x => x !== name);
    e.target.textContent = "♡";
    toast("Removed from wishlist");
  } else {
    wishlist.push(name);
    e.target.textContent = "♥";
    e.target.style.color = "#e11d48";
    toast("Saved to wishlist");
  }
  localStorage.setItem("ml_wishlist", JSON.stringify(wishlist));
}, true);

// Uda icons tika hoyala wada karanna hadanawa
let icons = document.querySelectorAll(".icons span");
icons[0].onclick = () => panel("wishPanel",
  "<h2>♡ My Wishlist</h2>" + (wishlist.length
    ? wishlist.map(n => `<p><b>${n}</b></p>`).join("")
    : "<p>Your wishlist is empty. Tap ♡ on any product.</p>"));

icons[1].onclick = () => panel("notePanel", `
  <h2>🔔 Notifications</h2>
  <p>⚡ <b>Flash Sale</b> is live - up to 70% OFF</p>
  <p>🚚 Free delivery on orders over Rs. 5,000</p>
  <p>🏪 Sell on MarketLanka and reach islandwide customers</p>`);

// Camera - photo ekakin search karanna file eka open karanawa
document.querySelector(".cam").onclick = () => {
  let input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";
  input.onchange = () => toast("Photo received. Visual search coming soon");
  input.click();
};

// Deliver to - town eka wenas karanna
let deliver = document.querySelector(".deliver span");
deliver.style.cursor = "pointer";
deliver.onclick = () => {
  let city = prompt("Enter your city", "Colombo 07");
  if (city) {
    deliver.innerHTML = "📍 Deliver to <b>" + city + "</b>⌄";
    localStorage.setItem("ml_city", city);
    toast("Delivery location updated");
  }
};
let savedCity = localStorage.getItem("ml_city");
if (savedCity) deliver.innerHTML = "📍 Deliver to <b>" + savedCity + "</b>⌄";

// Language toggle
let lang = document.querySelectorAll(".deliver span")[1];
lang.style.cursor = "pointer";
lang.onclick = () => {
  let sinhala = lang.textContent.includes("EN") && !lang.dataset.si;
  lang.dataset.si = sinhala ? "1" : "";
  lang.innerHTML = sinhala ? "🌐 <b>සිංහල</b> | EN" : "🌐 Sinhala | <b>EN</b>";
  document.getElementById("search").placeholder =
    sinhala ? "බඩු, brands, shops සොයන්න..." : "Search products, brands, shops...";
  toast(sinhala ? "සිංහල තෝරුවා" : "English selected");
};

// See All links
document.querySelectorAll(".section a").forEach(a => {
  a.onclick = e => { e.preventDefault(); filterCat("All"); };
});

// Account button - yata menu eke anthima eka
let accountBtn = document.querySelectorAll(".bottom button")[4];
function showAccount() {
  let user = JSON.parse(localStorage.getItem("ml_user") || "null");
  if (user) {
    panel("accPanel", `<h2>👤 ${user.name}</h2><p>${user.phone}</p>
      <p>🛒 Cart items: ${cart.length}</p><p>♡ Wishlist items: ${wishlist.length}</p>
      <button class="primary" onclick="localStorage.removeItem('ml_user');document.getElementById('accPanel').remove();toast('Logged out')">Log Out</button><br><br>`);
  } else {
    panel("accPanel", `<h2>Welcome to MarketLanka</h2>
      <input id="aName" placeholder="Your name">
      <input id="aPhone" placeholder="Mobile number">
      <button class="primary" onclick="saveAccount()">Create Account</button><br><br>`);
  }
}
window.saveAccount = function() {
  let name = document.getElementById("aName").value;
  let phone = document.getElementById("aPhone").value;
  if (!name || !phone) return toast("Enter your name and number");
  localStorage.setItem("ml_user", JSON.stringify({name, phone}));
  document.getElementById("accPanel").remove();
  toast("Welcome, " + name);
};
accountBtn.onclick = showAccount;
alert("features finished");
