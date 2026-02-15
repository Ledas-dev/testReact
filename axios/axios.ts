import axios, { AxiosRequestConfig, AxiosInstance } from 'axios'
import type { ApiResponse, Git } from './types'

const axiosConfig: AxiosRequestConfig  = {
   baseURL: 'https://api.github.com/repos/octocat/Spoon-Knife/issues',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
}

export const api: AxiosInstance = axios.create(axiosConfig)

export const gitsApi = {
  getAll: (): Promise<ApiResponse<Git[]>> => api.get(''),
}

export const gitApi = {
  getGit: (id: string):Promise<ApiResponse<Git>> => api.get(id),
}

