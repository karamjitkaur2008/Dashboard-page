import React, { useState } from "react";


const Navbar = ({onButtonClick}) => {
  return <button onClick={onButtonClick}>Click child button</button>



  // return (
  //   <div>
  //     {/* <h1>{props.title}</h1>
  //     <p>Welcome, {props.user}</p> */}
  //     {/* <h1>this is navbar</h1> */}
  //     {props.children}
  //   </div>
  // );
};

export default Navbar;



