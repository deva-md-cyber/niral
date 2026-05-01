const CultureEvent = require('../models/CultureEvent');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Get all culture events
// @route   GET /api/culture/events
// @access  Public
exports.getEvents = asyncHandler(async (req, res, next) => {
  const events = await CultureEvent.find().sort({ date: 1 });

  res.status(200).json({
    success: true,
    count: events.length,
    data: events
  });
});

// @desc    Get single culture event
// @route   GET /api/culture/events/:id
// @access  Public
exports.getEvent = asyncHandler(async (req, res, next) => {
  const event = await CultureEvent.findById(req.params.id);

  if (!event) {
    return next(new ErrorResponse(`Event not found with id of ${req.params.id}`, 404));
  }

  res.status(200).json({
    success: true,
    data: event
  });
});

// @desc    Create new culture event
// @route   POST /api/culture/events
// @access  Private/Admin
exports.createEvent = asyncHandler(async (req, res, next) => {
  const event = await CultureEvent.create(req.body);

  res.status(201).json({
    success: true,
    data: event
  });
});

// @desc    Update culture event
// @route   PUT /api/culture/events/:id
// @access  Private/Admin
exports.updateEvent = asyncHandler(async (req, res, next) => {
  const event = await CultureEvent.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!event) {
    return next(new ErrorResponse(`Event not found with id of ${req.params.id}`, 404));
  }

  res.status(200).json({
    success: true,
    data: event
  });
});

// @desc    Delete culture event
// @route   DELETE /api/culture/events/:id
// @access  Private/Admin
exports.deleteEvent = asyncHandler(async (req, res, next) => {
  const event = await CultureEvent.findById(req.params.id);

  if (!event) {
    return next(new ErrorResponse(`Event not found with id of ${req.params.id}`, 404));
  }

  await event.deleteOne();

  res.status(200).json({
    success: true,
    data: {}
  });
});
