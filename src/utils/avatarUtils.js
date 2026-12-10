import { doc, getDoc, setDoc } from "firebase/firestore"
import { db } from "../firebase"
import { deleteImage } from "./cloudinaryUtils"
import { doc, getDoc, setDoc, deleteDoc } from "firebase/firestore"

export const updateAvatar = async (uid, public_id) => {
    let oldPublicId = null
    try {
        const docRef = doc(db, "avatars", uid)
        const docSnap = await getDoc(docRef)

        if (docSnap.exists()) oldPublicId = docSnap.data().public_id
        await setDoc(docRef, { uid, public_id })
        if (oldPublicId) await deleteImage(oldPublicId)
    } catch (error) {
        console.error("Avatar frissítési hiba:", error)
        throw error
    }
}
export const deleteAvatar = async (uid) => {
    try {
        const docRef = doc(db, "avatars", uid)
        const docSnap = await getDoc(docRef)
        if (!docSnap.exists()) return
        const publicId = docSnap.data().public_id
        await deleteDoc(docRef)
        await deleteImage(publicId)
    } catch (error) {
        console.error("Avatar törlési hiba:", error)
        throw error
    }
}