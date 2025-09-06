import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';

export const client1 = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_USER_URL}/${process.env.NEXT_PUBLIC_API_PREFIX}`,
  withCredentials: true,
});

export const client2 = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_POST_URL}/${process.env.NEXT_PUBLIC_API_PREFIX}`,
  withCredentials: true,
});

function setupInterceptors(instance: typeof client1) {
  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      config.headers = config.headers ?? {};

      if (typeof window !== 'undefined') {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
      return config;
    },
    (error: AxiosError) => Promise.reject(error),
  );

  instance.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error: AxiosError) => {
      if (error.response?.status === 401) {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
      }
      return Promise.reject(error);
    },
  );
}

setupInterceptors(client1);
setupInterceptors(client2);
