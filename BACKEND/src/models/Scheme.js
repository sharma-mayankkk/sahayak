import mongoose from "mongoose";

const schemeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Scheme name is required"],
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Education",
        "Agriculture",
        "Healthcare",
        "Social Welfare",
        "Employment",
        "Housing",
      ],
    },

    state: {
      type: String,
      default: "Madhya Pradesh",
    },

    benefits: {
      description: {
        type: String,
        required: true,
      },

      amount: {
        type: String,
        default: "As per scheme guidelines",
      },
    },

    eligibility: {
      minAge: {
        type: Number,
        default: 0,
      },

      maxAge: {
        type: Number,
        default: null,
      },

      gender: {
        type: String,
        enum: ["Male", "Female", "All"],
        default: "All",
      },

      categories: {
        type: [String],
        default: [],
      },

      occupations: {
        type: [String],
        default: [],
      },

      incomeLimit: {
        type: Number,
        default: null,
      },

      additionalCriteria: {
        type: [String],
        default: [],
      },
    },

    requiredDocuments: {
      type: [String],
      default: [],
    },

    application: {
      mode: {
        type: String,
        enum: ["Online", "Offline", "Both"],
        default: "Online",
      },

      url: {
        type: String,
        default: "",
      },

      instructions: {
        type: [String],
        default: [],
      },
    },

    officialSource: {
      type: String,
      default: "",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Scheme = mongoose.model("Scheme", schemeSchema);

export default Scheme;