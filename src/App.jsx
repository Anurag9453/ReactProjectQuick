import { useState } from "react";
import "./App.css";
function App() {
  const [count, setCount] = useState(0);
  console.log("App rendered");
  console.log("App rendered2");
  console.log("App rendered3");
  console.log("App rendered4");
  console.log("App rendered5");
  console.log("App rendered6");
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
