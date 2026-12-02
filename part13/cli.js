import { Blog } from './models/index.js';
import { sequelize } from './utils/db.js';

const main = async () => {
  try {
    await sequelize.authenticate();
    const blogs = await Blog.findAll();
    blogs.forEach(blog =>
      console.log(`${blog.author}: ${blog.title}, ${blog.likes} likes`)
    );
    await sequelize.close();
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

main();
