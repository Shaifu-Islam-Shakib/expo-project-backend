import Article from '../../model/article.model.js';
const findAll = async ({ search = '', page=1,limit = 10, skip = 10, sortBy = 'updatedAt', sortType = 'dsc' }) => {
  const sortStr = `${sortType === 'dsc' ? '-' : ''}${sortBy}`;
  const articles = await Article.find({ title: { $regex: search, $options: 'i' } }).populate({
    path: 'author', select: ['name', 'cover']
  }).sort(sortStr).skip(page*limit -limit).limit(limit).select('-_v');
};
export default findAll;