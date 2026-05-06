// 03

import http from "http";

const port = 3000;
const host = "127.0.0.1";

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/plain");

  const method = req.method;

  if (method === "PUT") {
    res.statusCode = 200;
    res.end("PUT запрос обработан");
  } else if (method === "DELETE") {
    res.statusCode = 200;
    res.end("DELETE запрос обработан");
  } else {
    res.statusCode = 405;
    res.end("Метод не разрешен");
  }
});

server.listen(port, host, () => {
  console.log(`Server is running at http://${host}:${port}`);
});
