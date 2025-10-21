import React, { useState } from "react";
import Header from "./components/Header";
import Greeting from "./components/Greeting";
import InputBox from "./components/InputBox";
import "./App.css";

function App() {
  const [name, setName] = useState("");

  return (
    <div className="App">
      <Header />
      <Greeting name={name} />
      <InputBox setName={setName} />
    </div>
  );
}

export default App;
