// 01

import http from "http";

const port = 3000;
const host = "127.0.0.1";

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/plain");

  const authHeader = req.headers["authorization"];
  console.log("Authorization Header:", authHeader);

  if (!authHeader) {
    res.statusCode = 401;
    res.end("Unauthorized");
  } else {
    res.statusCode = 200;
    res.end("Authorization header received");
  }
});

server.listen(port, host, () => {
  console.log(`Server is running at http://${host}:${port}`);
});
