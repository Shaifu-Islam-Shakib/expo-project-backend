import * as articleService from '../../../../lib/articles/index.js';

const authorArticles = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const articles = await articleService.authorArticles(userId);

    res.status(200).json(articles)
  } catch (err) {
    console.log('Error:', err.message);

  }

};
export default authorArticles;

  