import { LoginSchema, RegisterSchema, type LoginInput, type RegisterInput } from "@/Schema/Shema"
import axios from 'axios'

declare module 'axios' {
  export interface InternalAxiosRequestConfig<D = any> {
    _retry?: boolean
  }
}

export type AuthType = {
    user: {
        id: string
        name: string
        email: string
        created_at: string
    }
    accessToken: string
    refreshToken: string
}


export async function postAuth(token: LoginInput) {
    const payload = LoginSchema.parse(token)
    const {data} = await axios.post<AuthType>(`${import.meta.env.VITE_API}/api/auth/login`, payload)
    return data
}

export async function postRegister(token: RegisterInput) {
    const payload = RegisterSchema.parse(token)
    const {data} = await axios.post<AuthType>(`${import.meta.env.VITE_API}/api/auth/register`, payload)
    return data
}

export async function postLogOut(refreshToken: any) {
    const {data} = await axios.post(`${import.meta.env.VITE_API}/api/auth/logout`, { refreshToken })
    return data
}

export async function patchTokenUser(name: string) {
    const {data} = await apiClient.patch('/api/users/me', {name})
    return data
}

export async function postRefresh(refreshToken: string) {
    const { data } = await axios.post(`${import.meta.env.VITE_API}/api/auth/refresh`, { refreshToken },)
    return data
}






export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API,
})

apiClient.interceptors.request.use((config) => {
  const accessToken = localStorage.getItem('token')

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`
  }

  return config
})


let refreshPromise: ReturnType<typeof postRefresh> | null = null

apiClient.interceptors.response.use(
    (response) => response,
    async(error) => {
        const request = error.config
        if(error.response?.status !== 401 || !request || request._retry){
            return Promise.reject(error)
        }
        request._retry = true

        const refreshToken = localStorage.getItem('refresh')
        if (!refreshToken) {
            localStorage.removeItem('token')
            return Promise.reject(error)
        }

        let tokens: Pick<AuthType, 'accessToken' | 'refreshToken'>

try {
  if (!refreshPromise) {
    refreshPromise = postRefresh(refreshToken)
  }

  tokens = await refreshPromise
} catch (refreshError) {
  localStorage.removeItem('token')
  localStorage.removeItem('refresh')
  return Promise.reject(refreshError)
} finally {
  refreshPromise = null
}

localStorage.setItem('token', tokens.accessToken)
localStorage.setItem('refresh', tokens.refreshToken)

request.headers.Authorization = `Bearer ${tokens.accessToken}`
return apiClient(request)
    }
)