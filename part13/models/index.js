import { Blog } from './blog.js';
import { User } from './user.js';
import { ReadingList } from './readingList.js';

User.hasMany(Blog);
Blog.belongsTo(User);

User.belongsToMany(Blog, { through: ReadingList, as: 'readings' });
Blog.belongsToMany(User, { through: ReadingList, as: 'readers' });

const syncModels = async () => {
  await User.sync({ logging: false, alter: true });
  await Blog.sync({ logging: false, alter: true });
};

export { Blog, User, syncModels };
