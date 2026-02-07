// import React from 'react'
// import Child from './Child'
// const Parent = () => {
//   return (
//     <div>
//       <h2>Parent component</h2>
//       <Child/>
//     </div>
//   )
// }

// export default Parent

import React from "react";
import Child from "./Child";

const Parent = ({ age }) => {
  return (
    <div style={{ border: "2px solid black", padding: "10px" }}>
      <h2>Parent Component</h2>
      <p>Age : {age}</p>

      <Child />
    </div>
  );
};

export default Parent;

