const branches = [
  { city: "Ramgarh", state: "Jharkhand", address: "Raj Complex, near Shankar Shivalay Mandir, Nehru Road, Ramgarh 829122", phone: "9835362111", code: "JH-RMG", listed: true },
  { city: "Ranchi", state: "Jharkhand", address: "Near Bada Talab, Seva Sadan, Ranchi 834001", phone: "8210122253", code: "JH-RNC", listed: true },
  { city: "Patna", state: "Bihar", address: "Example service city. Exact branch address is being confirmed.", code: "BR-PAT" },
  { city: "Gaya", state: "Bihar", address: "Example service city. Exact branch address is being confirmed.", code: "BR-GAY" },
  { city: "Dhanbad", state: "Jharkhand", address: "Example service city. Exact branch address is being confirmed.", code: "JH-DHN" },
  { city: "Jamshedpur", state: "Jharkhand", address: "Example service city. Exact branch address is being confirmed.", code: "JH-JSR" }
];

const shipments = {
  VR240681: { from: "Patna", to: "Ranchi", status: "On the way", meaning: "Your goods have left the booking branch and are moving toward Ranchi.", pieces: "12 packages", weight: "486 kg", events: [["16 Dec · 08:40", "Booked at the branch", "Patna"], ["16 Dec · 13:15", "Loaded onto a truck", "Patna"], ["17 Dec · 06:20", "Truck left for Ranchi", "On the road"], ["18 Dec · 09:10", "Reached a stop on the way", "Ramgarh"]] },
  VR240682: { from: "Dhanbad", to: "Patna", status: "Booked", meaning: "The branch has received the booking. The goods are waiting to start their journey.", pieces: "4 packages", weight: "212 kg", events: [["17 Dec · 11:25", "Booked at the branch", "Dhanbad"], ["17 Dec · 12:10", "Pickup confirmed", "Dhanbad"]] },
  VR240683: { from: "Ranchi", to: "Gaya", status: "Out for delivery", meaning: "Your goods have reached the local area and are going to the delivery address.", pieces: "8 packages", weight: "340 kg", events: [["16 Dec · 09:00", "Booked at the branch", "Ranchi"], ["16 Dec · 16:30", "Loaded onto a truck", "Ranchi"], ["17 Dec · 07:50", "Reached another branch", "Patna"], ["18 Dec · 08:30", "Going to the delivery address", "Gaya"]] }
};

const branchGrid = document.querySelector("#branch-grid");
const branchSearch = document.querySelector("#branch-search");
let stateFilter = "All";

function renderBranches() {
  const query = branchSearch.value.trim().toLowerCase();
  const matches = branches.filter(branch => {
    const matchesState = stateFilter === "All" || branch.state === stateFilter;
    const matchesQuery = [branch.city, branch.state, branch.code].some(value => value.toLowerCase().includes(query));
    return matchesState && matchesQuery;
  });

  document.querySelector("#count").textContent = `${matches.length} ${matches.length === 1 ? "location" : "locations"}`;
  branchGrid.innerHTML = matches.length ? matches.map(branch => `
    <article class="branch-card">
      <div class="branch-card-top"><span class="branch-id">${branch.code}</span><span class="branch-kind">${branch.listed ? "Phone available" : "Example city"}</span></div>
      <div class="branch-card-main"><span class="branch-pin" aria-hidden="true">⌖</span><div><h3>${branch.city}</h3><span class="branch-state">${branch.state}</span></div></div>
      <p class="branch-address">${branch.address}</p>
      <div class="branch-card-bottom">${branch.phone ? `<a href="tel:${branch.phone}" class="branch-phone">☎ <span>+91 ${branch.phone}</span></a><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.address)}" class="branch-action" target="_blank" rel="noopener noreferrer">View map</a>` : `<span class="branch-phone">No local phone listed yet</span><a href="tel:9835362111" class="branch-action">Ask Ramgarh</a>`}</div>
    </article>`).join("") : '<p class="empty-branches">No branches match your search. Try another city or state.</p>';
}

document.querySelectorAll("[data-state]").forEach(button => {
  button.addEventListener("click", () => {
    stateFilter = button.dataset.state;
    document.querySelectorAll("[data-state]").forEach(item => item.classList.toggle("chosen", item === button));
    renderBranches();
  });
});
branchSearch.addEventListener("input", renderBranches);
renderBranches();

function showTracking(rawNumber) {
  const number = rawNumber.trim().toUpperCase();
  const shipment = shipments[number];
  const result = document.querySelector("#result");
  if (!number) {
    result.innerHTML = '<p class="tracking-error">Type the receipt number from your booking slip. You can try VR240681 to see an example.</p>';
    return;
  }
  if (!shipment) {
    result.innerHTML = '<p class="tracking-error">This number has no sample journey here. Try VR240681, or call your branch for a real delivery update.</p>';
    return;
  }
  result.innerHTML = `<article class="shipment">
    <div class="shipment-head"><span><i></i>${shipment.status}</span><b>${number}</b></div>
    <p class="shipment-meaning">${shipment.meaning}</p>
    <div class="shipment-route"><div><small>FROM</small><strong>${shipment.from}</strong></div><span aria-hidden="true">to</span><div><small>TO</small><strong>${shipment.to}</strong></div></div>
    <div class="shipment-meta">${shipment.pieces} <span>·</span> ${shipment.weight}</div>
    <div class="timeline">${shipment.events.map((event, index) => `<div class="timeline-event ${index === shipment.events.length - 1 ? "current" : ""}"><i></i><div><b>${event[1]}</b><small>${event[0]} · ${event[2]}</small></div></div>`).join("")}</div>
    <div class="shipment-help"><small>Example journey. Dates and updates shown here are sample information.</small><a href="#branches">Find a branch to call</a></div>
  </article>`;
}

document.querySelector("#track-form").addEventListener("submit", event => {
  event.preventDefault();
  const number = document.querySelector("#lr").value.trim();
  showTracking(number);
  if (number) history.replaceState({}, "", `?track=${encodeURIComponent(number)}#track`);
});
document.querySelector(".sample").addEventListener("click", () => {
  document.querySelector("#lr").value = "VR240681";
  showTracking("VR240681");
});
const initialNumber = new URLSearchParams(location.search).get("track");
if (initialNumber) {
  document.querySelector("#lr").value = initialNumber;
  showTracking(initialNumber);
}

const menuButton = document.querySelector(".menu-toggle");
menuButton.addEventListener("click", () => {
  const isOpen = document.querySelector("#site-nav").classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});
document.querySelectorAll("#site-nav a").forEach(link => link.addEventListener("click", () => {
  document.querySelector("#site-nav").classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));
