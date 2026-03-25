import axios from 'axios'

const BASE_URL = "http://localhost:3000"
// 创建实例对象
const httpInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  withCredentials: true,
})

//请求拦截器 可以统一添加token
httpInstance.interceptors.request.use(
  (config) => {
    //添加token
    // const token = localStorage.getItem("token")
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`
    // }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

//响应拦截器 可以统一处理响应数据
httpInstance.interceptors.response.use(
  (response) => {
    //假设后端返回：{code,data,message}
    const res = response.data
    return res
  },
  (error) => {
    //处理全局错误提示
    //如网络错误、401、未登录
    return Promise.reject(error)
  }
)
//封装GET/POST请求
// export function get(url: string, params = {}, config = {}) {
//   return instance.get(url, { params, ...config })
// }
// export function post(url: string, data = {}, config = {}) {
//   return instance.post(url, data, config)
// }
// const api = {
//   get,
//   post,
// }
export default httpInstance
