import { notFound } from 'next/navigation'
import { getBlogById } from '@/services/blogs'
import { like } from '@/app/actions/blogs'

export const instant = false

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const blog = getBlogById(Number(id))

  if (!blog) {
    notFound()
  }

  return (
    <div>
      <h2>{blog.title}</h2>
      <div>Author: {blog.author}</div>
      <div>{blog.likes} ♥</div>
      <form action={like}>
        <input type="hidden" name="id" value={blog.id} />
        <button type="submit">like</button>
      </form>
      <div>
        <a href={blog.url} target="_blank">
          {blog.url}
        </a>
      </div>
    </div>
  )
}

export default BlogPage
