import {Route, Routes} from 'react-router-dom';
import Home from '../pages/Home';
import ProductDetails from '../components/ProductDetails';
import NotFound from '../pages/NotFound';
import Basket from '../pages/Basket';

function RouteConfig() {
  return (
    <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/products-details/:id' element={<ProductDetails/>} />
        <Route path='/basket' element={<Basket/>} />
        <Route path='*' element={<NotFound/>} />

    </Routes>
  )
}

export default RouteConfig