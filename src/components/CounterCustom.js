import { useState } from "react"
import CounterButton from "./CounterButton"
 
function CounterCustom() {

   // state to store the current count
   const [count, setCount] = useState(0);
   
    // Method 1: FUnction That accepts different amount 
    const handleChangeBy = (amount) => {
        setCount(prevCount => prevCount + amount); 
    }

    const handleReset = () => {
        setCount(0);
    }

    // Method 2: HighOrder Function Approach
    const createChangeHandler = (amount) => {
        return () => {
            setCount(prevCount => prevCount + amount);
        };
    };

  return (
    <div style={{border:"1px solid black", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center"}}>
        <h2 className="text-center" style={{marginBottom:"20px"}}> Counter Custom</h2>
        
        <> 
            <div>
                <CounterButton onButtonClick={()=> handleChangeBy(-1)} color="lightgreen">
                    -1
                </CounterButton>
            
                <CounterButton onButtonClick={()=> handleChangeBy(-5)} color="lightcoral">
                    -5
                </CounterButton>
                
                <CounterButton onButtonClick={()=> handleChangeBy(-10)} color="lightblue">
                    -10
                </CounterButton> 
            </div> 
            
            <div>
                <CounterButton onButtonClick={()=> handleChangeBy(1)} color="green">
                    +1
                </CounterButton>  
                

                <CounterButton onButtonClick={()=> handleChangeBy(5)} color="coral">
                    +5
                </CounterButton>    
                
                <CounterButton onButtonClick={()=> handleChangeBy(10)} color="blue">
                    +10
                </CounterButton>  
            </div>
            <div>
                <CounterButton onButtonClick={()=> handleReset()} color="lightgray">
                    Reset
                </CounterButton>  
                
                <CounterButton onButtonClick={createChangeHandler(25)} color="purple">
                    + 25(HOF)
                </CounterButton>
            </div>
        </> 
        
        <p style={{fontSize: "1.2rem", fontWeight: "bold",textAlign:"center"}}>
            Count :{ count}
        </p>
        
    </div>
  )
    }

export default CounterCustom;