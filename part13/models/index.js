import { Blog } from './blog.js';
import { User } from './user.js';

await Blog.sync({ logging: false });
await User.sync({ logging: false });

export { Blog, User };
