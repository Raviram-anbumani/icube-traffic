/* ================= MOCK API SERVICE ================= */
/* This will be replaced by real backend later */

function fetchRoute(start, end) {
    // Simulate multiple routes
    return new Promise(resolve => {
        setTimeout(() => {
            resolve([
                {
                    id: Date.now(),
                    path: ["home", "cafe", "hotel", "mall"],
                    distance: 8.2,
                    eta: 24,
                    trafficLevel: "Moderate"
                },
                {
                    id: Date.now() + 1,
                    path: ["home", "theatre", "school", "mall"],
                    distance: 9.1,
                    eta: 22,
                    trafficLevel: "Low"
                }
            ]);
        }, 500);
    });
}

/* ================= DASHBOARD MOCKS ================= */

function fetchTrafficOverview() {
    return Promise.resolve({
        free: 45,
        moderate: 35,
        heavy: 20
    });
}

function fetchAccidentStats() {
    return Promise.resolve({
        months: ["Jan","Feb","Mar","Apr","May","Jun"],
        values: [28, 34, 21, 30, 26, 19]
    });
}

function fetchViolationStats() {
    return Promise.resolve({
        labels: ["Speeding", "Signal Jumping", "Wrong Parking", "No Helmet"],
        values: [40, 25, 20, 15]
    });
}

function fetchParkingStatus() {
    return Promise.resolve({
        available: 60,
        occupied: 40
    });
}

function fetchPeakTraffic() {
    return Promise.resolve({
        hours: ["6 AM","8 AM","10 AM","4 PM","6 PM","8 PM"],
        values: [20, 70, 40, 55, 80, 35]
    });
}
