import React from 'react'
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { useNavigate } from 'react-router'
import { auth } from "../firebase"
import { saveUser } from '../../../api'

const provider = new GoogleAuthProvider()

export const Login = () => {
    const navigate = useNavigate()

    const handleLogin = async () => {
        try {
            const result =  await signInWithPopup(auth, provider)
            const success = await saveUser(result.user)
            if (success) navigate('/')
               else console.log("A mentés nem sikerült");
            
        } catch (error) {
            console.log("Bejelentkezési hiba:", error)
        }
    }

    return (
        <div>
            <button onClick={handleLogin} className='btn btn-accent p-4 m-auto'>
                Bejelentkezés Google fiókkal
            </button>
        </div>
    )
}