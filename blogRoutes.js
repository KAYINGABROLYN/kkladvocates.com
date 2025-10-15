const express = require('express');
const router = express.Router();
const blog = require('../controllers/blogController');
const auth = require('../middleware/authMiddleware');

router.get('/', blog.getAll);
router.post('/', auth, blog.add); // protected

module.exports = router;
