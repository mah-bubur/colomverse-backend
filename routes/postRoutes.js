
const express = require('express');
const {
  createPost,
  getPosts,
  getPostById,
  deletePost
} = require('../controllers/postController');
const protect = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');


const router = express.Router();

router.post('/', protect, createPost);
router.get('/', getPosts);
router.get('/:id', getPostById);
router.delete('/:id', protect, deletePost);
router.post('/', protect, upload.single('image'), createPost);

module.exports = router;
