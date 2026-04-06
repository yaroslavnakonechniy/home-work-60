const express = require('express');
const router = express.Router();

const {
  getArticles,
  createArticle,
  getArticleById,
  updateArticle,
  deleteArticle
} = require('../controllers/articleController');

router.get('/', getArticles);
router.post('/', createArticle);
router.get('/:articleId', getArticleById);
router.put('/:articleId', updateArticle);
router.delete('/:articleId', deleteArticle);

module.exports = router;
