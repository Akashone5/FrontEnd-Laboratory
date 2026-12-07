import React from 'react';

function HelloWorld() {
  return (
    <h1>Hello World!</h1>
  );
}

function App() {
  const name = "Harsh";
  const age = 20;
  const num1 = 10;
  const num2 = 20;

  return (
    <div className="container">

      <HelloWorld />

      <h2>Welcome to React</h2>

      <h3>Dynamic Expressions in JSX</h3>

      <p>My name is {name}</p>

      <p>My age is {age}</p>

      <p>First Number: {num1}</p>

      <p>Second Number: {num2}</p>

      <p>Addition: {num1 + num2}</p>

      <p>Subtraction: {num2 - num1}</p>

      <p>Multiplication: {num1 * num2}</p>

      <p>Division: {num2 / num1}</p>

      <p>Current Year: {new Date().getFullYear()}</p>

    </div>
  );
}

export default App;