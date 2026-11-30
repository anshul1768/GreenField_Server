import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    customerPhone: {
      type: String,
      required: true,
      trim: true,
    },
    customerEmail: {
      type: String,
      lowercase: true,
      trim: true,
    },
    projectInterested: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
    },
    budget: {
      type: String,
      trim: true,
    },
    source: {
      type: String,
      enum: ["chatbot", "contact-form", "website"],
      default: "chatbot",
    },
    status: {
      type: String,
      enum: ["new", "contacted", "visited","closed"],
      default: "new",
    },
    sessionId: {
      type: String,
      index: true,
    },

    consentToContact: {
      type: Boolean,
      default: false,
    },
    callNotes: [
      {
        note: {
          type: String,
          required: true,
          trim: true,
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: true },
);

const Lead = mongoose.model("Lead", leadSchema);

export default Lead;
