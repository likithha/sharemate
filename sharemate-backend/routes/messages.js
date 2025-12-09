const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// Send message
router.post('/', async (req, res) => {
    try {
        const newMessage = new Message(req.body);
        await newMessage.save();
        res.json(newMessage);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get messages for a user
router.get('/:userId', async (req, res) => {
    try {
        const messages = await Message.find({ receiver: req.params.userId });
        res.json(messages);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
