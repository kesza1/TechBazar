import { collection, getDocs, serverTimestamp } from "firebase/firestore"
import { db } from "./src/firebase"

export const getConditions = async()=>{
try {
    const result = await getDocs(collection(db,"conditions"))
    if(!result.empty){
        const conditionList=result.docs.map(doc=>({id:doc.id, ...doc.data()}))
        return conditionList
    }
} catch ( error)  {
    console.log(error.code);
    console.log(error.message);
    
}
}

export const saveUser=async(user)=>{
    const userRef=doc(db,"users", user.uid)
    const userDoc=await getDoc(userRef)
    if(!userDoc.exists()){
        await setDoc(doc(db, "users", user.uid), {
  name: user.displayName,
  email: user.email,
  role: "user",
  createdAt:serverTimestamp()
});

    }
    }

export const addProduct= async(product)=>{
    try {
        const docRef = await addDoc(collection(db, "products"))
    } catch (error) {

    }
}