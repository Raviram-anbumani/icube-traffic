const canvas = document.getElementById("mapCanvas");
const ctx = canvas.getContext("2d");
const mapImage = document.querySelector("#map-box img");

mapImage.onload = () => {
    canvas.width = mapImage.clientWidth;
    canvas.height = mapImage.clientHeight;
};

/* PLACE COORDINATES (STATIC FOR NOW) */
const PLACES = {
    home: [220, 120],
    cafe: [240, 160],
    hotel: [120, 340],
    theatre: [650, 330],
    mall: [400, 370],
    school: [690, 360]
};

/* ACTIVE ROUTES */
let activeRoutes = [];

function drawAllRoutes() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 5;
    ctx.lineCap = "round";

    activeRoutes.forEach(route => {
        ctx.strokeStyle = route.color;
        ctx.beginPath();

        route.path.forEach((p, i) => {
            const [x, y] = PLACES[p];
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        });

        ctx.stroke();
    });
}

function addRoute(route) {
    activeRoutes.push({
        ...route,
        color: `hsl(${Math.random() * 360}, 80%, 45%)`
    });
    drawAllRoutes();
}
/* ================= VEHICLE NAVIGATION ================= */

const ORIGINAL_WIDTH = 927;
const ORIGINAL_HEIGHT = 522;

let vehicle = null;
let animationFrame = null;
let paused = false;
let currentStep = 0;
let currentRoute = null;

/* LANDMARK MOCK (BACKEND READY) */
const LANDMARKS = {
    home: "Residential Area",
    cafe: "Cafe Street",
    hotel: "City Hotel",
    theatre: "Main Theatre",
    mall: "Shopping Mall",
    school: "Public School"
};

function scalePoint([x, y]) {
    return [
        (x / ORIGINAL_WIDTH) * canvas.width,
        (y / ORIGINAL_HEIGHT) * canvas.height
    ];
}

function drawVehicle(x, y) {
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#0ea5a4";
    ctx.fill();
}

function startNavigation(route) {
    if (!route || route.length < 2) return;

    currentRoute = route;
    currentStep = 0;
    paused = false;

    document.getElementById("navPopup").classList.remove("hidden");
    animate();
}

function animate() {
    if (paused || currentStep >= currentRoute.length - 1) return;

    const from = scalePoint(PLACES[currentRoute[currentStep]]);
    const to = scalePoint(PLACES[currentRoute[currentStep + 1]]);

    let t = 0;
    const speed = 0.01; // demo speed

    function move() {
        if (paused) return;

        t += speed;
        if (t >= 1) {
            currentStep++;
            updatePopup(currentStep);
            animate();
            return;
        }

        const x = from[0] + (to[0] - from[0]) * t;
        const y = from[1] + (to[1] - from[1]) * t;

        drawAllRoutes();
        drawVehicle(x, y);

        animationFrame = requestAnimationFrame(move);
    }

    move();
}

function pauseNavigation() {
    paused = true;
}

function resetNavigation() {
    paused = true;
    cancelAnimationFrame(animationFrame);
    drawAllRoutes();
    document.getElementById("navPopup").classList.add("hidden");
}
