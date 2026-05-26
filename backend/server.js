const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/departments", require("./routes/department"));
app.use("/api/jobroles", require("./routes/jobrole"));
app.use("/api/employees", require("./routes/employee"));
app.use("/api/users", require("./routes/users"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
