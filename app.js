ript
Script
 · JS
// Apna WhatsApp number yahan likhein (country code ke saath, + ke baghair)
const WHATSAPP = "923222246024";
 
// Raqam wale quick buttons
const amount = document.getElementById("amount");
const buttons = document.querySelectorAll("[data-amount]");
const highlight = () =>
  buttons.forEach(b => b.classList.toggle("active", b.dataset.amount === amount.value));
 
buttons.forEach(b => b.addEventListener("click", () => {
  amount.value = b.dataset.amount;
  highlight();
}));
amount.addEventListener("input", highlight);
 
// Form ki maloomat se WhatsApp message banana
document.querySelectorAll("form[data-title]").forEach(form => {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const lines = [...new FormData(form)].map(([k, v]) => k + ": " + v);
    const msg = encodeURIComponent(form.dataset.title + "\n" + lines.join("\n"));
    window.open("https://wa.me/" + WHATSAPP + "?text=" + msg, "_blank");
  });
});
 
// Program card se seedha donation form par jana
document.querySelectorAll("[data-program]").forEach(b => b.addEventListener("click", () => {
  document.querySelector('[name="Program"]').value = b.dataset.program;
  document.getElementById("donate").scrollIntoView();
  amount.focus({ preventScroll: true });
}));
 
// Zakat calculator
document.getElementById("calc").addEventListener("submit", e => {
  e.preventDefault();
  let total = 0;
  document.querySelectorAll(".plus").forEach(i => total += Number(i.value));
  total -= Number(document.getElementById("debt").value);
  const nisab = Number(document.getElementById("nisab").value);
  document.getElementById("result").textContent = total >= nisab
    ? "Aap ki zakat: Rs " + Math.round(total * 0.025).toLocaleString()
    : "Raqam nisab se kam hai, zakat farz nahi banti.";
});
 
// Mobile menu
const menu = document.getElementById("menu");
const nav = menu.parentElement;
const setMenu = open => {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
};
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
 
// Bachon ke cards: yahan asli tafseel likhein, tasveer images folder mein rakhein
const cases = [
  { title: "Namuna: Taleem", need: "School fees aur kitabein", goal: 15000, raised: 0, photo: "images/bacha1.jpg" },
  { title: "Namuna: Ilaj", need: "Dawai aur ilaj ka kharcha", goal: 30000, raised: 0, photo: "images/bacha2.jpg" },
  { title: "Namuna: Khana", need: "Ek mahine ka ration", goal: 8000, raised: 0, photo: "images/bacha3.jpg" }
];
 
const program = document.querySelector('[name="Program"]');
cases.forEach(c => {
  program.add(new Option(c.title));
  const card = document.createElement("article");
  card.className = "case";
  card.innerHTML = `<div class="photo">Tasveer yahan<img src="${c.photo}" alt="${c.title}" onerror="this.remove()"></div>
    <div><h3>${c.title}</h3><p>${c.need}</p>
    <progress value="${c.raised}" max="${c.goal}"></progress>
    <p>Rs ${c.raised.toLocaleString()} jama, Rs ${c.goal.toLocaleString()} darkaar</p>
    <button class="btn gold">Is ki madad karein</button></div>`;
  card.querySelector("button").addEventListener("click", () => {
    program.value = c.title;
    document.getElementById("donate").scrollIntoView();
    amount.focus({ preventScroll: true });
  });
  document.getElementById("caseList").append(card);
});
 
 