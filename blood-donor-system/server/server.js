const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Donor = require("./models/Donor");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/bloodDB")
.then(() => console.log("DB Connected"));

app.post("/add", async (req, res) => {
  const donor = new Donor(req.body);
  await donor.save();
  res.send("Donor Added");
});

app.get("/search", async (req, res) => {
  const { blood, city } = req.query;
  const donors = await Donor.find({ blood, city });
  res.json(donors);
});

app.listen(5000, () => console.log("Server running on 5000"));
