import { Blog } from './blog.js';

await Blog.sync({ logging: false });

export { Blog };
