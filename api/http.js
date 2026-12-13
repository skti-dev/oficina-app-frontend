import { auth } from "../libs/firebase";
import { BACKEND_ENDPOINT_DEV, BACKEND_ENDPOINT_PROD } from "@env";

export async function apiCall(endpoint, method = "GET", data = null) {
  try {
    const token = await auth.currentUser?.getIdToken();
    const headers = {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };

    const ENDPOINT =
      process.env.NODE_ENV === "development"
        ? BACKEND_ENDPOINT_DEV
        : BACKEND_ENDPOINT_PROD;

    const isFormData = data instanceof FormData;

    const finalHeaders = {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...headers,
    };

    const response = await fetch(`${ENDPOINT}${endpoint}`, {
      method,
      headers: finalHeaders,
      ...(data && { body: !isFormData ? JSON.stringify(data) : data }),
    });

    const json = await response.json();

    if (!response.ok) {
      throw new Error(json.detail || "Erro na requisição");
    }

    return json;
  } catch (err) {
    console.error("Erro na apiCall:", err.message);
    throw err;
  }
}
