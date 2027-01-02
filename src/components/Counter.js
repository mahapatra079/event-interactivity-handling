import { useState } from "react"
import CounterButton from "./CounterButton"
 
function Counter() {

   // state to store the current count
   const [count, setCount] = useState(0);

   // Event handler to increment the count
    const handleIncrement = () => {
        setCount(prevCount => prevCount + 1); 
    };
    
    // Event handler to decrement the count
    const handleDecrement = () => {
        setCount(prevCount => prevCount - 1);
    };

    // Event handler to reset the count
    const handleReset = () => {
        setCount(0);
    };

  return (
    <div style={{border:"1px solid black",}}>
        <h2 className="text-center" style={{marginBottom:"20px"}}>Interactive Counter application</h2>
        
        <div style={{display:"flex", flexDirection:"row", alignItems:"center", justifyContent:"center"}}> 
            
            <CounterButton onButtonClick={handleIncrement} color="green">
                Increment Counter
            </CounterButton>
            
            <CounterButton onButtonClick={handleDecrement} color="red">
                Decrement Counter
            </CounterButton>
            
            <CounterButton onButtonClick={handleReset} color="blue">
                Reset Counter
            </CounterButton>
            
            <CounterButton onButtonClick={() => setCount(100)} color="orange">
                Set Counter to 100
            </CounterButton>
            
             <CounterButton onButtonClick={() => setCount(prevCount => prevCount * 2)} color="purple">
                Double Counter
            </CounterButton>
            
        </div> 
        
        <p style={{fontSize: "1.2rem", fontWeight: "bold",textAlign:"center"}}>
            Count :{ count}
        </p>
        
    </div>
  )
}

export default Counter;


// On each click; react updates the state using old value and re-renders the component to reflect the new count value.
// Its Return an array. 
// [current value, setter function] ---> current value is the current state value and setter function is used to update the state value.