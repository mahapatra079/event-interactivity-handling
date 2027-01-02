import './App.css';
import BasicEvents from './components/BasicEvents.js';
import Counter from './components/Counter.js';
import CounterCustom from './components/CounterCustom.js';

function App() {
  return (
    <div className="App">
      <h1 className="text-center">React Interactivity and Event Handling</h1>
      <BasicEvents />
      <Counter />
      <CounterCustom />
    </div>
  );
}

export default App;
