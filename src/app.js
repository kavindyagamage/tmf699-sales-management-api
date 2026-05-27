const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./db");
const salesLeadRoutes = require("./routes/salesLeadRoutes");

const app = express();

// Connect to MongoDB
connectDB();

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get("/", (req, res) => {
  res.json({
    message: "TMF699 Sales Management API is running",
  });
});

// TMF699 SalesLead routes
app.use("/tmf-api/sales/v4/salesLead", salesLeadRoutes);
app.use("/tmf-api/sales/v4//salesLead", salesLeadRoutes);
app.use("/tmf-api/sales/v4salesLead", salesLeadRoutes);

const PORT = process.env.PORT || 8081;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});