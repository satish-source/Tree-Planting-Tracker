const express = require('express');
const router = express.Router();
const Reminder = require('../models/Reminder');

// GET all reminders
router.get('/', async (req, res) => {
  try {
    const reminders = await Reminder.find().sort({ date: 1 });
    res.json({
      success: true,
      data: reminders,
      count: reminders.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching reminders',
      error: error.message
    });
  }
});

// CREATE a new reminder
router.post('/', async (req, res) => {
  try {
    const { date, text, userId } = req.body;

    if (!date || !text) {
      return res.status(400).json({
        success: false,
        message: 'Date and text are required'
      });
    }

    const newReminder = new Reminder({
      date: new Date(date),
      text,
      userId: userId || 'default-user'
    });

    const savedReminder = await newReminder.save();

    res.status(201).json({
      success: true,
      message: 'Reminder created successfully',
      data: savedReminder
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating reminder',
      error: error.message
    });
  }
});

// DELETE a reminder
router.delete('/:id', async (req, res) => {
  try {
    const deletedReminder = await Reminder.findByIdAndDelete(req.params.id);

    if (!deletedReminder) {
      return res.status(404).json({
        success: false,
        message: 'Reminder not found'
      });
    }

    res.json({
      success: true,
      message: 'Reminder deleted successfully',
      data: deletedReminder
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting reminder',
      error: error.message
    });
  }
});

module.exports = router;
