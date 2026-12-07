const http = require("http");
const { WebSocketServer, WebSocket } = require("ws");

const UPSTREAM = process.env.UPSTREAM || "wss://mindcity.myaddr.dev:2053/cf9b41d7a2e64c0f8b3a5d6e7f102938/";
const PATH = process.env.PATH_SECRET || "/r/a7d3e9c2b6f48e10";
const PORT = process.env.PORT || 10000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/plain" });
  res.end("ok");
});

const wss = new WebSocketServer({ noServer: true });

server.on("upgrade", (req, socket, head) => {
  let path = "/";
  try { path = new URL(req.url, "http://x").pathname; } catch (_) {}
  if (path !== PATH) { socket.destroy(); return; }
  wss.handleUpgrade(req, socket, head, (ws) => {
    const up = new WebSocket(UPSTREAM);
    const queue = [];
    ws.on("message", (data) => {
      if (up.readyState === WebSocket.OPEN) up.send(data);
      else if (up.readyState === WebSocket.CONNECTING) queue.push(data);
    });
    up.on("open", () => { for (const m of queue.splice(0)) up.send(m); });
    up.on("message", (data) => { if (ws.readyState === WebSocket.OPEN) ws.send(data); });
    const closeBoth = () => { try { ws.close(); } catch (_) {} try { up.close(); } catch (_) {} };
    ws.on("close", closeBoth);
    ws.on("error", closeBoth);
    up.on("close", closeBoth);
    up.on("error", closeBoth);
  });
});

server.listen(PORT, () => console.log("relay listening on " + PORT));
