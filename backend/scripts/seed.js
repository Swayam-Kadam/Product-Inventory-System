import connectDB from "../src/config/db.js";
import seedCategories from "../src/database/seeders/category.seeder.js";
import mongoose from "mongoose";

const run = async () => {
  try {
    await connectDB();
    const count = await seedCategories();
    console.log(`Categories seeded successfully. Total: ${count}`);
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

run();
