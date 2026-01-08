import { useState } from 'react'
import { useEffect } from 'react'
import { Outlet } from 'react-router'
import { Link } from 'react-router'
import NavigationBar from './NavigationBar'

function App() {
  const [error, setError] = useState(null);
  const [items, setItems] = useState(null);
  const [cart, setCart] = useState([]);
  useEffect(() => {
    const url = 'https://fakestoreapi.com/products';
    fetch(url)
  .then(response => {
    if(response.status != 200){
      throw new Error(response.statusText);
    }
    return response.json()
  })
  .then(data => {
    console.log(data)
    setItems(data);
  })
  .catch((error) => (setError(error)));
  }, []);

  if(error) return (<p>Error encountered: {error}</p>);

  let count = cart.reduce((total, cartItem) => {
        return total + cartItem.quantity;
    }, 0);

  return (
    <>
      <NavigationBar count = {count}/>
      <Outlet context={{items, setItems, cart, setCart}} />
    </>
  )
}

export default App

/*{id: 1, title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops', price: 109.95, 
description: 'Your perfect pack for everyday use and walks in th…to 15 inches) in the padded sleeve, your everyday', category: "men's clothing", …} */