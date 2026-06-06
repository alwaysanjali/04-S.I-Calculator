import { useState } from "react";
import "./App.css";

function App() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [time, setTime] = useState("");
  const [interest, setInterest] = useState("");
  const [totalAmount, setTotalAmount] = useState("");

  const calculateSI = () => {
    const si = (principal * rate * time) / 100;
    const amount = Number(principal) + Number(si);

    setInterest(si);
    setTotalAmount(amount);
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Simple Interest Calculator</h1>

        <input
          type="number"
          placeholder="Enter Principal Amount"
          value={principal}
          onChange={(e) => setPrincipal(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Rate (%)"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Time (Years)"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <button onClick={calculateSI}>
          Calculate
        </button>

        <div className="result">
          <p>
            <strong>Interest:</strong> ₹{interest}
          </p>

          <p>
            <strong>Total Amount:</strong> ₹{totalAmount}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;