import { useEffect, useState } from "react";
import logo from "./logo.svg";
import "./App.css";
import ValidatedInput from "./ValidatedInput";
import ValidatedSelect from "./ValidatedSelect";
// import { set } from "../server/app";
// import { set } from "../server/app";

function App() {
  const [message, setMessage] = useState("");
  const [creditCard, setCreditCard] = useState("");
  const [apiVersion, setApiVersion] = useState("v1");
  const [apiResCode, setApiResCode] = useState(200);

  async function submitCC() {
    console.log("Fetching message with credit card:", creditCard);
    const result = await fetch(`/api/${apiVersion}/cc/validate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ creditCard })
    });
    const json = await result.json();
    setApiResCode(result.status);
    setMessage(json.message);
  }

  const cleanInput = (val) => {
    // Remove non-numeric characters
    val = val.replace(/\D/g, "");
    setCreditCard(val);
  }

  const validateCC = (val) => /^\d{13,16}$/.test(val);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Credit Card Validator</h1>
      </header>
      <h2 className={`api_message status-${apiResCode}`}>API Response: {message}</h2>
      <div className="input-section">
        <ValidatedSelect
            name="version"
            label="API Version"
            value={apiVersion}
            onChange={setApiVersion}
            options={[
              { value: "v1", label: "v1" },
              { value: "v2", label: "v2" },
            ]}
          />
        <ValidatedInput
          name="creditCard"
          label="Credit Card Number"
          value={creditCard}
          onChange={cleanInput}
          validator={validateCC}
          errorMessage="Invalid Credit Card Number"
          onSubmit={submitCC}
          required
        />
      </div>
    </div>
  );
}

export default App;
