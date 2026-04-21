import { useState } from "react";

const options = [
  {text: 'Dissatisfied (0%)', value: 0},
  {text: 'It was okay (5%)', value: 5},
  {text: 'It was good (10%)', value: 10},
  {text: 'Absolutely amazing! (20%)', value: 20},
]

function App() {
  const [bill, setBill] = useState(0);
  const [youLike, setYouLike] = useState(0);
  const [yourFriendLike, setYourFriendLike] = useState(0);
  const tip = (youLike + yourFriendLike) / 2 * bill / 100;

  function handleReset() {
    setBill(0);
    setYouLike(0);
    setYourFriendLike(0);
  }

  return (
    <>
      <div>
        <span>How much was the bill?</span> 
        <input value={bill} onChange={(e) => setBill(+e.target.value)} />
      </div>
      <div>
        <span>How did you like the service?</span>
        <SelectInput value={youLike} onValueChange={setYouLike} options={options} />
      </div>
      <div>
        <span>How did your friend like the service?</span>
        <SelectInput value={yourFriendLike} onValueChange={setYourFriendLike} options={options} />
      </div>
      <h1>You pay ${bill + tip} (${bill} + ${tip} tip)</h1>
      <button onClick={handleReset}>Reset</button>
    </>
  );
}

function SelectInput({value, onValueChange, options}) {
  return (
      <select value={value} onChange={(e) => onValueChange(+e.target.value)}>
        {options.map((option) => (
          <option value={option.value}>{option.text}</option>
        ))}
      </select>
  );
}

export default App;
