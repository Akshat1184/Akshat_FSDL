const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/fsd_lab7");

const Student = mongoose.model("Student", {
  first_name: String,
  last_name: String,
  roll_no: String,
  password: String,
  contact: String
});

// CREATE
app.post("/add", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.send("Inserted");
});

// READ
app.get("/students", async (req, res) => {
  const data = await Student.find();
  res.json(data);
});

// DELETE
app.delete("/delete/:roll", async (req, res) => {
  await Student.deleteOne({ roll_no: req.params.roll });
  res.send("Deleted");
});

// UPDATE
app.put("/update/:roll", async (req, res) => {
  await Student.updateOne(
    { roll_no: req.params.roll },
    { $set: req.body }
  );
  res.send("Updated");
});

app.listen(5000, () => console.log("Server running on port 5000"));