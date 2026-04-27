// `https://api.frankfurter.dev/v1/latest?amount=100&from=EUR&to=USD`

import { useEffect, useState } from "react";

export default function App() {
  const [amount, setAmount] = useState(0);
  const [fromCur, setFromCur] = useState("USD");
  const [toCur, setToCur] = useState("EUR");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(function() {
    const controller = new AbortController();

    async function callApiConverter() {
      try {
        setIsLoading(true);
        const res = await fetch(`https://api.frankfurter.dev/v1/latest?amount=${amount}&from=${fromCur}&to=${toCur}`,
          {signal: controller.signal}
        );
        const data = await res.json();
        
        setResult(data.rates[toCur]);
      } catch (err) {
        console.log(err);
      } finally {
        setIsLoading(false);
      }
    } 

    if (amount === 0 || fromCur === '' || toCur === '' || toCur === fromCur) {
      
      return setResult(amount);
    }

    callApiConverter();

    return function () {
      controller.abort();
    };
  }, [amount, fromCur, toCur]);

  return (
    <div>
      <input 
        type="text" 
        value={amount} 
        onChange={(e) => setAmount(Number(e.target.value))} 
        disabled={isLoading}
      />
      <select 
        value={fromCur} 
        onChange={(e) => setFromCur(e.target.value)}
        disabled={isLoading}  
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <select 
        value={toCur} 
        onChange={(e) => setToCur(e.target.value)}
        disabled={isLoading}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <p>{result} {toCur}</p>
    </div>
  );
}
