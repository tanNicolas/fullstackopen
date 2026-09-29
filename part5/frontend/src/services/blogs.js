import axios from 'axios'
const baseUrl = '/api/blogs'

const getAll = async () => {
  const request = await axios.get(baseUrl)
  return request.data
}

const create = async blogData => {
  const response = await axios.post(baseUrl, blogData)
  return response.data
}

export default { getAll, create }
