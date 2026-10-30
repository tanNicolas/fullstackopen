const getUser = () => {
  return window.localStorage.getItem('loggedBlogsAppUser')
}

const saveUser = user => {
  window.localStorage.setItem('loggedBlogsAppUser', JSON.stringify(user))
}

const removeUser = () => {
  window.localStorage.removeItem('loggedBlogsAppUser')
}

export default { getUser, saveUser, removeUser }
