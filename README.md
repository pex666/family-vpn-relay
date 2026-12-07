# family-vpn-relay

WebSocket-релей: клиент -> Render -> SENKO (WS+TLS).

Env:
- `UPSTREAM` — адрес нашего WS-сервера (по умолчанию задан)
- `PATH_SECRET` — секретный путь для подключения клиентов

Start: `npm install && npm start` (Render: build `npm install`, start `npm start`).
