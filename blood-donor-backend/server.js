const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/blood_donors")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const donorSchema = new mongoose.Schema({
  name: String,
  age: Number,
  bloodGroup: String,
  phone: String,
  address: String,
});

const Donor = mongoose.model("Donor", donorSchema);

// API
app.post("/add-donor", async (req, res) => {
  try {
    const donor = new Donor(req.body);
    await donor.save();
    res.send("Donor saved");
  } catch (err) {
    res.status(500).send(err);
  }
});

app.get("/donors", async (req, res) => {
  const data = await Donor.find().sort({ _id: -1 });
  res.json(data);
});

app.get("/", (req, res) => {
  res.send("API Running");
});

app.listen(5000,"0.0.0.0", () => {
  console.log("Server running on port 5000");
});