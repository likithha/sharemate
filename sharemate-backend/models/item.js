const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    title: String,
    category: String,
    type: String,
    price: Number,
    description: String,
    owner: String
});

module.exports = mongoose.model('Item', itemSchema);
