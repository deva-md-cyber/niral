const express = require('express');
const {
  getEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent
} = require('../controllers/cultureController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router
  .route('/events')
  .get(getEvents)
  .post(protect, authorize('admin'), createEvent);

router
  .route('/events/:id')
  .get(getEvent)
  .put(protect, authorize('admin'), updateEvent)
  .delete(protect, authorize('admin'), deleteEvent);

module.exports = router;
