// =========================================================================
// JEPOB UNITY PROPERTIES ASSOCIATION - PROPERTY DATABASE & INTERACTIVITY
// To add a new property later, copy one block inside PROPERTIES and update it!
// =========================================================================

const PHONE_INTL = "2348065772118";
const PHONE_DIAL = "+2348065772118";

const PROPERTIES = [
  {
    id: 1,
    category: "Land",
    status: "For Sale",
    titleDocument: "FCDA C of O",
    location: "Guzape District, Abuja",
    title: "650sqm Prime Residential Plot",
    description: "Strategically positioned dry land in Guzape with tarred access road, serene neighborhood, and verified FCDA Certificate of Occupancy.",
    price: "₦85,000,000 (Negotiable)",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    category: "Residential",
    status: "For Sale",
    titleDocument: "FCDA C of O",
    location: "Gwarinpa Estate, Abuja",
    title: "4-Bedroom Fully Detached Duplex + BQ",
    description: "Spacious modern duplex featuring ample parking, fitted kitchen, POP ceilings, steady power, and secure estate gatehouse.",
    price: "₦120,000,000",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    category: "Residential",
    status: "For Sale / Mass Housing",
    titleDocument: "R of O / FCDA Approved",
    location: "Lugbe Airport Road Corridor, Abuja",
    title: "2.5 Hectares Mass Housing Estate Land",
    description: "Ideal for private estate developers or cooperative societies. Accessible directly off Umaru Musa Yar'Adua Expressway.",
    price: "₦180,000,000",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    category: "Commercial",
    status: "For Rent / Lease",
    titleDocument: "C of O",
    location: "Wuse 2 Commercial Hub, Abuja",
    title: "Standard Lock-Up Shops & Office Suites",
    description: "High-visibility commercial plaza in the heart of Wuse 2. Suitable for retail outlets, clinics, showrooms, and corporate offices.",
    price: "₦3,500,000 / Annum",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    category: "Commercial",
    status: "For Sale / Lease",
    titleDocument: "FCDA C of O",
    location: "Jabi / Utako Axis, Abuja",
    title: "32-Room Purpose-Built Hotel & Lounge",
    description: "Turnkey hospitality facility complete with conference hall, VIP lounge, restaurant, swimming pool, and dedicated transformer.",
    price: "Contact for Valuation & Inspection",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    category: "Joint Venture",
    status: "Joint Venture (JV)",
    titleDocument: "Verified FCDA C of O",
    location: "Katampe Extension, Abuja",
    title: "3,200sqm Joint Venture Development Plot",
    description: "Direct owner open to credible developers for luxury terraces or apartments. Clean title available for immediate AGIS verification.",
    price: "JV Terms Negotiable",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80"
  }
];

// Render Property Cards
const listingsGrid = document.getElementById("listingsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderProperties(filterCategory = "All") {
  if (!listingsGrid) return;

  const filtered = filterCategory === "All"
    ? PROPERTIES
    : PROPERTIES.filter(item => item.category === filterCategory);

  listingsGrid.innerHTML = filtered.map(prop => {
    const waText = encodeURIComponent(
      `Hello JEPOB UNITY PROPERTIES ASSOCIATION, I am interested in this listing from your website:\n\n` +
      `• Property: ${prop.title}\n` +
      `• Location: ${prop.location}\n` +
      `• Title: ${prop.titleDocument}\n` +
      `• Price/Terms: ${prop.price}\n\n` +
      `Please share more details and inspection schedule.`
    );

    return `
      <article class="property-card">
        <div class="property-img-wrap">
          <img src="${prop.image}" alt="${prop.title} in ${prop.location}" loading="lazy" />
          <span class="badge-status">${prop.status}</span>
          <span class="badge-title">📜 ${prop.titleDocument}</span>
        </div>
        <div class="property-body">
          <div class="property-loc">📍 ${prop.location}</div>
          <h3>${prop.title}</h3>
          <p class="property-desc">${prop.description}</p>
          <div class="property-price">${prop.price}</div>
          <div class="property-actions">
            <a href="https://wa.me/${PHONE_INTL}?text=${waText}" target="_blank" rel="noopener" class="btn btn-card-wa">
              💬 WhatsApp
            </a>
            <a href="tel:${PHONE_DIAL}" class="btn btn-card-call">
              📞 Call Now
            </a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// Category Filter Clicks
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProperties(btn.dataset.filter);
  });
});

// "Find Your Ideal Property" WhatsApp Lead Matcher Form
const leadForm = document.getElementById("leadForm");
if (leadForm) {
  leadForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("clientName").value.trim();
    const dealType = document.getElementById("dealType").value;
    const category = document.getElementById("propCategory").value;
    const location = document.getElementById("preferredLocation").value.trim();
    const budget = document.getElementById("clientBudget").value.trim();

    const message = encodeURIComponent(
      `Hello JEPOB UNITY PROPERTIES ASSOCIATION,\n\n` +
      `My name is *${name}*. I would like you to match me with a property in Abuja:\n` +
      `• *Transaction:* ${dealType}\n` +
      `• *Category:* ${category}\n` +
      `• *Preferred Location:* ${location}\n` +
      `• *Estimated Budget:* ${budget}\n\n` +
      `Please let me know what options you have available.`
    );

    window.open(`https://wa.me/${PHONE_INTL}?text=${message}`, "_blank");
  });
}

// Set Footer Year & Initial Render
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

renderProperties("All");
