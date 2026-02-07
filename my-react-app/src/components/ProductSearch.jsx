import React, { useState, useMemo } from 'react';

const ProductSearch = () => {
  const [search, setSearch] = useState("");

  const products = [
    "Laptop",
    "Mobile",
    "Clothes",
    "Shoes",
    "Headphones",
    "T-shirts",
    "Tablets",
    "Watches",
    "I phone",
  ];

  const filteredProducts = useMemo(() => {
    console.log("Filtering Products...");
    return products.filter((item) =>
      item.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]); // run again only when search changes

  return (
    <div>
      <h2>Products Search</h2>

      <input
        type="text"
        placeholder="search products"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h3>Result:</h3>
      <ul>
        {filteredProducts.map((p, index) => (
          <li key={index}>{p}</li>
        ))}
      </ul>
    </div>
  );
};

export default ProductSearch;
