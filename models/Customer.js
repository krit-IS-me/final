import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  dateOfBirth: {
    type: Date,
    required: true
  },
  memberNumber: {
    type: Number,
    required: true,
    unique: true
  },
  interests: {
    type: String,
    required: true,
    enum: ['movies', 'football', 'gym', 'gaming']
  }
}, {
  timestamps: true
});

const Customer = mongoose.models.customer || mongoose.model("customer", customerSchema);

export default Customer;