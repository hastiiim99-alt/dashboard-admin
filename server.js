const express = require("express");
const bodyParser = require("body-parser");
require("./config/db");
const adminRoutes = require("./routes/admin");
const app = express();
app.use(bodyParser.json());
app.use(express.static("public"));
app.use("/admin", adminRoutes);
app.listen(3000, () => console.log("Server running on http://localhost:3000"));