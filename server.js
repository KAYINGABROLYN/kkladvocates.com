require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');
const blogRoutes = require('./routes/blogRoutes');
const authRoutes = require('./routes/authRoutes');
const contactRoutes = require('./routes/contactRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/blogs', blogRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/contact', contactRoutes);

const PORT = process.env.PORT || 5000;

sequelize.sync().then(async () => {
  console.log('✅ Database synced');
  // Ensure an admin user exists (username: admin / password: admin123) - only for first-run dev convenience
  const User = require('./models/User');
  const bcrypt = require('bcryptjs');
  const admin = await User.findOne({ where: { username: 'admin' } });
  if (!admin) {
    const hashed = await bcrypt.hash('admin123', 10);
    await User.create({ username: 'admin', password: hashed });
    console.log('✅ Created default admin user -> username: admin password: admin123 (change immediately)');
  }
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch(err => {
  console.error('DB sync error', err);
});
