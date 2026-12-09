import { getBlogs } from '@/services/blogs'
import Link from 'next/link'

const Blogs = () => {
  const blogs = getBlogs()
  return (
    <div>
      <h2>Blogs</h2>
      <ul>
        {blogs
          .sort((a, b) => b.likes - a.likes)
          .map(blog => (
            <li key={blog.id}>
              <div>
                <Link href={`/blogs/${blog.id}`}>
                  {blog.title} by {blog.author}
                </Link>
              </div>
              <div>{blog.likes} likes</div>
              <div>
                <a href={blog.url} target="_blank">
                  {blog.url}
                </a>
              </div>
            </li>
          ))}
      </ul>
    </div>
  )
}
export default Blogs
