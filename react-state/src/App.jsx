import { useState } from "react";
import "./App.css";

const App = () => {
  const [isMode, setMode] = useState("light");

  const handleMode = (modeValue) => {
    console.log(modeValue);
    setMode(modeValue);
  };
  return (
    <>
      <div className={isMode}>
        <h1>Hello world!</h1>
      </div>
      <div>
        <button onClick={() => handleMode("dark")}>Dark Mode</button>
        <button onClick={() => handleMode("light")}>Light Mode</button>
      </div>
    </>
  );
};

export default App;
