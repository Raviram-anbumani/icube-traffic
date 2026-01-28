from flask import Flask, render_template, request, jsonify
import heapq
import math

app = Flask(__name__)

# ------------------ NODE COORDINATES ------------------
PLACES = {
    "home": (224, 115),
    "cafe": (228, 149),
    "hotel": (100, 330),
    "theatre": (648, 332),
    "mall": (384, 368),
    "school": (693, 363)
}

# ------------------ BASE ROAD GRAPH ------------------
ROADS = {
    "home": ["cafe", "theatre", "hotel"],
    "cafe": ["home", "hotel", "theatre"],
    "hotel": ["cafe", "theatre", "home", "mall"],
    "theatre": ["home", "hotel", "school", "cafe"],
    "mall": ["hotel"],
    "school": ["theatre"]
}

# ------------------ VEHICLE SPEEDS (ADDED) ------------------
VEHICLE_SPEEDS = {
    "car": 40,    # km/h
    "bike": 45,
    "auto": 30,
    "hmv": 25
}

# ------------------ UTILITY FUNCTIONS ------------------
def distance(a, b):
    x1, y1 = PLACES[a]
    x2, y2 = PLACES[b]
    return math.hypot(x2 - x1, y2 - y1)

# ------------------ TRAFFIC LOGIC ------------------
def get_traffic_counts():
    """
    route_1 : home ↔ hotel (direct)
    route_2 : cafe ↔ theatre
    """
    return {
        "route_1": 500,  # high traffic
        "route_2": 20
    }

# ------------------ DIJKSTRA WITH FORBIDDEN EDGES ------------------
def dijkstra(src, dst, roads, forbidden_edges=None):
    if forbidden_edges is None:
        forbidden_edges = []

    pq = [(0, src, [src])]
    visited = set()

    while pq:
        cost, node, path = heapq.heappop(pq)

        if node == dst:
            return path, cost

        if node in visited:
            continue
        visited.add(node)

        for neigh in roads.get(node, []):
            if (node, neigh) in forbidden_edges or (neigh, node) in forbidden_edges:
                continue

            edge_cost = distance(node, neigh)
            heapq.heappush(pq, (cost + edge_cost, neigh, path + [neigh]))

    return None, float("inf")

# ------------------ TURN DIRECTION ------------------
def turn_direction(prev, curr, nxt):
    if prev is None:
        return "Start"

    x1, y1 = PLACES[prev]
    x2, y2 = PLACES[curr]
    x3, y3 = PLACES[nxt]

    # vectors
    v1 = (x2 - x1, y2 - y1)
    v2 = (x3 - x2, y3 - y2)

    # cross product (2D)
    cross = v1[0] * v2[1] - v1[1] * v2[0]

    if abs(cross) < 1e-6:
        return "Go straight"
    elif cross > 0:
        return "Turn left"
    else:
        return "Turn right"

# ------------------ ROUTES ------------------
@app.route("/")
def index():
    return render_template("index.html")

@app.route("/route", methods=["POST"])
def route():
    data = request.json
    src = data["source"]
    dst = data["destination"]

    # ------------------ VEHICLE TYPE (ADDED) ------------------
    vehicle = data.get("vehicle", "car")
    speed = VEHICLE_SPEEDS.get(vehicle, 40)

    traffic = get_traffic_counts()

    # Add all edges that contribute to high-traffic routes
    forbidden_edges = []
    if traffic["route_1"] > traffic["route_2"]:
        forbidden_edges = [
            ("home", "hotel"),
            ("cafe", "hotel")
        ]
    elif traffic["route_2"] > traffic["route_1"]:
        forbidden_edges = [
            ("cafe", "theatre"),
            ("home", "theatre"),
        ]

    path, cost = dijkstra(src, dst, ROADS, forbidden_edges)

    if not path:
        return jsonify({"error": "No route found"})

    instructions = []
    total_distance = 0  # ------------------ ADDED ------------------

    for i in range(len(path) - 1):
        prev_node = path[i - 1] if i > 0 else None
        curr_node = path[i]
        next_node = path[i + 1]

        action = turn_direction(prev_node, curr_node, next_node)
        dist = int(distance(curr_node, next_node))
        total_distance += dist

        # ------------------ STRUCTURED INSTRUCTION (ADDED) ------------------
        instructions.append({
            "from": curr_node,
            "to": next_node,
            "action": action,
            "distance": dist,
            "landmark": next_node  # temp placeholder
        })

    # ------------------ ETA CALCULATION (ADDED) ------------------
    eta_minutes = round((total_distance / 1000) / speed * 60, 2)

    return jsonify({
        "path": path,
        "places": PLACES,
        "instructions": instructions,
        "total_distance": total_distance,   # ADDED
        "eta": eta_minutes,                 # ADDED
        "vehicle": vehicle,                 # ADDED
        "traffic": traffic
    })

# ------------------ MAIN ------------------
if __name__ == "__main__":
    app.run(debug=True)
