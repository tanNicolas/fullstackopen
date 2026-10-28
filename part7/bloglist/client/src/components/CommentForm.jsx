const CommentForm = () => {
  const addComment = async event => {
    event.preventDefault()
    console.log(event.target.text.value)
    event.target.reset()
  }
  return (
    <form onSubmit={addComment}>
      <input type="text" placeholder="add a comment" name="text" />
      <input type="submit" value="ADD COMMENT" />
    </form>
  )
}

export default CommentForm
