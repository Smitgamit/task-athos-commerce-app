import React from "react";

const ProductCard = ({ name, price, image, msrp }) => {
  return (
    <div className="product-card">
      <div>
        <img src={image} />
      </div>
      <h3>{name}</h3>
      <div>
        <span>${price}</span>
        {msrp > price && <span className="msrp-text">${msrp}</span>}
      </div>
    </div>
  );
};

export default ProductCard;
