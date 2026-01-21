import { Schema, model } from 'mongoose';
const userSchema = new Schema({
  name: {
    type: String,
    trim: true,
    required: [true, 'Name is required']
  },
  username: {
    type: String,
    trim: true,
    unique: true,
    required: [true, 'Username is required']
  },
  email: {
    type: String,
    trim: true,
    required: [true, 'Email is required'],
    unique: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Provide a valid email']
  },
  password: {
    type: String,
    trim: true,
    unique: true,
    required: [true, 'password is required'],
    minlength: 8
  },

  role: {
    type: String,
    lowercase: true,
    enum: {
      values: ['user', 'admin'],
      message: 'Role should be either user or admin'
    },
    default: 'user'
  },
  avater: {
    type: [String]
  },
  cover: {
    type: [String]
  },
  phone: {
    type: String,
    maxlength: 11
  },
  status: {
    type: String,
    enum: {
      values: ['pending', 'active', 'declined', 'blocked'],

    },
    default: 'active'
  },
}, { timestamps: true, id: true });
userSchema.pre('save', function (next) {
  this.confirmPassword = undefined;
  next();
});
const User = model("User", userSchema);
export default User;