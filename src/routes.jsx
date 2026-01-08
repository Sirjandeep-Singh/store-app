import Home from "./Home";
import Store from "./Store";
import Cart from "./Cart";
import App from "./App";

const route = [{
    path: '/',
    element: <App/>,
    children:[
        {
            index: true,
            element: <Home/>
        },
        {
            path: "Store",
            element: <Store/>
        },
        {
            path: "Cart",
            element: <Cart/>
        }
    ]
}];

export default route;