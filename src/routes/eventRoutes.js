const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { getEvents, getEvent, createEvent, updateEvent, deleteEvent } = require('../controllers/eventController');
const { body } = require('express-validator');

const eventRules = [
    body('title').notEmpty().withMessage('Title is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('category').notEmpty().withMessage('Category is required'),
    body('date').notEmpty().withMessage('Date is required'),
    body('location').notEmpty().withMessage('Location is required'),
];

// Public routes
router.get('/', getEvents);
router.get('/:id', getEvent);

// Protected routes (organizer or admin only)
router.post('/', protect, authorize('organizer', 'admin'), upload.single('image'), eventRules, createEvent);
router.put('/:id', protect, authorize('organizer', 'admin'), upload.single('image'), updateEvent);
router.delete('/:id', protect, authorize('organizer', 'admin'), deleteEvent);

module.exports = router;