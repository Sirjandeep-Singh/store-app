import styles from "./store.module.css";
import Card from "./Card";
import { useOutletContext } from "react-router";


function Store(){
    const {items, cart, setCart} = useOutletContext();
    if(!items) return <p>Loading...</p>
    
    return(
        <div className ={styles.grid}>
            {
                items.map(element => 
                   (<Card flag = {0} item = {element} key = {element.id} cart = {cart} setCart = {setCart}/>)
                )
            }
        </div>
    );
}

export default Store;