import { AxiosAdapter } from "../adapters/http/axios.adapter";

export const api = new AxiosAdapter({
  baseUrl: process.env.EXPO_PUBLIC_API_URL ?? "",
  params: {},
});
