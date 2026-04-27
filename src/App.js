// `https://api.frankfurter.dev/v1/latest?amount=100&from=EUR&to=USD`

import { useEffect, useState } from "react";

export default function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [result, setResult] = useState(0);

  useEffect(function() {
    const controller = new AbortController();

    async function callApiConverter() {
      try {
        const res = await fetch(`https://api.frankfurter.dev/v1/latest?amount=${amount}&from=${from}&to=${to}`,
          {signal: controller.signal}
        );
        const data = await res.json();
        
        console.log(data);

        setResult(data.rates[to]);
      } catch (err) {
        console.log(err);
      }
    } 

    if (amount === 0 || from === '' || to === '') {
      return;
    }

    callApiConverter();

    return function () {
      controller.abort();
    };
  }, [amount, from, to, setResult]);

  return (
    <div>
      <input type="text" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
      <select value={from} onChange={(e) => setFrom(e.target.value)}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <select value={to} onChange={(e) => setTo(e.target.value)}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <p>{result}</p>
    </div>
  );
}
