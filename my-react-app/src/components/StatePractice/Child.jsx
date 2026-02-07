// import React from 'react'
// import GrandChild from './GrandChild'

// const Child = () => {
//   return (
//     <div>
//         <h4>child component</h4>
//       <GrandChild/>
//     </div>
//   )
// }

// export default Child

import React from "react";
import GrandChild from "./GrandChild";

const Child = () => {
  return (
    <div style={{ border: "2px solid blue", padding: "10px" }}>
      <h2>Child Component</h2>

      <GrandChild />
    </div>
  );
};

export default Child;

