import React from 'react'

function Product({ count, setCount }) {
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Add to Cart</button>
    </div>
  )
}

export default Product