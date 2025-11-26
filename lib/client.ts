import axios from "axios";

const client = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
});

client.interceptors.response.use(
  (res) => res,
  (error) => {
    console.error("API Error:", error);

    if (error.response) {
      if (typeof window !== "undefined") {
        window.location.href = "/error";
      }
    }
    else if (error.request) {
      if (typeof window !== "undefined") {
        window.location.href = "/error";
      }
    }

    return Promise.reject(error);
  }
);

export default client;
