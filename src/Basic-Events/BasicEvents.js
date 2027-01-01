

function BasicEvents() {
    const handleClick = () => {
        alert('Button clicked!');
    };

    return (
        <div>
            <h1>Basic Events</h1>
            <button onClick={handleClick}>Click Me</button>
        </div>
    );
}  
 export default BasicEvents;