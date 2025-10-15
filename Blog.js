const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Blog = sequelize.define('Blog', {
  title: { type: DataTypes.STRING, allowNull: false },
  category: { type: DataTypes.STRING },
  excerpt: { type: DataTypes.TEXT },
  content: { type: DataTypes.TEXT },
  image: { type: DataTypes.STRING },
  author: { type: DataTypes.STRING }
});

module.exports = Blog;
