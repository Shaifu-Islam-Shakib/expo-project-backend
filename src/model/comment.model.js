import { Schema, model } from 'mongoose';
const commentSchema = new Schema({
  content: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    index: true,
    required: true,

  },
  parentComment: {
    type: Schema.Types.ObjectId,
    ref: 'Comment',
    default: null,
    index: true,

  },
  articleId: {
    type: Schema.Types.ObjectId,
    ref: 'Article',
    required: true,
    index: true
  },
  depth: {
    type: Number,
    required: true,
    max: 20,
    min: 0,
    default:0
  }
}, { timestamps: true });


commentSchema.pre('save', async function (next) {
  //controlled circular referencing 
  if (this.parentComment && this.parentComment.equals(this._id)) {
    throw new Error('comment can nit be reply itself');
  }
  // calculate depth of this reply 
  if (this.parentComment) {
    const parent = await this.constructor.findById(this.id);
    if (parent) {
      this.depth = parent.depth + 1;
      if (this.depth > 20) {
        throw new Error('maximum comment exceed');
      }
    }
  }
});

let Comments = model('Comment', commentSchema);
export default Comments;