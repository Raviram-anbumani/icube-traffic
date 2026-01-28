/* ================= DOM ELEMENTS ================= */
const startInput = document.getElementById("startInput");
const endInput = document.getElementById("endInput");
const findRouteBtn = document.getElementById("findRouteBtn");

/* ================= ROUTE HANDLER ================= */
findRouteBtn.addEventListener("click", async () => {
    const start = startInput.value.trim().toLowerCase();
    const end = endInput.value.trim().toLowerCase();

    if (!start || !end) {
        alert("Please enter both start and destination");
        return;
    }

    const routes = await fetchRoute(start, end);
    if (!routes || routes.length === 0) {
        alert("No routes found");
        return;
    }

    routes.forEach(route => {
        addRoute(route);
    });

    // Show summary of best route (first one)
    updateRouteSummary(
        routes[0].distance,
        routes[0].eta,
        routes[0].trafficLevel
    );
});

/* ================= INIT ================= */
window.onload = () => {
    loadAllCharts();
};

/* ================= TAB NAVIGATION ================= */

const navButtons = document.querySelectorAll(".nav-btn");
const tabs = document.querySelectorAll(".tab-content");

navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        // Remove active state
        navButtons.forEach(b => b.classList.remove("active"));
        tabs.forEach(t => t.classList.remove("active"));

        // Activate selected tab
        btn.classList.add("active");
        document.getElementById(btn.dataset.tab).classList.add("active");
    });
});

/* ================= VEHICLE STATE ================= */

const VEHICLE_SPEEDS = {
    car: 40,   // km/h
    bike: 45,
    auto: 30,
    hmv: 25
};

let selectedVehicle = null;
let selectedSpeed = null;

/* ================= VEHICLE SELECTION LOGIC ================= */

const vehicleCards = document.querySelectorAll(".vehicle-card");

vehicleCards.forEach(card => {
    card.addEventListener("click", () => {
        vehicleCards.forEach(c => c.classList.remove("active"));
        card.classList.add("active");

        selectedVehicle = card.dataset.vehicle;
        selectedSpeed = VEHICLE_SPEEDS[selectedVehicle];

        console.log("Vehicle selected:", selectedVehicle, selectedSpeed + " km/h");
    });
});
function updatePopup(step) {
    const curr = currentRoute[step];
    const next = currentRoute[step + 1];

    if (!next) return;

    document.getElementById("navDirection").innerText = "Go straight";
    document.getElementById("navLandmark").innerText = LANDMARKS[curr];
    document.getElementById("navDistance").innerText = "200";
    document.getElementById("navETA").innerText = "2";
}
document.getElementById("startNav").onclick = () => {
    if (activeRoutes.length === 0) return alert("Select a route");
    startNavigation(activeRoutes[0].path);
};

document.getElementById("pauseNav").onclick = pauseNavigation;
document.getElementById("resetNav").onclick = resetNavigation;
