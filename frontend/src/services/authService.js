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

export const changePassword = async (
    currentPassword, newPassword, confirmPassword
) => {
    const response = await api.put("/auth/change-password", {
        currentPassword, newPassword, confirmPassword
    })

    return response.data
}

export const forgotPassword = async (email) => {
    const response = await api.post("/auth/forgot-password", { email })
    return response.data
}

export const verifyOTP = async (email, otp) => {
    const response = await api.post("/auth/verify-otp", {
        email,
        otp,
    });
    return response.data;
};

export const resetPassword = async (email, newPassword, confirmPassword) => {
    const response = await api.post("/auth/reset-password", {
        email,
        newPassword,
        confirmPassword
    })

    return response.data
}

export const updateProfile = async (profileData) => {
    const response = await api.put("/auth/profile", profileData)

    return response.data
}

export const uploadAvatar = async (avatarFile) => {
    const formData = new FormData();

    formData.append("avatar", avatarFile);

    const response = await api.post("/auth/upload-avatar", formData);

    return response.data;
};