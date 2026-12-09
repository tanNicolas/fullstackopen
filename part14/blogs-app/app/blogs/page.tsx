import { getBlogs } from "@/services/blogs"

const Blogs = () => {
  const blogs = getBlogs();
  return (
    <div>
      <h2>Blogs</h2>
      <ul>
        {blogs.map(blog => (
          <li key={blog.id}>
            <div>
              {blog.title} by {blog.author}
            </div>
            <div>{blog.likes} likes</div>
            <div>
              <a href={blog.url} target="_blank">{blog.url}</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default Blogs
