import React from 'react'

export const ProductList = ({ cart, setCart }) => {
    const addItem = (price) => {
        //Spread operator to add new price to cart array
        setCart([...cart, price ]);
    }
  return (
    <div>
        <button onClick={() =>addItem(100)}>Add Item of price $100</button>
        <button onClick={() =>addItem(200)}>Add Item of price $200</button>
    </div>
  )
}
