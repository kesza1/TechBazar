
import { onAuthStateChanged, signOut } from 'firebase/auth'
import React from 'react'
import { updateAvatar, deleteAvatar } from '../src/utils/avatarUtils'
import { updateAvatar } from '../src/utils/avatarUtils'
import { useEffect , useState} from 'react'
import { createContext } from 'react'
import { onAuthStateChanged, signOut, updateProfile } from 'firebase/auth'
import { uploadImage } from '../src/utils/cloudinaryUtils'
import { auth } from '../src/firebase'
import { onAuthStateChanged, signOut, updateProfile, EmailAuthProvider, reauthenticateWithCredential, deleteUser } from 'firebase/auth'
    export const UserContext = createContext()
export const UserProvider = ({children}) => {
  
  const [user, setUser] = useState(null)
    
  useEffect(()=>{
const unsubscribe = onAuthStateChanged(auth, (currentUser)=>setUser(currentUser))
 return ()=>unsubscribe()},[])
  
 const logoutUser = async()=>{
        await signOut(auth)
 }
 const updateUser = async (file) => {
    const uploadResult = await uploadImage(file)
    if (!uploadResult) throw new Error("Sikertelen képfeltöltés")

    await updateProfile(auth.currentUser, { photoURL: uploadResult.url })
    await updateAvatar(auth.currentUser.uid, uploadResult.public_id)
    setUser({ ...auth.currentUser })
}
const deleteAccount = async (password) => {
    const credential = EmailAuthProvider.credential(auth.currentUser.email, password)
    await reauthenticateWithCredential(auth.currentUser, credential)
    await deleteAvatar(auth.currentUser.uid)

    await deleteUser(auth.currentUser)
}

 return (

<UserContext.Provider value={{ user, logoutUser, updateUser, deleteAccount, isLoggedin: !!user }}>
    {children}
    </UserContext.Provider>

  )
}



