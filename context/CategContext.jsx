import React from 'react'
import { useEffect, useState, createContext } from 'react'

import { categories } from '../temp/categories'
import { getCategories } from '../../api'
import { getConditions } from '../api'

export const CategContext = createContext()

export const CategProvider = ({ children }) => {

    const [conditions, setConditions] = useState([])
    const [categ, setCateg] = useState([])

    useEffect(() => {
        getCategories().then(setCateg)
        getConditions().then(setConditions)
    }, [])

    return (
        <CategContext.Provider value={{ categories: categ, conditions }}>
            {children}
        </CategContext.Provider>
    )
}