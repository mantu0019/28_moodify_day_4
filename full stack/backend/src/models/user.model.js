const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "user name is required"],
    unique: [true, "username should be uinque"],
  },
  email: {
    type: String,
    required: [true, "email is required"],
    unique: [true, "email should be unique"],
  },
  password: {
    type: String,
    required: [true, "password require for register"],
    select:false
    
  },
});

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
