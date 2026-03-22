import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/useStore";
import { useParams } from "react-router"
import { getProductById } from "../redux/slices/productSlice";
import '../css/ProductDetails.css'
import { CiCirclePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";
import { addToBasket } from "../redux/slices/basketSlice";

function ProductDetails() {

    const dispatch = useAppDispatch();
    const {id} = useParams();
    const { selectedProduct } = useAppSelector((state) => state.product);

    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count+1)
    }
    const decrement = () => {
        if (count <= 0) return;
        setCount(count-1)
    }

    useEffect(() => {
      if (id) {
        dispatch(getProductById(id));
      }
    }, [id, dispatch]);

  

  if (!selectedProduct) return <div>Ürün bulunamadı</div>;

  return (
    <div className="product-details">
      <img src={selectedProduct.image} alt={selectedProduct.title} />
      <div className="product-info">
        <h1>{selectedProduct.title}</h1>
        <h2>{selectedProduct.description}</h2>
        <p className="category">{selectedProduct.category}</p>
        <h1 style={{color:'red'}}>${selectedProduct.price}</h1>

        <div className="counter">
          <CiCircleMinus className="counter-icon" onClick={decrement} />
            <span className="counter-value">{count}</span>
          <CiCirclePlus className="counter-icon" onClick={increment} />
        </div>
        <div>
            <button className="sepet" onClick={() => {
              if (count > 0) {
                dispatch(addToBasket({ product: selectedProduct, quantity: count }));
              }
            }}>
              Sepete Ekle
            </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails