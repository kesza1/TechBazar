import axios from "axios"
import imageCompression from "browser-image-compression"
import { convertToBase64 } from "./convertToBase64"

const API_URL = "https://techbazarback-git-main-goat-6e89.vercel.app/"

export const uploadImage = async (file) => {
    try {
    
        const compressed = await imageCompression(file, { maxSizeMB: 1, maxWidthOrHeight: 800, useWebWorker: true })
        const base64 = await convertToBase64(compressed)
        const resp = await axios.post(API_URL + "uploadImage", { image: base64 })
        return resp.data  
    } catch (error) {
        console.log("Upload failed:", error)
        return null
    }
}
export const deleteImage = async (public_id) => {
    try {
        const resp = await axios.post(API_URL + "deleteImage", { public_id })
        return resp.data
    } catch (error) {
        console.log("A kép törlése nem sikerült:", error)
        return { serverMsg: "Kép törlése sikertelen" }
    }
}