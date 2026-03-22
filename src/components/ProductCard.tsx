import { type ProductType } from "../redux/slices/productSlice";
import '../css/Products.css';
import { useNavigate } from "react-router";

interface ProductProps {
  product: ProductType;
}


function ProductCard({ product }: ProductProps) {

    const navigate = useNavigate();

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p className="category">{product.category}</p>
      <p>${product.price}</p>
      <div>
        <button onClick={()=> navigate('/products-details/' + product.id) } className="details-button">Detayına Git</button>
      </div>
    </div>
  );
}

export default ProductCard;