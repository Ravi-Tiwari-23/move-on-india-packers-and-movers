const menuButton=document.getElementById("menu-button");
const nav=document.getElementById("site-nav");
menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close menu":"Open menu")});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.setAttribute("aria-label","Open menu")}));
document.querySelectorAll("[data-service]").forEach(link=>link.addEventListener("click",()=>{document.getElementById("service").value=link.dataset.service}));
const dateField=document.querySelector('input[name="date"]');
dateField.min=new Date().toLocaleDateString("en-CA");
const quoteForm=document.getElementById("quote-form");
let requestMessage="";
quoteForm.addEventListener("submit",event=>{event.preventDefault();if(!quoteForm.reportValidity())return;const data=new FormData(quoteForm);const value=key=>String(data.get(key)||"").trim();requestMessage=["Move request for Move On India Packers and Movers","Name: "+value("name"),"Phone: "+value("phone"),"Moving from: "+value("from"),"Moving to: "+value("to"),"Preferred date: "+value("date"),"Service: "+value("service"),"Other details: "+(value("notes")||"None provided")].join("\n");document.getElementById("request-text").textContent=requestMessage;const result=document.getElementById("quote-result");result.hidden=false;result.scrollIntoView({behavior:"smooth",block:"nearest"})});
document.getElementById("copy-request").addEventListener("click",async()=>{const status=document.getElementById("copy-status");try{await navigator.clipboard.writeText(requestMessage);status.textContent="Copied to clipboard"}catch{status.textContent="Select the request above to copy it"}});
const trackingNumber=document.getElementById("tracking-number");
const trackingResult=document.getElementById("tracking-result");
function showTracking(){const number=trackingNumber.value.trim().toUpperCase();if(!number){trackingResult.textContent="Enter a move reference number first.";return}if(number==="MOI-1024"){trackingResult.innerHTML="<strong>Sample move: In transit</strong> This example journey has been packed and collected. The next update would appear after arrival at the destination city."}else{trackingResult.innerHTML="<strong>No live status available</strong> This preview does not connect to a booking system. Use the contact details on your moving paperwork for an actual update."}}
document.getElementById("track-button").addEventListener("click",showTracking);
trackingNumber.addEventListener("keydown",event=>{if(event.key==="Enter")showTracking()});
document.getElementById("sample-button").addEventListener("click",()=>{trackingNumber.value="MOI-1024";showTracking()});
document.getElementById("year").textContent=new Date().getFullYear();
