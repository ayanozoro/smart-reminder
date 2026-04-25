import mongoose from "mongoose";

const schema = new mongoose.Schema({
    userId: mongoose.Schema.Types.ObjectId,
    opportunityId: mongoose.Schema.Types.ObjectId,
    date: Date,
    time: String,
    location: String,
    meetingLink: String,
    reminderOffsets: [Number],
    notes: String,
    createdAt: { 
        type: Date,
        default: Date.now
    }
});

export default mongoose.models.Interview || mongoose.model("Interview", schema);
