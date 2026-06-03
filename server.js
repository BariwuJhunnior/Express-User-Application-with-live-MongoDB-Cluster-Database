require("dotenv").config();

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const dns = require("dns");

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const PORT = process.env.PORT || 8000;

app.use(express.json());

mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => console.log(`Connected to MongoDB`))
  .catch((err) => console.error("Could not connet to MongoDB", err));

//User Model Import from models/User.js
const User = require("./models/User");

//POST Request to Create New User
app.post("/users", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).send(user);
  } catch (error) {
    res.status(400).send(error);
  }
});

//GET Request to Retrieve All Users from DataBase
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.send(users);
  } catch (error) {
    res.status(500).send(error);
  }
});

//GET Specific User With ID
app.get("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).send({ message: "User not found." });
    }
    res.send(user);
  } catch (error) {
    res.status(500).send(error);
  }
});

//PATCH Specific User with ID
app.patch("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findByIdAndUpdate(id, req.body, {
      new: true, // Returns the freshly modified document instead of old one
      runValidators: true, //Ensures the update respects your mongoose Schema rules
    });

    if (!user) {
      return res.status(404).send({ message: "User Not Found" });
    }
    res.send(user);
  } catch (error) {
    res.status(400).send(error);
  }
});

//DELETE Specific User with ID
app.delete("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findByIdAndDelete(id);

    if (!user) {
      res.status(404).send({ message: "User Not Found." });
    }
    res.send({ message: "User deleted successfully", user });
  } catch (error) {
    res.status(500).send(error);
  }
});

app.listen(PORT, () => {
  console.log(`Server running at: ${PORT}`);
});
