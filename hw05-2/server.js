// 02

import http from "http";
import fs from "fs";

const port = 3000;
const host = "127.0.0.1";

const server = http.createServer((req, res) => {
  try {
    throw new Error("Test error");
  } catch (err) {
    const errorMessage = `[${new Date().toISOString()}] ${err.message}\n`;
    fs.appendFile("errors.log", errorMessage, (fsErr) => {
      if (fsErr) console.error("Failed to write to log:", fsErr);
    });

    res.statusCode = 500;
    res.setHeader("Content-Type", "text/plain");
    res.end("Internal Server Error");
  }
});

server.listen(port, host, () => {
  console.log(`Server is running at http://${host}:${port}`);
});
