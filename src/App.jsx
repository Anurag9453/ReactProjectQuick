import { useState } from "react";
import "./App.css";
function App() {
  const [count, setCount] = useState(0);
  console.log("App rendered");
  return (
    <>
      <h1>Quick React</h1>
      <article>
        <button
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </article>
    </>
  );
}
export default App;
