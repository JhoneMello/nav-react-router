
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import Orders from './pages/Orders.jsx';

const AppRoutes = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Products />} />
        <Route path='/orders' element={<Orders/>} />
        
      </Routes>
      
    </>
  )
};

export default AppRoutes;

     
