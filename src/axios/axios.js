import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: `${import.meta.env.VITE_BASE_GITHUB_API_URL}${import.meta.env.VITE_GITHUB_API_SEARCH_QUERY}`,
})