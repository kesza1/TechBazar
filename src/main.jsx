import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { UserProvider } from '../context/UserContext'
import { CategProvider } from '../context/CategContext'


ReactDOM.createRoot(document.getElementById('root')).render(
    <UserProvider>
        <CategProvider>
            <App />
        </CategProvider>
    </UserProvider>
)