const express = require("express");
// Import routes
const carRoutes = require("./routes/carRoutes");
const companyRoutes = require("./routes/companyRoutes");
const db = require("./database-mysql/index");
const app = express();
const PORT = 3080;
const cors = require("cors");

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/cars", carRoutes);
app.use("/api/companies", companyRoutes);

app.listen(PORT, () => {
  console.log(`listening on port ${PORT}`);
});
