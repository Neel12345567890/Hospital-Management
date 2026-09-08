const mongoose = require("mongoose");
const user = require("./model/user");
const doctor = require("./model/doctor");
const bcryptjs = require("bcryptjs");

const createAccounts = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/hms");

    // 1. Create Patient (Normal User)
    const patientHash = await bcryptjs.hash("patient123", 8);
    const patientAccount = await user.create({
      username: "patient",
      email: "patient@example.com",
      password: patientHash,
      is_admin: false,
      gender: "Male",
      age: "30",
      location: "New York",
      phone: "1234567890"
    });
    console.log("Patient created:", patientAccount.username);

    // 2. Create Admin
    const adminHash = await bcryptjs.hash("admin123", 8);
    const adminAccount = await user.create({
      username: "admin",
      email: "admin@example.com",
      password: adminHash,
      is_admin: true,
    });
    console.log("Admin created:", adminAccount.username);

    // 3. Create Doctor
    const doctorHash = await bcryptjs.hash("doctor123", 8);
    const doctorAccount = await doctor.create({
      name: "Dr. Smith",
      email: "doctor@example.com",
      password: doctorHash,
      contact: "0987654321",
      expertise: ["Cardiology"],
      ammount: 500,
      desc: "Experienced Cardiologist",
      is_doctor: true
    });
    console.log("Doctor created:", doctorAccount.name);

    console.log("\nAll accounts created successfully!");
  } catch (err) {
    console.error(err);
  } finally {
    mongoose.disconnect();
  }
};

createAccounts();
