import dotenv from "dotenv";
import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "../config/db.js";
import Scheme from "../models/Scheme.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const importSchemes = async () => {
  try {
    await connectDB();

    const filePath = path.join(__dirname, "schemes.json");

    const schemes = JSON.parse(
      fs.readFileSync(filePath, "utf-8")
    );

    const operations = schemes.map((scheme) => ({
      updateOne: {
        filter: { slug: scheme.slug },
        update: { $set: scheme },
        upsert: true,
      },
    }));

    const result = await Scheme.bulkWrite(operations);

    console.log("Scheme import completed!");
    console.log("Total records:", schemes.length);
    console.log("Inserted:", result.upsertedCount);
    console.log("Updated:", result.modifiedCount);

  } catch (error) {
    console.error("Import failed:", error);
  } finally {
    await mongoose.connection.close();
    process.exit();
  }
};

importSchemes();