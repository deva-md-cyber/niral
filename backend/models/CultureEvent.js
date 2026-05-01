const mongoose = require('mongoose');

const cultureEventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title for the event'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  eventType: {
    type: String,
    required: [true, 'Please add an event type'],
    enum: [
      'festival',
      'performance',
      'workshop',
      'exhibition',
      'other'
    ]
  },
  date: {
    type: Date,
    required: [true, 'Please add a date']
  },
  endDate: {
    type: Date
  },
  location: {
    name: {
      type: String,
      required: [true, 'Please add a location name']
    },
    address: String,
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  images: {
    type: [String],
    default: []
  },
  price: {
    type: Number,
    default: 0
  },
  bookingLink: {
    type: String
  },
  organizer: {
    type: String
  },
  contactInfo: {
    phone: String,
    email: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('CultureEvent', cultureEventSchema);
