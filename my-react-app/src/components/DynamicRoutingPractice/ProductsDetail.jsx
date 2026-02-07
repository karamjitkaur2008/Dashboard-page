import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const { productId } = useParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Details</h1>
      <p>Product ID: {productId}</p>
      <p>This page shows details for product ID {productId}.</p>
    </div>
  );
};

export default ProductDetails;
