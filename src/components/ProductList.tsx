import { useEffect } from "react"
import { useAppDispatch, useAppSelector } from "../hooks/useStore";
import { getAllProducts } from "../redux/slices/productSlice";
import ProductCard from "./ProductCard";
import { useSearchParams } from "react-router";



function ProductList() {

    const dispatch = useAppDispatch();
    const {products} = useAppSelector((state)=> state.product);
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q")?.toLowerCase() || ""

    useEffect(()=>{
        dispatch(getAllProducts())

    },[dispatch])

    const filtered = query
    ? products.filter((p) =>
        p.title.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      )
    : products;

  return (
    <div className="product-list">
      {filtered.length > 0
        ? filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        : <p>Sonuç bulunamadı</p>
      }
    </div>
  );
}

export default ProductList