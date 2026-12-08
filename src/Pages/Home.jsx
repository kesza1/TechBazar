import React, { useEffect, useState } from 'react'
import { getCategories } from '../../../api'
import { CategoryCard } from '../Components/CategoryCard'


export const Home = () => {
    const [categories, setCategories] = useState(null)

    useEffect(() => {
        getCategories().then((adatok) => {
            console.log("Lekért adatok:", adatok)
            setCategories(adatok)
        })
    }, [])

    return (
        <div className='max-w-7xl  pt-5 mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
{categories && categories.map((kategoria) => (
    <CategoryCard key={kategoria.id} category={kategoria} />
))}
                </div>
            
    
    )
}