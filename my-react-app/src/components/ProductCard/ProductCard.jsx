import React from 'react'
import "./ProductCard.css"

const ProductCard = ({ name, price, image, description }) => {
   const handleClick = () => {
    alert("The product is add to card");
  };
  return (
    <div className='card'>
      <img src={image} />

      <h2>{name}</h2>
      <h3>₹{price}</h3>
      <p>{description}</p>
      <button onClick={handleClick}>Add to Cart</button>

    </div>
  )
}

export default ProductCard
