
require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

async function updateUser() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const existing = await User.findOne({
      email: "ajaytest@gmail.com"
    });

    if (!existing) {
      console.log("Existing Ajay account not found.");
      return;
    }

    const duplicate = await User.findOne({
      email: "test@gmail.com"
    });

    if (duplicate) {
      console.log("New email is already registered.");
      return;
    }

    existing.name = "Test";
    existing.email = "test@gmail.com";

    await existing.save();

    console.log("Account updated successfully!");
    console.log({
      name: existing.name,
      email: existing.email
    });

  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
  }
}

updateUser();
