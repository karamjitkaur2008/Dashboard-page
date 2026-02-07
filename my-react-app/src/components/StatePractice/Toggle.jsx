// import React from 'react'
// import { useState } from 'react'

// const Toggle = () => {
//   const [count, setCount] = useState(0);
//   const [dark, setDark] = useState(false);

//   return (
//     <div
//       style={{
//         backgroundColor: dark ? "black" : "white",
//         color: dark ? "white" : "black",
//         height: "100vh",
//         textAlign: "center",
//         paddingTop: "100px"
//       }}
//     >
//       <h1>{dark ? "Dark Mode" : "Light Mode"}</h1>
//       <h2>Count: {count}</h2>

//       <button onClick={() => setCount(count + 1)}>+</button>
//       <button onClick={() => setCount(count - 1)}>-</button>
//       <button onClick={() => setCount(0)}>Reset</button>

//       <br /><br />

//       <button onClick={() => setDark(!dark)}>
//         Switch to {dark ? "Light" : "Dark"} Mode
//       </button>
//     </div>
//   );
// };

// export default Toggle;
