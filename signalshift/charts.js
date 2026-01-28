/* ================= STATIC SAMPLE DATA ================= */

// 1️⃣ Traffic Congestion Overview
const trafficData = {
    labels: ["Free", "Moderate", "Heavy"],
    values: [50, 30, 20]
};

// 2️⃣ Accident Statistics (Monthly)
const accidentData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    values: [28, 35, 22, 30, 26, 18]
};

// 3️⃣ Violation Type Distribution
const violationData = {
    labels: ["Speeding", "Signal Jumping", "Wrong Parking", "No Helmet"],
    values: [40, 25, 20, 15]
};

// 4️⃣ Parking Availability
const parkingData = {
    labels: ["Available", "Occupied"],
    values: [65, 35]
};

// 5️⃣ Peak Traffic Time
const peakTrafficData = {
    labels: ["6 AM", "8 AM", "10 AM", "4 PM", "6 PM", "8 PM"],
    values: [20, 70, 40, 55, 80, 35]
};

/* ================= CHARTS ================= */

// Traffic Congestion Overview
new Chart(document.getElementById("trafficChart"), {
    type: "doughnut",
    data: {
        labels: trafficData.labels,
        datasets: [{
            data: trafficData.values,
            backgroundColor: ["#22c55e", "#facc15", "#ef4444"]
        }]
    }
});

// Accident Statistics (Monthly)
new Chart(document.getElementById("accidentChart"), {
    type: "line",
    data: {
        labels: accidentData.labels,
        datasets: [{
            label: "Accidents",
            data: accidentData.values,
            borderColor: "#2563eb",
            borderWidth: 2,
            fill: false
        }]
    }
});

// Violation Type Distribution
new Chart(document.getElementById("violationChart"), {
    type: "doughnut",
    data: {
        labels: violationData.labels,
        datasets: [{
            data: violationData.values,
            backgroundColor: [
                "#3b82f6",
                "#f97316",
                "#a855f7",
                "#ef4444"
            ]
        }]
    }
});

// Parking Availability Status
new Chart(document.getElementById("parkingChart"), {
    type: "pie",
    data: {
        labels: parkingData.labels,
        datasets: [{
            data: parkingData.values,
            backgroundColor: ["#10b981", "#ef4444"]
        }]
    }
});

// Peak Traffic Time Analysis
new Chart(document.getElementById("peakChart"), {
    type: "line",
    data: {
        labels: peakTrafficData.labels,
        datasets: [{
            label: "Traffic Intensity",
            data: peakTrafficData.values,
            borderColor: "#0ea5e9",
            borderWidth: 2,
            fill: false
        }]
    }
});
