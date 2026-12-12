
require("dotenv").config();

const mongoose = require("mongoose");
const User = require("./models/User");

async function makeAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Replace this with your registered email
    const email = "varshiniyadav302y@gmail.com".toLowerCase();

    const result = await User.updateOne(
      { email },
      { $set: { role: "admin" } }
    );

    if (result.matchedCount === 0) {
      console.log("User not found. Check your email.");
    } else {
      console.log("Admin role updated successfully!");
    }

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

makeAdmin();
