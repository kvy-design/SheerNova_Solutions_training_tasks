import { useParams } from 'react-router-dom'
import products from './Products'
import React from 'react'

export default function ProductList() {    
        const {id} = useParams();

        const product = products.find((data) => data.id === Number(id))

        if (!product) return <h1>Product not found</h1>
        return (
           <div key={product?.id}>
            <h1 className='text-lg font-bold'>{product?.name}</h1>
            <p>{product?.price}</p>
           </div>
        )
    }

