import {useState} from 'react'

function CounterButton({ onButtonClick, children, color = "blue" }) {
    const [count, setCount] = useState(0);

    const handleClick = () => {
        setCount(count + 1);
        onButtonClick(count);
    }   
  return (
    <>
        <button
            style={{
                    backgroundColor: color,
                    color: 'white',
                    padding: '10px 20px',
                    fontSize: '16px',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    marginBottom: '10px'
              }}
              
            onClick={handleClick}>
            
            {children}
        </button>
    </>
  )
}

export default CounterButton
