
import { addDoc , collection } from "firebase/firestore";
import { categories } from "./categories";
import { db } from "../src/firebase";

export const uploadCateg = async()=>{

    try {
        for (const category of categories) {
        await addDoc(collection(db, "categories"), category)
        }
    console.log("sikeres feltöltés");
        
    } catch (error) {
        console.log(error);
        
    }
}