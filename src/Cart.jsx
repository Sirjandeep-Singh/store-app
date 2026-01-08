import styles from "./store.module.css";
import Card from "./Card";
import { useOutletContext } from "react-router";

function Cart(){
    const {cart, setCart} = useOutletContext();
    if(cart.length === 0) return <p>Nothing Here.</p>
    let total = cart.reduce((sum, cartItem) => {
        return sum + (cartItem.item.price * cartItem.quantity);
    }, 0);
    return(
        <>
        <div className ={styles.grid}>
            {
                cart.map(element => 
                   (<Card flag = {1} item = {element.item} key = {element.item.id} cart = {cart} setCart = {setCart} quantity = {element.quantity}/>)
                )
            }
        </div>
        <hr />
        <div>Bill Total : {total.toFixed(2)}</div>
        </>
    );
}

export default Cart;