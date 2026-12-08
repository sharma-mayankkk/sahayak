import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    age: {
      type: Number,
      required: true,
      min: 1,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: true,
    },

    state: {
      type: String,
      default: "Madhya Pradesh",
    },

    district: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      enum: ["General", "OBC", "SC", "ST", "EWS"],
      required: true,
    },

    annualIncome: {
      type: Number,
      required: true,
      min: 0,
    },

    occupation: {
      type: String,
      enum: [
        "Student",
        "Farmer",
        "Employed",
        "Unemployed",
        "Self Employed",
        "Other",
      ],
      required: true,
    },

    educationLevel: {
      type: String,
      default: "",
    },

    isDisabled: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

export default User;