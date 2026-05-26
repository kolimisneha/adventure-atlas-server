const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username 5 characters long is required'],
    minLength: 5,
    maxLength: 20,
    unique: true,
  },
  names: {
    type: String,
    required: [true, 'Names min 10 characters long are required'],
    minLength: 10,
    maxLength: 40,
    unique: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    minLength: 6,
    maxLength: 20,
    unique: true,
  },
  password: {
    type: String,
    required: [true, 'Password min 5 characters long is required'],
    minLength: 5,
    maxLength: 20,
    unique: true,
  },
});

module.exports = mongoose.model('User', userSchema);
