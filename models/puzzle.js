const mongoose = require('mongoose');

const puzzleSchema = new mongoose.Schema({
    id: {
        type: Number,
    },
    pieces: {
        type: Number,
    },
    price: {
        type: Number,
    }
});

puzzleSchema.methods.calculatePrice = function() {
    return this.pieces * 0.1; 
}

puzzleSchema.pre('save', async function() {
    this.price = this.calculatePrice();
});

module.exports = mongoose.model('Puzzle', puzzleSchema);