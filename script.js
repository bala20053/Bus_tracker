const busRoutes = {
  "Coimbatore-Trichy": [
    {
      name: "KPN Travels",
      number: "TN 38 AB 1234",
      from: "Coimbatore",
      to: "Trichy",
      startingTime: "06:00 AM",
      departureTime: "06:15 AM",
      arrivalTime: "11:00 AM",
      type: "AC"
    },
    {
      name: "SRM Travels",
      number: "TN 38 CD 5678",
      from: "Coimbatore",
      to: "Trichy",
      startingTime: "08:00 AM",
      departureTime: "08:15 AM",
      arrivalTime: "01:00 PM",
      type: "AC"
    },
    {
      name: "SETC Express",
      number: "TN 38 EF 9012",
      from: "Coimbatore",
      to: "Trichy",
      startingTime: "10:00 AM",
      departureTime: "10:15 AM",
      arrivalTime: "03:00 PM",
      type: "Non-AC"
    },
    {
      name: "Rathimeena Travels",
      number: "TN 38 GH 3456",
      from: "Coimbatore",
      to: "Trichy",
      startingTime: "02:00 PM",
      departureTime: "02:15 PM",
      arrivalTime: "07:00 PM",
      type: "AC"
    }
  ],
  "Trichy-Coimbatore": [
    {
      name: "KPN Travels",
      number: "TN 45 AB 1234",
      from: "Trichy",
      to: "Coimbatore",
      startingTime: "06:00 AM",
      departureTime: "06:15 AM",
      arrivalTime: "11:00 AM",
      type: "AC"
    },
    {
      name: "SRM Travels",
      number: "TN 45 CD 5678",
      from: "Trichy",
      to: "Coimbatore",
      startingTime: "08:00 AM",
      departureTime: "08:15 AM",
      arrivalTime: "01:00 PM",
      type: "AC"
    },
    {
      name: "SETC Express",
      number: "TN 45 EF 9012",
      from: "Trichy",
      to: "Coimbatore",
      startingTime: "10:00 AM",
      departureTime: "10:15 AM",
      arrivalTime: "03:00 PM",
      type: "Non-AC"
    },
    {
      name: "Rathimeena Travels",
      number: "TN 45 GH 3456",
      from: "Trichy",
      to: "Coimbatore",
      startingTime: "02:00 PM",
      departureTime: "02:15 PM",
      arrivalTime: "07:00 PM",
      type: "AC"
    }
  ]
};

const routeSearchForm = document.querySelector("#route-search-form");
const fromLocation = document.querySelector("#from-location");
const toLocation = document.querySelector("#to-location");
const searchMessage = document.querySelector("#search-message");
const busResults = document.querySelector("#bus-results");
const detailsDialog = document.querySelector("#bus-details-dialog");
const dialogDetails = document.querySelector("#dialog-details");

function showSearchMessage(message, isError) {
  searchMessage.textContent = message;
  searchMessage.className = `search-message ${isError ? "error" : "success"}`;
}

function renderBuses(buses, routeKey) {
  busResults.innerHTML = buses.map((bus, index) => `
    <article class="bus-card">
      <div class="bus-card-heading">
        <div>
          <h3>${bus.name}</h3>
          <span class="bus-number">${bus.number}</span>
        </div>
        <span class="bus-type-badge ${bus.type === "Non-AC" ? "non-ac" : ""}">${bus.type}</span>
      </div>
      <div class="bus-route">
        <span>${bus.from}</span>
        <span class="bus-route-arrow" aria-hidden="true">→</span>
        <span>${bus.to}</span>
      </div>
      <div class="bus-times">
        <div><span class="bus-time-label">Starting time</span><strong class="bus-time-value">${bus.startingTime}</strong></div>
        <div><span class="bus-time-label">Departure</span><strong class="bus-time-value">${bus.departureTime}</strong></div>
        <div><span class="bus-time-label">Arrival</span><strong class="bus-time-value">${bus.arrivalTime}</strong></div>
      </div>
      <button class="details-button" type="button" data-route="${routeKey}" data-bus-index="${index}">View Details</button>
    </article>`).join("");
}

function showBusDetails(bus) {
  const details = [
    ["Bus name", bus.name],
    ["Bus number", bus.number],
    ["Starting location", bus.from],
    ["Destination", bus.to],
    ["Starting time", bus.startingTime],
    ["Departure time", bus.departureTime],
    ["Arrival time", bus.arrivalTime],
    ["Bus type", bus.type]
  ];

  dialogDetails.innerHTML = details.map(([label, value]) => `
    <div class="dialog-detail">
      <span>${label}</span>
      <strong>${value}</strong>
    </div>`).join("");
  detailsDialog.showModal();
}

routeSearchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  busResults.replaceChildren();

  const from = fromLocation.value;
  const to = toLocation.value;

  if (!from || !to) {
    showSearchMessage("Please select both a starting location and a destination.", true);
    return;
  }

  if (from === to) {
    showSearchMessage("Starting location and destination must be different.", true);
    return;
  }

  const routeKey = `${from}-${to}`;
  const matchingBuses = busRoutes[routeKey];

  if (!matchingBuses) {
    showSearchMessage("No sample buses are available for this route.", true);
    return;
  }

  renderBuses(matchingBuses, routeKey);
  showSearchMessage(
    `${matchingBuses.length} buses found. These are demonstration records, not verified real-world schedules.`,
    false
  );
});

busResults.addEventListener("click", (event) => {
  const detailsButton = event.target.closest(".details-button");
  if (!detailsButton) {
    return;
  }

  const route = busRoutes[detailsButton.dataset.route];
  const bus = route && route[Number(detailsButton.dataset.busIndex)];
  if (bus) {
    showBusDetails(bus);
  }
});

document.querySelector("#close-details").addEventListener("click", () => {
  detailsDialog.close();
});

detailsDialog.addEventListener("click", (event) => {
  if (event.target === detailsDialog) {
    detailsDialog.close();
  }
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
