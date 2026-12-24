import cloudinary from "../config/cloudinary.js"

export const uploadImage = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: "todo-app/avatars",
                resource_type: "image"
            },
            (error, result) => {
                if (error) {
                    return reject(error)
                }

                resolve({
                    url: result.secure_url,
                    publicId: result.public_id
                })
            }
        )

        uploadStream.end(fileBuffer)
    })
}