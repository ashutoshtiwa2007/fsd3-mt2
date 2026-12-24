const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Event title is required"],
      trim: true
    },
    description: {
      type: String,
      required: [true, "Event description is required"],
      trim: true
    },
    category: {
      type: String,
      required: [true, "Event category is required"],
      enum: ["Workshop", "Seminar", "Hackathon", "Competition"]
    },
    venue: {
      type: String,
      required: [true, "Venue is required"],
      trim: true
    },
    eventDate: {
      type: Date,
      required: [true, "Event date is required"]
    },
    maxParticipants: {
      type: Number,
      required: [true, "Maximum participants is required"],
      min: [1, "Maximum participants must be at least 1"]
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);
