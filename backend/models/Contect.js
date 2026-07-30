const mongoose = require("mongoose");

const contectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  number: { type: String, required: true },
  company: { type: String, required: true },
  status: {
    type: String,
    enum: ["Interested", "Follow-Up", "Closed"],
    default: "Interested"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Contect", contectSchema);