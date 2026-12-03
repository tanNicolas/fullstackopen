import { Blog } from './blog.js';
import { User } from './user.js';

User.hasMany(Blog);
Blog.belongsTo(User);

const syncModels = async () => {
  await User.sync({ logging: false, alter: true });
  await Blog.sync({ logging: false, alter: true });
};

export { Blog, User, syncModels };
