#  Real-Time Communication Examples

Learn and experiment with **Server-Sent Events (SSE)**, **Long Polling**, and **WebSockets** using Node.js.

---

##  What is Server-Sent Events (SSE)?
SSE is a **one-way communication channel** where the **server can push updates** to the browser over a single long-lived HTTP connection.  
✅ **Best for:** Live dashboards, stock tickers, notifications.

---

##  What is Long Polling?
Long Polling is when the **client keeps asking the server for updates** by opening a connection and waiting.  
If there’s no new data, the server waits, then responds when data is ready.  
✅ **Best for:** Simple projects where WebSockets are overkill.

---

##  What is WebSocket?
WebSocket is a **full-duplex connection**, meaning **both client and server can send data anytime** without re-establishing connections.  
✅ **Best for:** Chat apps, online games, collaborative tools.

---

## 📊 Comparison Table

| Feature              | Long Polling  | SSE  | WebSocket  |
|---------------------|---------------|--------|-------------|
| **Connection Type** | Repeated HTTP requests | One-way stream (server → client) | Two-way persistent |
| **Direction**       | Client → Server (mostly) | Server → Client | Bi-directional |
| **Complexity**      | Low           | Low    | Medium      |
| **Performance**     |  Higher load (many requests) |  Efficient |  Most efficient |
| **Best Use Case**   | Basic updates | Live notifications | Chat, Games |

---

