const API_BASE = "http://127.0.0.1:8000";

// ---------- REST API ----------

export async function fetchBays() {
  const res = await fetch(`${API_BASE}/bays`);
  if (!res.ok) throw new Error("Failed to fetch bays");
  return res.json();
}

export async function controlBay(bayId, command, value = null) {
  const body = { command };
  if (value !== null) body.value = value;

  const res = await fetch(`${API_BASE}/bays/${bayId}/control`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error("Failed to send command");
  return res.json();
}

// ---------- WEBSOCKET ----------

let ws;
let wsCallbacks = [];

/**
 * Connect to the WebSocket server and start listening for updates
 */
export function connectBaysWebSocket() {
  ws = new WebSocket("ws://127.0.0.1:8000/ws/bays");

  ws.onopen = () => {
    console.log("[WebSocket] Connected to /ws/bays");
  };

  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    console.log(message);
    // Notify all subscribers
    wsCallbacks.forEach((cb) => cb(message));
  };

  ws.onclose = () => {
    console.log("[WebSocket] Disconnected, retrying in 3s...");
    setTimeout(connectBaysWebSocket, 3000); // auto-reconnect
  };

  ws.onerror = (err) => {
    console.error("[WebSocket] Error:", err);
    ws.close();
  };
}

/**
 * Subscribe to WebSocket bay updates
 * @param {function} callback function called with message
 * @returns function to unsubscribe
 */
export function subscribeBays(callback) {
  wsCallbacks.push(callback);
  // Return unsubscribe function
  return () => {
    wsCallbacks = wsCallbacks.filter((cb) => cb !== callback);
  };
}
