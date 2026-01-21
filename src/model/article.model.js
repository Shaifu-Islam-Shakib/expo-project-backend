import { Schema, model } from 'mongoose';
const articleSchema = new Schema({
  title: {
    type: String,
    trim: true,
    unique: true,
  },
  body: {
    type: String,
    trim: true,
  },
  cover: [String],
  author: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  status: {
    type: String,
    enum: {
      values: ['approved', 'pending', 'blocked', 'hide'],
      message: 'Status should be contain with in approved pending blocked hide'
    },
    default: 'pending'
  }
}, { timestamps: true, id: true });

const Article = model('Article', articleSchema);
export default Article;