const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
    },
    { collection: "user-data" }
);

// We name the model 'User' (or 'UserData') so you can call it in index.js
const User = mongoose.model("UserData", userSchema);

module.exports = User;