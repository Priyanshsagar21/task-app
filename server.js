// server.js
const app = require("./app");
const connectDB = require("./configs/db");

const PORT = 4800;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(` Server running at http://localhost:${PORT}`);
  });
});
