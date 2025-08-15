const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema({
    chats: {
        type: Array,
        default: []
    }
}, { timestamps: true });

const Session = mongoose.model("Session", sessionSchema);

module.exports = { Session };
