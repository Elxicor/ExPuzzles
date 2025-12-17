const express = require("express");
const Puzzle = require("../models/puzzle");
const router = express.Router();


router.post("/puzzle", async (req, res) => {
    try {
        const puzzleObject = new Puzzle({
            id: parseInt(req.body.id),
            pieces: parseInt(req.body.pieces)
        });
        
        const newPuzzle = await puzzleObject.save();
        
        res.status(201).json({
            message: "Puzzle created successfully",
            puzzle: {
                id: newPuzzle.id,
                pieces: newPuzzle.pieces,
                price: newPuzzle.price
            }
        });
    } catch (err) {
        res.status(400).json({ 
            message: "Error creating puzzle", 
            error: err.message 
        });
    }
});

router.get("/puzzle", async (req, res) => {
    try {
        const puzzles = await Puzzle.find();
        res.json(puzzles);
    } catch (err) {
        res.status(500).json({ 
            message: "Error getting puzzles", 
            error: err.message 
        });
    }
});


module.exports = router;
