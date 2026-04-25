import mongoose from "mongoose";

const schema = new mongoose.Schema({
    userId: mongoose.Schema.Types.ObjectId,
    companyName: String,
    role: String,
    url: String,
    status: {
        type: String,
        enum: ["applied", "interviewing", "offer", "rejected"],
        default: "applied"
    },
    source: {
        type: String,
        enum: ["manual", "extension", "gmail"],
        default: "manual"
    },
    appliedAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.models.Opportunity || mongoose.model("Opportunity", schema);
