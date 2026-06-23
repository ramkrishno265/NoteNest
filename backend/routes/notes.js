const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); // মিডলওয়্যার ইম্পোর্ট করলাম
const Note = require('../models/Note');

// ১. নতুন নোট তৈরি করা (POST /api/notes)
router.post('/', auth, async (req, res) => {
    try {
        const { title, content } = req.body;
        
        const newNote = new Note({
            title,
            content,
            user: req.user // মিডলওয়্যার থেকে পাওয়া লগইন করা ইউজারের আইডি
        });

        const note = await newNote.save();
        res.status(201).json(note);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// ২. লগইন করা ইউজারের সব নোট একসাথে দেখা (GET /api/notes)
router.get('/', auth, async (req, res) => {
    try {
        // শুধু এই নির্দিষ্ট ইউজারের নোটগুলো ডাটাবেজ থেকে নিয়ে আসা এবং নতুনগুলো আগে দেখানো
        const notes = await Note.find({ user: req.user }).sort({ createdAt: -1 });
        res.json(notes);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// ৩. নির্দিষ্ট একটা নোট আইডি দিয়ে দেখা (GET /api/notes/:id)
router.get('/:id', auth, async (req, res) => {
    try {
        const note = await Note.findById(req.params.id); // এখানে শুধু req.params.id হবে
        
        if (!note) return res.status(404).json({ message: 'Note not found' });
        
        if (note.user.toString() !== req.user) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        res.json(note);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// ৪. নোট আপডেট/এডিট করা (PUT /api/notes/:id)
router.put('/:id', auth, async (req, res) => {
    try {
        const { title, content } = req.body;
        let note = await Note.findById(req.params.id);

        if (!note) return res.status(404).json({ message: 'Note not found' });

        // নোটের মালিকানা চেক করা
        if (note.user.toString() !== req.user) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        // আপডেট করা
        note.title = title || note.title;
        note.content = content || note.content;

        await note.save();
        res.json({ message: 'Note updated successfully 🎉', note });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// ৫. নোট ডিলিট করা (DELETE /api/notes/:id)
router.delete('/:id', auth, async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);

        if (!note) return res.status(404).json({ message: 'Note not found' });

        if (note.user.toString() !== req.user) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        await note.deleteOne();
        res.json({ message: 'Note removed successfully 🗑️' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

module.exports = router;