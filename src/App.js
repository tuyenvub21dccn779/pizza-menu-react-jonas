import { useState } from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <Counter />
    </div>
  );
}

function Counter() {
  const [step, setStep] = useState(1);
  const [count, setCount] = useState(0);
  const [isChange, setIsChange] = useState(false);
  const date = new Date();
  date.setDate(date.getDate() + count);

  function handleStepChange(value) {
    setStep(value);
    setIsChange(true);
  }

  function handleCountChange(value) {
    setCount(value);
    setIsChange(true);
  }

  function handleReset() {
    setCount(0);
    setStep(1);
    setIsChange(false);
  }

  return (
    <>
      <div>
        <input type='range' value={step} min={0} max={10} onChange={(e) => handleStepChange(+e.target.value)} />
        <span>{step}</span>
      </div>
      <div>
        <button onClick={() => handleCountChange(count - step)}>-</button>
        <input type='number' value={count} onChange={(e) => handleCountChange(+e.target.value)}/>
        <button onClick={() => handleCountChange(count + step)}>+</button>
      </div>
      <p>
        <span>
          {count === 0 
            ? "Today is "
            : count > 0
            ? `${count} days from today is `
            : `${-count} days ago was `}
        </span>
        <span>{date.toDateString()}</span>
      </p>
      {isChange && <button onClick={handleReset}>Reset</button>}
    </>
  );
}

export default App;
