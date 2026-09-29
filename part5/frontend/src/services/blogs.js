import axios from 'axios'
const baseUrl = '/api/blogs'

const getAll = () => {
  const request = axios.get(baseUrl)
  return request.then(response => response.data)
}

const create = async blogData => {
  const response = await axios.post(baseUrl, blogData)
  return response.data
}

export default { getAll, create }
