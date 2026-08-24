const express = require("express");
const { connectDB } = require("./src/configs/database");

const urlRoutes = require("./src/routes/url.routes");

const app = express();
app.use(express.json());
app.use("/api/url", urlRoutes);
const PORT = 3000;

app.use("/url", urlRoutes);

connectDB().catch(() => {
  console.warn("Starting server without a MongoDB connection");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
