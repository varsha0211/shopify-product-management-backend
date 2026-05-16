import "./src/config/env.js";
import http from "http";
import app from "./src/app.js";
import connectDB from "./src/config/db.js";

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

connectDB().then(() => {
  server.listen(PORT, () => {
    console.log(
      `Server running on port ${PORT}`
    );
  });
});