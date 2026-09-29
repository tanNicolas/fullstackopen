const BlogForm = () => {
  return (
    <form>
      <div>
        <label>
          title
          <input type="text" value="" />
        </label>
      </div>
      <div>
        <label>
          author
          <input type="text" value="" />
        </label>
      </div>
      <div>
        <label>
          url
          <input type="text" value="" />
        </label>
      </div>
      <button type="submit">Create</button>
    </form>
  )
}

export default BlogForm