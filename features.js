let wishlist = JSON.parse(localStorage.getItem("ml_wishlist") || "[]");

items.push(
  {name:"Fresh Vegetables Pack",price:1290,old:1990,cat:"Groceries",loc:"Colombo",img:"https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600",desc:"Fresh daily vegetables."},
  {name:"Rice 5kg Premium",price:1490,old:1890,cat:"Groceries",loc:"Kandy",img:"https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600",desc:"Premium quality rice."},
  {name:"Car Phone Holder",price:1990,old:3990,cat:"Vehicles",loc:"Colombo",img:"https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600",desc:"Strong grip car holder."},
  {name:"Motorbike Helmet",price:7990,old:12990,cat:"Vehicles",loc:"Gampaha",img:"https://images.unsplash.com/photo-1557803175-2358fb1a4c0d?w=600",desc:"Certified safety helmet."},
  {name:"Football Pro",price:2990,old:4990,cat:"Sports",loc:"Colombo",img:"https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=600",desc:"Official size football."},
  {name:"Yoga Mat Premium",price:2490,old:4490,cat:"Sports",loc:"Negombo",img:"https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600",desc:"Non-slip exercise mat."}
);
render(items);

function showPanel(title, body) {
  let old = document.getElementById("mlPanel");
  if (old) old.remove();
  let d = document.createElement("div");
  d.id = "mlPanel";
  d.style.cssText = "background:#fff;margin:14px;padding:18px;border-radius:16px;box-shadow:0 4px 20px rgba(0,0,0,.12);position:relative;z-index:999";
  d.innerHTML = "<h2>" + title + "</h2>" + body +
    '<button onclick="document.getElementById(\'mlPanel\').remove()" style="width:100%;padding:13px;border:0;border-radius:10px;background:#ff7a00;color:#fff;font-weight:bold">Close</button>';
  document.body.prepend(d);
  window.scrollTo({top:0, behavior:"smooth"});
}

window.saveAccount = function() {
  let name = document.getElementById("aName").value;
  let phone = document.getElementById("aPhone").value;
  if (!name || !phone) return toast("Enter your name and number");
  localStorage.setItem("ml_user", JSON.stringify({name:name, phone:phone}));
  document.getElementById("mlPanel").remove();
  toast("Welcome, " + name);
};

document.addEventListener("click", function(e) {
  let t = e.target;
  let text = (t.textContent || "").trim();

  if (t.classList && t.classList.contains("heart")) {
    e.preventDefault(); e.stopImmediatePropagation();
    let name = t.closest(".card").querySelector("h3").textContent;
    if (wishlist.includes(name)) {
      wishlist = wishlist.filter(x => x !== name);
      t.textContent = "♡"; t.style.color = "";
      toast("Removed from wishlist");
    } else {
      wishlist.push(name);
      t.textContent = "♥"; t.style.color = "#e11d48";
      toast("Saved to wishlist");
    }
    localStorage.setItem("ml_wishlist", JSON.stringify(wishlist));
    return;
  }

  if (text === "🔔") {
    e.preventDefault(); e.stopImmediatePropagation();
    showPanel("🔔 Notifications",
      "<p>⚡ <b>Flash Sale</b> is live, up to 70% OFF</p>" +
      "<p>🚚 Free delivery on orders over Rs. 5,000</p>" +
      "<p>🏪 Sell on MarketLanka islandwide</p>");
    return;
  }

  if (text === "♡" && t.closest("header")) {
    e.preventDefault(); e.stopImmediatePropagation();
    showPanel("♡ My Wishlist", wishlist.length
      ? wishlist.map(n => "<p><b>" + n + "</b></p>").join("")
      : "<p>Your wishlist is empty. Tap ♡ on any product.</p>");
    return;
  }

  if (text === "📷") {
    e.preventDefault(); e.stopImmediatePropagation();
    let input = document.createElement("input");
    input.type = "file"; input.accept = "image/*";
    input.onchange = () => toast("Photo received. Visual search coming soon");
    input.click();
    return;
  }

  if (text.includes("Deliver to")) {
    e.preventDefault(); e.stopImmediatePropagation();
    let city = prompt("Enter your city", "Colombo 07");
    if (city) {
      t.closest("span").innerHTML = "📍 Deliver to <b>" + city + "</b>⌄";
      localStorage.setItem("ml_city", city);
      toast("Delivery location updated");
    }
    return;
  }

  if (text.includes("Sinhala") || text.includes("සිංහල")) {
    e.preventDefault(); e.stopImmediatePropagation();
    let si = !text.includes("සිංහල");
    t.closest("span").innerHTML = si ? "🌐 <b>සිංහල</b> | EN" : "🌐 Sinhala | <b>EN</b>";
    document.getElementById("search").placeholder = si
      ? "බඩු, brands, shops සොයන්න..." : "Search products, brands, shops...";
    toast(si ? "සිංහල තෝරුවා" : "English selected");
    return;
  }

  if (text.includes("Account")) {
    e.preventDefault(); e.stopImmediatePropagation();
    let user = JSON.parse(localStorage.getItem("ml_user") || "null");
    if (user) {
      showPanel("👤 " + user.name,
        "<p>" + user.phone + "</p><p>🛒 Cart items: " + cart.length +
        "</p><p>♡ Wishlist items: " + wishlist.length + "</p>");
    } else {
      showPanel("Welcome to MarketLanka",
        '<input id="aName" placeholder="Your name" style="width:100%;padding:13px;margin:7px 0;border:1px solid #ddd;border-radius:10px;box-sizing:border-box">' +
        '<input id="aPhone" placeholder="Mobile number" style="width:100%;padding:13px;margin:7px 0;border:1px solid #ddd;border-radius:10px;box-sizing:border-box">' +
        '<button onclick="saveAccount()" style="width:100%;padding:13px;margin:7px 0;border:0;border-radius:10px;background:#e11d48;color:#fff;font-weight:bold">Create Account</button>');
    }
    return;
  }
}, true);
