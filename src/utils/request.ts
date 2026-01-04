/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";
import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";
import { message } from "antd";

// 定义接口返回数据的标准格式，根据后端实际情况调整
interface ApiResponse<T = any> {
  code: number;
  data: T;
  message: string;
}

// 创建 axios 实例
const service: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api", // 基础 URL
  timeout: 10000, // 请求超时时间
  headers: {
    "Content-Type": "application/json;charset=utf-8",
  },
});

// 请求拦截器
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 在发送请求之前做些什么
    // 例如：获取 token 并添加到 headers 中
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    // 对请求错误做些什么
    console.error("Request Error:", error);
    return Promise.reject(error);
  }
);

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse<any>) => {
    // 对响应数据做点什么
    const res = response.data as ApiResponse;

    // 这里可以根据后端的约定来判断请求是否成功
    // 假设 code === 200 为成功
    // 注意：有些后端可能直接返回数据，不包裹 code/data/message，需根据实际情况调整
    if (response.status === 200) {
        // 如果后端有自定义业务状态码
        if (res.code !== undefined && res.code !== 200) {
             message.error(res.message || "Error");
             return Promise.reject(new Error(res.message || "Error"));
        }
        return res as any as AxiosResponse<any>; // 强制转换为 AxiosResponse，以符合类型定义
    } else {
        message.error("Network Error");
        return Promise.reject(new Error("Network Error"));
    }
  },
  (error: AxiosError) => {
    // 对响应错误做点什么
    console.error("Response Error:", error);
    let msg = "未知错误";
    if (error.response) {
      const status = error.response.status;
      switch (status) {
        case 400:
          msg = "请求错误 (400)";
          break;
        case 401:
          msg = "未授权，请重新登录 (401)";
          // 这里可以做登出逻辑，跳转到登录页等
          // localStorage.removeItem('token');
          // window.location.href = '/login';
          break;
        case 403:
          msg = "拒绝访问 (403)";
          break;
        case 404:
          msg = "请求出错 (404)";
          break;
        case 408:
          msg = "请求超时 (408)";
          break;
        case 500:
          msg = "服务器错误 (500)";
          break;
        case 501:
          msg = "服务未实现 (501)";
          break;
        case 502:
          msg = "网络错误 (502)";
          break;
        case 503:
          msg = "服务不可用 (503)";
          break;
        case 504:
          msg = "网络超时 (504)";
          break;
        case 505:
          msg = "HTTP版本不受支持 (505)";
          break;
        default:
          msg = `连接出错(${status})`;
      }
    } else if (error.message.includes("timeout")) {
        msg = "请求超时，请检查网络";
    } else if (error.message.includes("Network Error")) {
        msg = "网络连接异常，请检查网络";
    }
    
    message.error(msg);
    return Promise.reject(error);
  }
);

// 封装常用的请求方法（可选，方便调用）
const request = {
  get<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return service.get(url, config) as any as Promise<ApiResponse<T>>;
  },
  post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return service.post(url, data, config) as any as Promise<ApiResponse<T>>;
  },
  put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return service.put(url, data, config) as any as Promise<ApiResponse<T>>;
  },
  delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return service.delete(url, config) as any as Promise<ApiResponse<T>>;
  },
};

export default request;
export { service as axiosInstance };
