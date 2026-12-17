items.push(
  {name:"Rice 5kg Premium",price:1490,old:1890,cat:"Groceries",loc:"Kandy",img:"https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600",desc:"Premium quality rice."},
  {name:"Football Pro",price:2990,old:4990,cat:"Sports",loc:"Colombo",img:"https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=600",desc:"Official size football."}
);
render(items);

document.addEventListener("click", function(e) {
  if (e.target.textContent.trim() === "🔔") {
    alert("Notifications: Flash Sale is live");
  }
});
