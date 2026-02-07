// // import { createContext, useState } from "react";

// // export const FormContext = createContext();

// // const FormProvider = ({ children }) => {
// //   const [user, setUser] = useState(null);

// //   const login = (data) => setUser(data);
// //   const logout = () => setUser(null);

// //   return (
// //     <FormContext.Provider value={{ user, login, logout }}>
// //       {children}
// //     </FormContext.Provider>
// //   );
// // };

// // export default FormProvider;


// import { createContext, useState } from "react";

// export const FormContext = createContext();

// const FormProvider = ({ children }) => {
//   const [isLogin, setIsLogin] = useState(true);

//   return (
//     <FormContext.Provider value={{ isLogin, setIsLogin }}>
//       {children}
//     </FormContext.Provider>
//   );
// };

// export default FormProvider;


import { createContext } from "react";

export const FormContext = createContext();




