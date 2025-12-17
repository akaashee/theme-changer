import React, { useState } from 'react'


const products = [
    { id: 1, name: "laptop", brand: "Dell", Qnt: 1 },
    { id: 2, name: "laptop", brand: "Hp", Qnt: 1 },
    { id: 3, name: "laptop", brand: "Lnoovo", Qnt: 1 }
]
const Keys = () => {
    const [items, setItem] = useState(products)
    const increment = (id) => {
        const newItem = items.map((item) =>
            item.id === id ? { ...item, Qnt: item.Qnt + 1 } : item
        )
        setItem(newItem)
    }
    const [item, setItems] = useState(products)
    const decrement = (id) => {
        const newItem = items.map((item) =>
            item.id === id && item.Qnt > 0 ? { ...item, Qnt: item.Qnt - 1 } : item
        )
        setItem(newItem)
    }
    return (
        <div>
            {items.map((product) => (
                <div className='bg-green-600 w-190 h-100 flex flex-col justify-center items-center ' key={product.id}>
                    <div className='text-5xl'>{product.name}</div>
                    <br />
                    <div className='text-2xl'>Brand : {product.brand}</div>
                    <br />
                    <div>Qnt : {product.Qnt}</div>
                    <br />
                    <button type='button' className='border-2 m-3 w-8' onClick={() => increment(product.id)}>+</button>
                    <button type='button' className='border-2 m-3 w-8' onClick={() => decrement(product.id)}>-</button>
                </div>
            ))}

        </div>
    )
}

export default Keys
