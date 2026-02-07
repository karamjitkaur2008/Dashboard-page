// import Login from "../PracticeReactForm/Login";
// import Signup from "../PracticeReactForm/SignUp";

// const Pages = () => {
//   return (
//     <div className="page-wrapper">
//       <Login />
//       <Signup />
//     </div>
//   );
// };

// export default Pages;


// // import { useContext } from "react";
// // import { FormContext } from "../../../FormContext/FormContext";
// // import Login from "../PracticeReactForm/Login";
// // import Signup from "../PracticeReactForm/SignUp";
// // import "./Auth.css"

// // const Pages = () => {
// //   const { isLogin, setIsLogin } = useContext(FormContext);

// //   return (
// //     <div className="container">
// //       <h2 className="title">GeeksforGeeks</h2>
// //       <p className="subtitle">Sliding Login & Registration Form</p>

// //       <div className="toggle">
// //         <button
// //           className={isLogin ? "active" : ""}
// //           onClick={() => setIsLogin(true)}
// //         >
// //           Login
// //         </button>

// //         <button
// //           className={!isLogin ? "active" : ""}
// //           onClick={() => setIsLogin(false)}
// //         >
// //           Signup
// //         </button>
// //       </div>

// //       <div className="form-box">
// //         {isLogin ? <Login /> : <Signup />}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Pages;

import React, { useState } from "react";
import Login from "../PracticeReactForm/Login";
import Signup from "../PracticeReactForm/SignUp";

const Pages = () => {
  const [page, setPage] = useState("login");

  return (
    <>
      {page === "login" ? (
        <Login setPage={setPage} />
      ) : (
        <Signup setPage={setPage} />
      )}
    </>
  );
};

export default Pages;



