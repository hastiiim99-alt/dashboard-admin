const mongoose = require("mongoose");
const VisitSchema = new mongoose.Schema({
  count: Number,
  date: String
});
module.exports = mongoose.model("Visit", VisitSchema);