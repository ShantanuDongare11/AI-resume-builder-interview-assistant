
const mongoose = require("mongoose");

async function connectToDB() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing from .env");
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log("✅ Connected to MongoDB Atlas");

    } catch (err) {
        console.error("❌ Database Connection Failed:", err.message);
        throw err;
    }
}

module.exports = connectToDB;
