const mongoose = require("mongoose");
mongoose.connect("mongodb://localhost/adminpanel")
.then(() => console.log("DB Connected"))
.catch(() => console.log("DB Error"));