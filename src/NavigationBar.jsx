import { Link } from 'react-router'
import styles from './navigationBar.module.css'

function NavigationBar({count}){
    return(
        <nav className = {styles.navBar}>
            <Link to = "/" className = {styles.button}>Home</Link>
            <Link to = "/Store" className = {styles.button}>Store</Link>
            <Link to = "/Cart" className = {styles.button}>Cart</Link>
            <div className='count'>Items in cart: {count}</div>
        </nav>
        
        
    );
}

export default NavigationBar;