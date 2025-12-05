import React from 'react'

const Counter = () => {
    const [count,setCount]=React.useState(5);
    React.useEffect(() => {
    console.log("Updated Count =", count);
  }, [count]);
  return (
    <div>
      <h1>Counter Component</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 5)}>Increment</button>
    </div>
  )
}

export default Counter
