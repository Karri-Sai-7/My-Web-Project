const mongoose = require("mongoose");

const donorSchema = new mongoose.Schema({
  name: String,
  blood: String,
  city: String,
  phone: String
});

module.exports = mongoose.model("Donor", donorSchema);
