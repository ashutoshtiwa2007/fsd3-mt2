const Event = require("../models/Event");
const Registration = require("../models/Registration");

const createRegistration = async (req, res) => {
  try {
    const event = await Event.findById(req.body.eventId);
    if (!event) {
      return res.status(404).json({ message: "Selected event does not exist" });
    }

    const registrationCount = await Registration.countDocuments({
      eventId: req.body.eventId
    });
    if (registrationCount >= event.maxParticipants) {
      return res.status(400).json({ message: "This event has reached maximum participants" });
    }

    const registration = await Registration.create(req.body);
    res.status(201).json(registration);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "This student is already registered for the event" });
    }
    res.status(400).json({ message: error.message });
  }
};

const getRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate("eventId", "title category venue eventDate")
      .sort({ createdAt: -1 });
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createRegistration, getRegistrations };
