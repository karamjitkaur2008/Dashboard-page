// import React, { useContext } from 'react'
// import StudentContext from '../../../StudentContext/StudentContext'
// const GrandChild = () => {
//     const name = useContext(StudentContext);
//   return (
//     <div>
//         <h4>grandchild component</h4>
//         <p>Student name:{name}</p>
      
//     </div>
//   )
// }

// export default GrandChild

import React, { useContext } from "react";
import { StudentContext } from "../../../StudentContext/StudentContext";

const GrandChild = () => {
  const name = useContext(StudentContext);

  return (
    <div style={{ border: "2px solid green", padding: "10px" }}>
      <h2>GrandChild Component</h2>
      <p>Name : {name}</p>
    </div>
  );
};

export default GrandChild;

