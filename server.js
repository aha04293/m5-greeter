const http = require("http");
const fs = require("fs");

// このアプリはポート 3000 で待ち受けます
const PORT = 3000;
const START = Date.now();

function send(res, code, body) {
  res.writeHead(code, { "Content-Type": "text/plain" });
  res.end(body + "\n");
}

http.createServer((req, res) => {
  if (req.url === "/healthz") return send(res, 200, "ok");
  if (req.url === "/ready") {
    const ready = Date.now() - START > 5000;
    return send(res, ready ? 200 : 503, ready ? "ready" : "starting");
  }
  if (req.url === "/config") {
    let props = "no properties";
    try {
      props = fs.readFileSync("/opt/app-root/config/app.properties", "utf8").trim();
    } catch (e) {}
    const user = process.env.DB_USER || "none";
    const pass = process.env.DB_PASSWORD ? "set" : "none";
    const color = process.env.APP_COLOR || "none";
    const size = process.env.APP_SIZE || "none";
    return send(res, 200, `user=${user} password=${pass} color=${color} size=${size}\n${props}`);
  }
  send(res, 200, "Hello from greeter");
}).listen(PORT, "0.0.0.0", () => console.log(`greeter listening on ${PORT}`));
