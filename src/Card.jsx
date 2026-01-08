import Btn1 from './Btn1'
import Btn2 from './Btn2'


function addToCart(setCart, item){
    setCart(prevCart => {
    const existing = prevCart.find(cartItem => cartItem.item.id === item.id);

    if (existing) {
      return prevCart.map(cartItem =>
        cartItem.item.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );
    }

    return [...prevCart, { item, quantity: 1 }];
  });
}

function decrement(setCart, item){
    setCart(prevCart =>
    prevCart
      .map(cartItem =>
        cartItem.item.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity - 1 }
          : cartItem
      )
      .filter(cartItem => cartItem.quantity > 0)
  );
}

function Card({flag, item, setCart, quantity}){
    return (
        <div className="card">
            {flag === 0 ? (
        <>
          <p>item name : {item.title}</p>
          <p>item price : {item.price}</p>
          <p>item description : {item.description}</p>

          <Btn1 onClick={() => addToCart(setCart, item)} />
        </>
      ) : (
        <>
          <p>item name : {item.title}</p>
          <p>item price : {item.price}</p>
          <p>quantity : {quantity}</p>

          <Btn2
            increment={() => addToCart(setCart, item)}
            decrement={() => decrement(setCart, item)}
          />
        </>
      )}
        </div>
    )
        
}

export default Card;