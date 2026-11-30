
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();

  return (
    <div style={{ padding: "50px" }}>
      <h1>Product Details Page</h1>
      <p>Product ID: {id}</p>
    </div>
  );
}

export default ProductDetails;
