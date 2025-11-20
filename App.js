import React from "react";
import Person from "./person";
import Counter from "./counter";

function App() {
  return (
    <div>
      <h1>React Debugging Sample App</h1>
      <Person name="Alice" age={25} profession="Engineer" />
      <Person name="Bob" age={30} profession="Designer" />
      <Counter />
    </div>
  );
}

export default App;

