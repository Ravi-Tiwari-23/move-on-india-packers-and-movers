const branches = [
  { city: "Ramgarh", state: "Jharkhand", address: "Raj Complex, near Shankar Shivalay Mandir, Nehru Road, Ramgarh 829122", phone: "9835362111", code: "JH-RMG", listed: true },
  { city: "Ranchi", state: "Jharkhand", address: "Near Bada Talab, Seva Sadan, Ranchi 834001", phone: "8210122253", code: "JH-RNC", listed: true },
  { city: "Patna", state: "Bihar", address: "Transport Nagar, Pahari, Patna, Bihar", code: "BR-PAT" },
  { city: "Gaya", state: "Bihar", address: "Gaya city service point, Bihar", code: "BR-GAY" },
  { city: "Dhanbad", state: "Jharkhand", address: "Dhanbad city service point, Jharkhand", code: "JH-DHN" },
  { city: "Jamshedpur", state: "Jharkhand", address: "Jamshedpur city service point, Jharkhand", code: "JH-JSR" }
];

const shipments = {
  VR240681: { from: "Patna", to: "Ranchi", status: "In transit", eta: "18 Dec 2026", pieces: "12 pieces", weight: "486 kg", events: [["16 Dec · 08:40", "Consignment booked", "Patna branch"], ["16 Dec · 13:15", "Loaded for dispatch", "Patna hub"], ["17 Dec · 06:20", "Departed for Ranchi", "Line haul"], ["18 Dec · 09:10", "Arrived at Ramgarh transit hub", "Ramgarh"]] },
  VR240682: { from: "Dhanbad", to: "Patna", status: "Booked", eta: "19 Dec 2026", pieces: "4 pieces", weight: "212 kg", events: [["17 Dec · 11:25", "Consignment booked", "Dhanbad branch"], ["17 Dec · 12:10", "Pickup confirmed", "Dhanbad"]] },
  VR240683: { from: "Ranchi", to: "Gaya", status: "Out for delivery", eta: "18 Dec 2026", pieces: "8 pieces", weight: "340 kg", events: [["16 Dec · 09:00", "Consignment booked", "Ranchi branch"], ["16 Dec · 16:30", "Loaded for dispatch", "Ranchi hub"], ["17 Dec · 07:50", "Arrived at Patna hub", "Patna"], ["18 Dec · 08:30", "Out for delivery", "Gaya"]] }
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
      <div class="branch-card-top"><span class="branch-id">${branch.code}</span><span class="branch-kind">${branch.listed ? "Listed contact" : "Sample location"}</span></div>
      <div class="branch-card-main"><span class="branch-pin" aria-hidden="true">⌖</span><div><h3>${branch.city}</h3><span class="branch-state">${branch.state}</span></div></div>
      <p class="branch-address">${branch.address}</p>
      <div class="branch-card-bottom">${branch.phone ? `<a href="tel:${branch.phone}" class="branch-phone">☎ <span>+91 ${branch.phone}</span></a><a href="tel:${branch.phone}" class="branch-action">Call branch ↗</a>` : `<span class="branch-phone">Contact details pending</span><span class="branch-action inactive">Service point</span>`}</div>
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
    result.innerHTML = '<p class="tracking-error">Enter an LR number to check a consignment.</p>';
    return;
  }
  if (!shipment) {
    result.innerHTML = '<p class="tracking-error">No consignment found for that LR number. Check the number and try again.</p>';
    return;
  }
  result.innerHTML = `<article class="shipment">
    <div class="shipment-head"><span><i></i>${shipment.status}</span><b>${number}</b></div>
    <div class="shipment-route"><div><small>ORIGIN</small><strong>${shipment.from}</strong></div><span aria-hidden="true">→</span><div><small>DESTINATION</small><strong>${shipment.to}</strong></div><div class="shipment-eta"><small>EST. DELIVERY</small><strong>${shipment.eta}</strong></div></div>
    <div class="shipment-meta">${shipment.pieces} <span>·</span> ${shipment.weight}</div>
    <div class="timeline">${shipment.events.map((event, index) => `<div class="timeline-event ${index === shipment.events.length - 1 ? "current" : ""}"><i></i><div><b>${event[1]}</b><small>${event[0]} · ${event[2]}</small></div></div>`).join("")}</div>
    <small class="shipment-note">Sample tracking record for site preview.</small>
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
