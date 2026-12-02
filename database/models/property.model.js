import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    propertyName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    propertySize: {
      type: String,
      required: true,
    },

    propertyLocation: {
      type: String,
      required: true,
    },

    propertyThumbnail: {
      url: {
        type: String,
        required: true,
      },
      public_id: {
        type: String,
        required: true,
      },
    },

    propertyImages: [
      {
        name:{
          type:String,
          required:true,
          trim:true,
        },
      
      
        url: {
          type: String,
          required: true,
        },
        public_id: {
          type: String,
          required: true,
        },
      },
    ],
    status: {
      type: String,
      enum: ["Available", "Not available"],
      default: "Available",
    },
    amenities: [
      {
        name: {
          type: String,
          required: true,
          trim: true,
        },
        icon: {
          type: String,
          default: "check-circle",
        },
      },
    ],
    faqs: [
      {
        question: {
          type: String,
          required: true,
          trim: true,
        },
        answer: {
          type: String,
          required: true,
          trim: true,
        },
      },
    ],
    connectivity: [
      {
        way: {
          type: String,
          enum: ["railway", "airport", "metro"],
        },
        symbol: {
          type: String,
          default: "check-circle",
        },
      },
    ],
    propertyPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    propertyType: {
      type: String,
      required: true,
      enum: ["Apartment", "Villa", "House", "Plot", "Commercial"],
    },
  },
  {
    timestamps: true,
  },
);

const Property = mongoose.model("Property", propertySchema);

export default Property;
