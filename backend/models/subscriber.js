import mongoose from "mongoose";

const subscriberSchema = new mongoose.Schema({
  email: { type: String, required: true },
  date: { type: Date, default: Date.now },
});

export default mongoose.models.Subscriber || mongoose.model("Subscriber", subscriberSchema);
