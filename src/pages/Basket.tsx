import { useAppSelector, useAppDispatch } from '../hooks/useStore';
import { removeFromBasket, decrementQuantity, incrementQuantity } from '../redux/slices/basketSlice';
import { CiCircleMinus, CiCirclePlus } from 'react-icons/ci';
 

function Basket() {
  const { items } = useAppSelector((state) => state.basket);
  const dispatch = useAppDispatch();

  const total = items.reduce((sum: number, item) => sum + item.product.price * item.quantity, 0);

  if (items.length === 0) return <div>Sepet boş</div>;

  return (
  <div>
    {items.map((item) => (
      <div key={item.product.id}>
        <img src={item.product.image} alt={item.product.title} width={80} />
        <h3>{item.product.title}</h3>
        <div className="counter">
          <CiCircleMinus className="counter-icon" onClick={() => dispatch(decrementQuantity(item.product.id))} />
          <span className="counter-value">{item.quantity}</span>
          <CiCirclePlus className="counter-icon" onClick={() => dispatch(incrementQuantity(item.product.id))} />
        </div>
        <p>${(item.product.price * item.quantity).toFixed(2)}</p>
        <button onClick={() => dispatch(removeFromBasket(item.product.id))}>Sil</button>
      </div>
    ))}
    <h2>Toplam: ${total.toFixed(2)}</h2>
  </div>
);
}


export default Basket;