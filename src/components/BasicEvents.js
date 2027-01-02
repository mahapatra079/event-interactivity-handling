

function BasicEvents() {

    const handleClick = () => {
        alert('Button clicked!');
    };

    const handleMouseEnter = () => {
        console.log('Mouse entered the button!');
    }

    const handleMouseLeave = () => {
        console.log('Mouse left the button!');
    }   

    const handleInputChange = (event) => {
        console.log('Input changed:', event.target.value);
    }

    return (
        <div style={{display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",marginBottom:"20px",border:"1px solid black",}}>
           <h2 className="text-center">Basic Events</h2>
           <button onClick={handleClick} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} className="btn btn-primary" style={{marginBottom:"10px"}}>
             Enter and Leave Me
           </button>
            <div>
              <input type="text" onChange={handleInputChange} placeholder="Enter text..." />
           </div>
        </div>
    );
}  
 export default BasicEvents;