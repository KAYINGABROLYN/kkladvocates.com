const Blog = require('../models/Blog');

exports.getAll = async (req, res) => {
  try {
    const blogs = await Blog.findAll({ order: [['createdAt', 'DESC']] });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch posts', error: err.message });
  }
};

exports.add = async (req, res) => {
  try {
    const blog = await Blog.create(req.body);
    res.json(blog);
  } catch (err) {
    res.status(500).json({ message: 'Could not create post', error: err.message });
  }
};
