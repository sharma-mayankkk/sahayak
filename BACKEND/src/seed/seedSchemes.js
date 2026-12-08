import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Scheme from "../models/Scheme.js";

const schemes = [
  {
    name: "Post Matric Scholarship for SC Students",
    slug: "post-matric-scholarship-sc",
    description:
      "Financial assistance to eligible Scheduled Caste students pursuing post-matriculation education.",
    category: "Education",
    state: "Madhya Pradesh",

    benefits: {
      description:
        "Scholarship assistance according to the applicable government guidelines.",
      amount: "As per applicable guidelines",
    },

    eligibility: {
      minAge: 0,
      maxAge: null,
      gender: "All",
      categories: ["SC"],
      occupations: ["Student"],
      incomeLimit: null,
      additionalCriteria: [
        "Must be pursuing post-matriculation education.",
        "Other conditions depend on the applicable scheme guidelines.",
      ],
    },

    requiredDocuments: [
      "Aadhaar Card",
      "Caste Certificate",
      "Income Certificate",
      "Previous Academic Marksheet",
      "Bank Account Details",
    ],

    application: {
      mode: "Online",
      url: "https://scholarshipportal.mp.nic.in/",
      instructions: [
        "Visit the Madhya Pradesh scholarship portal.",
        "Check the current application requirements.",
        "Complete the application and submit the required documents.",
      ],
    },

    officialSource: "https://scholarshipportal.mp.nic.in/",
    isActive: true,
  },

  {
    name: "Pradhan Mantri Kisan Samman Nidhi",
    slug: "pm-kisan-samman-nidhi",
    description:
      "Income support scheme for eligible landholding farmer families.",
    category: "Agriculture",
    state: "All India",

    benefits: {
      description:
        "Financial assistance of Rs. 6,000 per year, paid in eligible instalments.",
      amount: "₹6,000 per year",
    },

    eligibility: {
      minAge: 18,
      maxAge: null,
      gender: "All",
      categories: [],
      occupations: ["Farmer"],
      incomeLimit: null,
      additionalCriteria: [
        "Must satisfy the applicable landholding and exclusion criteria.",
        "Certain institutional landholders and specified categories are excluded.",
      ],
    },

    requiredDocuments: [
      "Aadhaar Card",
      "Land Records",
      "Bank Account Details",
    ],

    application: {
      mode: "Online",
      url: "https://pmkisan.gov.in/",
      instructions: [
        "Visit the official PM-KISAN portal.",
        "Check eligibility and complete registration.",
        "Submit the required details and documents.",
      ],
    },

    officialSource: "https://pmkisan.gov.in/",
    isActive: true,
  },
];

const seedSchemes = async () => {
  try {
    await connectDB();

    await Scheme.deleteMany({});

    await Scheme.insertMany(schemes);

    console.log("Schemes inserted successfully!");

  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    await mongoose.connection.close();
  }
};

seedSchemes();