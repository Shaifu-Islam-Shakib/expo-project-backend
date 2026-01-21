import { Schema, model } from 'mongoose';
const newsSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    unique: true
  },
  body: {
    type: String,
    required: true,
    trim: true
  },
  cover: {
    type: [String]
  }
}, { timestamps: true, id: true });
const News = model('News', newsSchema);
export default News;