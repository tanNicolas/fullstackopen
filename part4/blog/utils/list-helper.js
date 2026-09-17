const _ = require('lodash')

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

const mostBlogs = blogs => {
  if (blogs.length === 0) {
    return null
  }

  // the same can be done with lodash like so
  // if (_.isEmpty(blogs)) {
  //   return null
  // }

  const groupedByAuthor = _.groupBy(blogs, 'author')
  const summary = []
  for (const [key, value] of Object.entries(groupedByAuthor)) {
    summary.push({
      author: key,
      blogs: value.length
    })
  }

  // -------------------------------------------------------------------------------
  const maxBlogs = summary.reduce((accumulator, currentValue) => {
    return currentValue.blogs > accumulator ? currentValue.blogs : accumulator
  }, 0)
  if (maxBlogs === 0) {
    return null
  }
  return summary.find(x => x.blogs === maxBlogs)
  // -------------------------------------------------------------------------------

  // equivalent in lodash
  // return _.maxBy(summary, 'blogs') <---------
}

// using only lodash
const mostLikes = blogs => {
  if (_.isEmpty(blogs)) {
    return null
  }
  const summary = []
  const groupedByAuthor = _.groupBy(blogs, 'author')
  for (const [author, authorBlogs] of Object.entries(groupedByAuthor)) {
    summary.push({
      author: author,
      likes: authorBlogs.reduce((total, blog) => total + blog.likes, 0)
    })
  }
  const mostLiked = _.maxBy(summary, 'likes')
  return mostLiked.likes === 0 ? null : mostLiked
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  favoriteBlogReduce,
  mostBlogs,
  mostLikes
}
