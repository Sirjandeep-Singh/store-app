function Btn2({increment, decrement}){
    return <>
    <button className="store" onClick={decrement}>-</button>
    <button className="store" onClick={increment}>+</button>
    </>
}

export default Btn2;