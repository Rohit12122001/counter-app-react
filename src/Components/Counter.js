import { useState } from "react";
import "../Components/Counter.css";

function Counter() {

    const [count, setCount] = useState(0);

    function decreaseHandler(){
        setCount(count-1);
    }

    function increaseHandler(){
        setCount(count+1);
    }

    function resetHandler(){
        setCount(0);
    }

  return (
    <div className="counter-wrapper">
      <div className="counter-title">Increment & Decrement </div>
      <div className="counter-controls">
        <button className="decrease-btn" onClick={decreaseHandler}>-</button>
        <div>
            {count}
        </div>
        <button className="increase-btn" onClick={increaseHandler}>+</button>
      </div>
      <button className="reset-btn" onClick={resetHandler}>Reset</button>
    </div>
  );
}

export default Counter;
