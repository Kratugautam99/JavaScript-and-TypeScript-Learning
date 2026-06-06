//  - fetchRequest<T> uses native fetch
//  - axiosRequest<T> uses axios
// Both return typed response bodies and normalize errors.
// Install axios when using axiosRequest: npm i axios

import axios from "axios"; 
import type { AxiosRequestConfig, AxiosError } from "axios";

export type HttpError = {
  message: string;
  status?: number;
  body?: unknown;
};


// 1. fetchRequest
export type FetchRequestFn = <T>(
  url: string,
  options?: RequestInit,
  timeoutMs?: number
) => Promise<T>;

export const fetchRequest: FetchRequestFn = async <T>(
  url: string,
  options: RequestInit = {},
  timeoutMs = 8000
): Promise<T> => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal, ...options });

    const contentType = res.headers.get("content-type") ?? "";
    const body =
      contentType.includes("application/json") ? await res.json() : await res.text();

    if (!res.ok) {
      throw {
        message: `HTTP ${res.status} ${res.statusText}`,
        status: res.status,
        body,
      } as HttpError;
    }

    return body as T;
  } catch (err) {
    if ((err as Error)?.name === "AbortError") {
      throw { message: "Request aborted (timeout)" } as HttpError;
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
};


// 2. axiosRequest
export type AxiosRequestFn = <T = unknown>(
  url: string,
  config?: AxiosRequestConfig
) => Promise<T>;

export const axiosRequest: AxiosRequestFn = async <T = unknown>(
  url: string,
  config: AxiosRequestConfig = {}
): Promise<T> => {
  try {
    const res = await axios.request<T>({ url, ...config });
    return res.data;
  } catch (e) {
    const ae = e as AxiosError;
    throw {
      message: ae.message,
      status: ae.response?.status,
      body: ae.response?.data,
    } as HttpError;
  }
};