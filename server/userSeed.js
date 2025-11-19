import User from "./models/User.js";
import bcrypt from "bcrypt";
import connectToDatabase from "./db/db.js";
const userRegister = async () => {
  connectToDatabase();
  try {
    const hashedPassword = await bcrypt.hash("admin", 10);
    const user = await User.create({
      name: "Admin",
      email: "admin@admin.com",
      password: hashedPassword,
      role: "admin",
    });
    await user.save();
    console.log("User registered successfully");
  } catch (error) {
    console.log(error);
  }
};
userRegister();
