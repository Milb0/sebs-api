const Event = require('../models/Event');
const { validationResult } = require('express-validator');

// GET /api/events - Get all approved events (public)
const getEvents = async (req, res) => {
    try {
        const filter = { isApproved: true };

        // Filter by category
        if (req.query.category) {
            filter.category = req.query.category;
        }

        // Filter by status
        if (req.query.status) {
            filter.status = req.query.status;
        }

        const events = await Event.find(filter).populate('organizer', 'name email');
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// GET /api/events/:id - Get single event
const getEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id).populate('organizer', 'name email');
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// POST /api/events - Create event (organizer only)
const createEvent = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { title, description, category, tags, date, location } = req.body;

        const event = await Event.create({
            title,
            description,
            category,
            tags: tags ? tags.split(',').map(t => t.trim()) : [],
            date,
            location,
            organizer: req.user._id,
            image: req.file ? `/uploads/${req.file.filename}` : null,
            status: 'upcoming',
            isApproved: false // needs admin approval
        });

        res.status(201).json({
            message: 'Event created successfully, awaiting admin approval',
            event
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// PUT /api/events/:id - Update event (organizer only, own events)
const updateEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        // Only the organizer who created it can update it
        if (event.organizer.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        const updatedData = { ...req.body };

        // Update image if a new one was uploaded
        if (req.file) {
            updatedData.image = `/uploads/${req.file.filename}`;
        }

        // Handle tags if provided
        if (req.body.tags) {
            updatedData.tags = req.body.tags.split(',').map(t => t.trim());
        }

        const updatedEvent = await Event.findByIdAndUpdate(
            req.params.id,
            updatedData,
            { new: true }
        );

        res.json({ message: 'Event updated', event: updatedEvent });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// DELETE /api/events/:id - Delete event (organizer only, own events)
const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        if (event.organizer.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        await event.deleteOne();
        res.json({ message: 'Event deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { getEvents, getEvent, createEvent, updateEvent, deleteEvent };