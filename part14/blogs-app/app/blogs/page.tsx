import { getBlogs } from '@/services/blogs'
import Link from 'next/link'
import { filterBlogs } from '../actions/blogs'

export const instant = false

const Blogs = async ({
  searchParams
}: {
  searchParams: Promise<{ filter?: string }>
}) => {
  const { filter } = await searchParams
  const allBlogs = getBlogs().sort((a, b) => b.likes - a.likes)
  const blogs = filter
    ? allBlogs.filter(blog =>
        blog.title.toLowerCase().includes(filter.toLowerCase())
      )
    : allBlogs

  return (
    <div>
      <h2>Blogs</h2>
      <form action={filterBlogs}>
        {!filter && <input type="text" name="filter"></input>}
        {!filter && <button type="submit">filter</button>}
        {filter && <div>Filtering results by <b>{filter}</b></div>}
        {filter && <Link href="/blogs">clear filter</Link>}
      </form>
      <ul>
        {blogs.map(blog => (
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
