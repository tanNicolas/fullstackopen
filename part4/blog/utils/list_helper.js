const dummy = blogs => {
  return 1
}

const totalLikes = blogs => {
  return blogs.reduce((total, blog) => total + blog.likes, 0)
}

// this is the oldschool approach
const favoriteBlog = blogs => {
  if (blogs.length === 0) {
    return null
  }
  let maxLikes = blogs[0].likes
  for (let i = 0; i < blogs.length; i++) {
    if (blogs[i].likes > maxLikes) {
      maxLikes = blogs[i].likes
    }
  }
  if (maxLikes === 0) {
    return null
  }
  return blogs.find(blog => blog.likes === maxLikes)
}

const favoriteBlogReduce = blogs => {
  const maxLikes = blogs.reduce((accumulator, currentValue) => {
    return currentValue.likes > accumulator ? currentValue.likes : accumulator
  }, 0)
  if (maxLikes === 0) {
    return null
  }
  return blogs.find(blog => blog.likes === maxLikes)
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  favoriteBlogReduce
}
