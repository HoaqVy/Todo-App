import api from "./api";

//Login
export const loginUser = async (credential) => {
    const response = await api.post("/auth/login", credential)

    return response.data
}

//Register
export const registerUser = async (userData) => {
    const response = await api.post("/auth/register", userData)

    return response.data
}

//Get current user
export const getMe = async () => {
    const response = await api.get("/auth/me")

    return response.data
}