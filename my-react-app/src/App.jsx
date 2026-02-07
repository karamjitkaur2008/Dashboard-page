// import { useState, useEffect } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
// import "./App.css";
// import { useDispatch , useSelector } from "react-redux";
// import { increment , decrement } from "./Features/Counter/CounterSlice"
// import axios from "axios";
// // // import Navbar from './components/navbar/Navbar'
// // // import MainCard from './components/MainCard/MainCard'
// // // import Footer from './components/Footer/Footer'
// // // import ProductCard from './components/ProductCard/ProductCard'
// // // import Counter from './components/StatePractice/Counter'
// // // import Toggle from './components/StatePractice/Toggle'
// // // import User from './components/StatePractice/User'
// // // import LocalStorage from './components/StatePractice/LocalStorage'
// // // import ProductSearch from './components/ProductSearch'
// // // import { StudentContext } from '../StudentContext/StudentContext'
// // // import Parent from './components/StatePractice/'
// // import Botton from './components/StatePractice/Botton'

// function App() {
//   const count = useSelector ((state) => state.counter.value)
  
//   const dispatch = useDispatch();

//   return(
//     <div style = {{ textAlign: "center" , marginTop: "60px"}}>
//       <h1>Simple Redux Counter</h1>
//       <h2>Count: {count}</h2>
//       <button onClick = {() => dispatch(increment()) }>Increment</button>
//       <button onClick = {() => dispatch(decrement()) }>Decrement</button>
      

//     </div>
//   )
//   const [count, setCount] = useState(0);
//   const url = "https://dummyjson.com/products";

//   const GetData = async () => {
//     try {
//       const response = await axios.get("https://dummyjson.com/products");

//       console.log("Post Success:", response.data);
//     } catch (err) {
//       console.log("Issue occurred:", err);
//     }
//   };

//   useEffect(() => {
//     GetData();
//   }, []);

  // // // //   const [studentName,setStudentName] = useState("karam")

  // // // // import React from "react";
  // // // // import { StudentContext } from "./studentContext";
  // // // // import Parent from "./components/Parent";

  // // // function App() {
  // // //   const studentName = "Karamjit Kaur";

  // return (
  //   <div>
  //     <h2>axios practice</h2>
  //   </div>
    // // //     <StudentContext.Provider value={studentName}>
    // // //       <Parent age={22} />
    // // //     </StudentContext.Provider>
//   );
// }

// export default App;

// //   return (
// // // //     <>
// // // //      {/* <h1>Welcome to my page</h1> */}
// // // // {/*
// // // //      <Counter/>
// // // //      <Toggle/> */}
// // // //      {/* <User/> */}
// // // //      {/* <LocalStorage/> */}

// // <ProductSearch/>
// // // //      <StudentContext.Provider value={studentName}>
// // // //       <div>
// // // //         <h1>App Component</h1>
// // // //         <Parent/>
// // // //       </div>
// // // //      </StudentContext.Provider>
// // // //     </>
// //   )
// // }

// // export default App;

// // // // // function showMessage(){
// // // // //   alert("Hello from parent")
// // // // // }
// // // // // return <Navbar onButtonClick={showMessage}/>;

// // // // //     {/* <Navbar title = "my website" user = "karamjit"/> */}
// // // // //     {/* <Navbar>
// // // // //       <h2>welcome to my website</h2>
// // // // //       <p>hello world</p>
// // // // //     </Navbar> */}

// // // // {/* <div className='product-list'>
// // // //         <ProductCard
// // // //           name="shoes"
// // // //           description="These shoes are designed with soft cushioning and a strong sole to give maximum comfort throughout the day. They are perfect for daily wear, gym, walking, and casual use"
// // // //           price="1000"
// // // //           image="data:image/jpeg;base64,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"
// // // //           ProductCard />
// // // //         <ProductCard
// // // //           name="watch"
// // // //           description="A smartwatch is a portable device worn on the wrist that supports apps and acts as an extension of your mobile phone in some cases. Depending on the make and model, they have numerous functions that can have a big impact on day to day life"
// // // //           price="12000"
// // // //           image="data:image/jpeg;base64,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"
// // // //           ProductCard />
// // // //         <ProductCard
// // // //           name="laptop"
// // // //           description="A laptop is a portable, all-in-one personal computer with a clamshell design that includes a screen, keyboard, and touchpad, powered by a rechargeable battery. Laptops are designed for personal use and can perform tasks such as web browsing, document creation, and gaming. "
// // // //           price="50000"
// // // //           image="data:image/jpeg;base64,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"
// // // //           ProductCard />
// //       // </div> */}
// // // import React, { useState } from "react";
// // // import LanguageContext from "../LanguageContext/LanguageContext";
// // // import MainPage from "./components/StatePractice/MainPage";

// // // function App() {
// // //   const [language, setLanguage] = useState("English");

// // //   return (
// // //     <LanguageContext.Provider value={{ language, setLanguage }}>
// // //       <MainPage />
// // //     </LanguageContext.Provider>
// // //   );
// // // }

// // // export default App;

// CALLBAK IN REACT

// // import React, { useState, useCallback } from "react";
// // import Button from "./components/StatePractice/Botton";

// // function App() {
// //   const [count, setCount] = useState(0);
// //   const [dark, setDark] = useState(false);

// //   const increment = useCallback(() => {
// //     setCount((prev) => prev + 1);
// //   }, []);

// //   const toggleTheme = useCallback(() => {
// //     setDark((prev) => !prev);
// //   }, []);

// //   const themeStyles = {
// //     backgroundColor: dark ? "#333" : "#eee",
// //     color: dark ? "white" : "black",
// //     padding: "20px",
// //   };

// //   return (
// //     <div style={themeStyles}>
// //       <h2>useCallback Example</h2>
// //       <p>Count: {count}</p>

// //       <Button onClick={increment}>Increase Count</Button>
// //       <Button onClick={toggleTheme}>Toggle Theme</Button>
// //     </div>
// //   );
// // }

// // export default App;

// USEEFFECT

// // import React, { useState, useCallback } from "react";
// // import Button from "./components/StatePractice/Botton";

// // function App() {
// //   const [text, setText] = useState("");

// //   // useCallback → function will not re-create unless needed
// //   const showAlert = useCallback(() => {
// //     alert("Button Clicked!");
// //   }, []);

// //   return (
// //     <div style={{ padding: "20px" }}>
// //       <h2>useCallback Easy Example</h2>

// //       <input
// //         type="text"
// //         placeholder="Type something..."
// //         value={text}
// //         onChange={(e) => setText(e.target.value)}
// //         style={{ padding: "6px", width: "200px" }}
// //       />

// //       <Button handleClick={showAlert} />
// //     </div>
// //   );
// // }

// // export default App;

// // import React, { useState, useCallback } from "react";
// // import Button from "./components/StatePractice/Botton";

// // function App() {
// //   const [countOne, setCountOne] = useState(0);
// //   const [countTwo, setCountTwo] = useState(0);

// //   const increaseOne = useCallback(() => {
// //     setCountOne((prev) => prev + 1);
// //   }, []);

// //   const increaseTwo = useCallback(() => {
// //     setCountTwo((prev) => prev + 1);
// //   }, []);

// //   return (
// //     <div style={{ padding: "20px" }}>
// //       <h2>Counter Example  with use CallBack</h2>

// //       <Button
// //         count={countOne}
// //         onClick={increaseOne}
// //         label="Counter One"
// //       />

// //       <Button
// //         count={countTwo}
// //         onClick={increaseTwo}
// //         label="Counter Two"
// //       />
// //     </div>
// //   );
// // }

// // export default App;

// // import React from "react";
// // import PreviousValue from "./components/StatePractice/PreviousValue";

// // import Counter from "./components/StatePractice/Counter";
// import React from "react";
// // import useFetch from "./components/CustomHook/UseFetch";
// // import Users from "./components/CustomHook/Users";
// // import user2 from "./components/CustomHook/user2";
// import Form from "./components/ReactForm/Form";

// function App() {
//   return (
//     <div>
//       {/* <Users />
//       <user2/> */}
//       <Form/>
//     </div>
//   );
// }

// export default App;

// CONTEXT EXAMPLE

// import React from "react";
// import AuthProvider from "../FormContext/FormContext";
// import Pages from "./components/Pages/Pages";

// function App() {
//   return (
//     <AuthProvider>
//     <Pages/>
//     </AuthProvider>
//   );
// }

// export default App;

// ligin and signup
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./components/PracticeReactForm/Home";
import Profile from "./components/PracticeReactForm/Profile";
import Login from "./components/PracticeReactForm/Login";
import SignUp from "./components/PracticeReactForm/Signup";
import Projects from "./components/PracticeReactForm/Projects";
import Setting from "./components/PracticeReactForm/Setting";
import ProtectedRoute from "./components/PracticeReactForm/ProtectedRoute";
import ProductDetails from "./components/PracticeReactForm/ProductDetails";
import Notification from "./components/PracticeReactForm/Notification";
import DashboardHome from "./components/PracticeReactForm/DashboardHome";

function App() {
  return (
    <Routes>

      {/* 🔹 DEFAULT ROUTE */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* 🔓 PUBLIC ROUTES */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />

      {/* 🔐 PROTECTED ROUTES */}
      <Route element={<ProtectedRoute />}>
        <Route path="/home" element={<Home />}>

          {/* DEFAULT DASHBOARD PAGE */}
          <Route index element={<DashboardHome />} />

          <Route path="profile" element={<Profile />} />

          <Route path="projects" element={<Projects />}>
            <Route path=":id" element={<ProductDetails />} />
          </Route>

          <Route path="notifications" element={<Notification />} />
          <Route path="settings" element={<Setting />} />

        </Route>
      </Route>

      {/* ❌ 404 PAGE */}
      <Route path="*" element={<h2>Page Not Found</h2>} />

    </Routes>
  );
}

export default App;


// import Pages from "./components/PracticeReactForm/Pages";

// function App() {
//   return <Pages />;
// }

// export default App;

// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/RouterPractice/Navbar";
// import Home from "./components/RouterPractice/Home";
// import About from "./components/RouterPractice/About";
// import Skills from "./components/RouterPractice/Skills";
// import Contact from "./components/RouterPractice/Contact";
// import Introduction from "./components/RouterPractice/Introduction";
// import IntroCss from "./components/RouterPractice/IntroCss";
// import JsIntroduction from "./components/RouterPractice/JsIntroduction";
// import ReactIntroduction from "./components/RouterPractice/ReactIntroduction";
// import Projects from "./components/RouterPractice/Projects";
// import Calculator from "./components/RouterPractice/Calculator";
// import PuzzleGame from "./components/RouterPractice/PuzzleGame";

// // import MainLayout from "./components/Layout/MainLayout";

// const App = () => {
//   return (
//     <>
//       <Routes>
//         <Route element={<Navbar />}>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/skills" element={<Skills />}>
//             <Route path="intro" element={<Introduction />} />
//             <Route path="intro2" element={<IntroCss />} />
//             <Route path="intro3" element={<JsIntroduction />} />
//             <Route path="intro4" element={<ReactIntroduction />} />
//           </Route>
//           <Route path="/projects" element={<Projects />}>
//             <Route path="calculator" element={<Calculator />} />
//             <Route path="puzzle" element={<PuzzleGame />} />
//           </Route>

//           <Route path="/contact" element={<Contact />} />
//         </Route>
//       </Routes>
//     </>
//   );
// };

// export default App;

// DYNAMIC ROUTING

// import { Routes, Route } from "react-router-dom";
// import ProductsDetail from "./components/DynamicRoutingPractice/ProductsDetail";
// import Products from "./components/DynamicRoutingPractice/Products";

// const App = () => {
//   return (
//     <>
//       <Products />

//       <Routes>
//         <Route path="/products" element={<Products />} />

//         <Route path="/products/:productId" element={<ProductsDetail />} />
//       </Routes>
//     </>
//   );
// };

// export default App;

// DYNAMIC ROUTING PROFILE PAGE USING NESTED ROUTING

// import { Routes, Route } from "react-router-dom";
// import Home from "./DynamicPages/Home";
// import Profile from "./DynamicPages/Profile";
// import About from "./DynamicPages/About";
// import Skills from "./DynamicPages/Skills";
// import NotFound from "./DynamicPages/NotFound";

// const App = () => {
//   return (
//     <Routes>
//       <Route path="/" element={<Home />} />

//       {/* Dynamic + Nested */}
//       <Route path="/profile/:username" element={<Profile />}>
//         <Route path="about" element={<About />} />
//         <Route path="skills" element={<Skills />} />
//       </Route>

//       <Route path="*" element={<NotFound />} />
//     </Routes>
//   );
// };

// export default App;

// PROTECTED ROUTES PRACTICE

// import { Routes, Route } from "react-router-dom";
// import AuthProvider from "../Context/AuthContext";
// import Home from "./components/Routes/Home";
// import Login from "./components/Routes/Login";
// import Dashboard from "./components/Routes/Dashboard";
// import Profile from "./components/Routes/Profile";
// import ProtectedRoute from "./components/Routes/ProtectedRoute";

// function App() {
//   // const isAuthenticated = false;

//   return (
//     <AuthProvider>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         {/* <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}> */}
//         <Route element={<ProtectedRoute />}>
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="/profile" element={<Profile />} />
//         </Route>
//       </Routes>
//     </AuthProvider>
//   );
// }

// export default App;

// import { useSelector, useDispatch } from "react-redux";
// import { increment, decrement } from "./Features/Counter/CounterSlice"

// function App() {
//   const count = useSelector((state) => state.counter.value);
//   const dispatch = useDispatch();

//   return (
//     <>
//       <h1>Counter: {count}</h1>
//       <button onClick={() => dispatch(increment())}>+</button>
//       <button onClick={() => dispatch(decrement())}>-</button>
//     </>
//   );
// }

// export default App;


// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { increment , decrement } from "./Features/Counter/CounterSlice"

// const App = () => {
//   const count = useSelector((state) => state.counter.value);
//   const dispatch = useDispatch();

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h1>Redux Counter App</h1>
//       <h2>{count}</h2>

//       <button onClick={() => dispatch(increment())}>+</button>
//       <button onClick={() => dispatch(decrement())} style={{ margin: "0 10px" }}>
//         -
//       </button>
//       <button onClick={() => dispatch(reset())}>Reset</button>
//     </div>
//   );
// };

// export default App;


// TODO USING REDUX TOOLKIT
// import { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { addTodo,deleteTodo,toggleTodo,editTodo } from "./Features/todos/todoSlice";
  

// const App = () => {
//   const [text, setText] = useState("");
//   const [editId, setEditId] = useState(null);

//   const todos = useSelector((state) => state.todo.todos);
//   const dispatch = useDispatch();

//   const submitHandler = () => {
//     if (!text.trim()) return;

//     if (editId) {
//       dispatch(editTodo({ id: editId, text }));
//       setEditId(null);
//     } else {
//       dispatch(addTodo(text));
//     }
//     setText("");
//   };

//   const editHandler = (todo) => {
//     setEditId(todo.id);
//     setText(todo.text);
//   };

//   return (
//     <div className="todo-container">
//       <h2>Redux Toolkit Todo</h2>

//       <div className="todo-input">
//         <input
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//           placeholder="Enter todo..."
//         />
//         <button onClick={submitHandler}>
//           {editId ? "Update" : "Add"}
//         </button>
//       </div>

//       <ul className="todo-list">
//         {todos.map((todo) => (
//           <li key={todo.id} className="todo-item">
//             <span
//               className={todo.completed ? "completed" : ""}
//               onClick={() => dispatch(toggleTodo(todo.id))}
//             >
//               {todo.text}
//             </span>

//             <div className="actions">
//               <button onClick={() => editHandler(todo)}>✏️</button>
//               <button onClick={() => dispatch(deleteTodo(todo.id))}>
//                 ❌
//               </button>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default App;

// import { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   addTodo,
//   editTodo,
//   toggleTodo,
//   markAllCompleted,
//   deleteTodo,
//   deleteCompleted,
//   toggleTheme,
// } from "./Features/todos/todoSlice";

// const App = () => {
//   const { todos, theme } = useSelector((state) => state.todo);
//   const dispatch = useDispatch();

//   const [text, setText] = useState("");
//   const [category, setCategory] = useState("Work");
//   const [dueDate, setDueDate] = useState("");
//   const [editId, setEditId] = useState(null);
//   const [search, setSearch] = useState("");
//   const [error, setError] = useState("");

//   const submitHandler = () => {
//     if (!text.trim()) {
//       setError("Todo cannot be empty");
//       return;
//     }

//     if (editId) {
//       dispatch(editTodo({ id: editId, text }));
//       setEditId(null);
//     } else {
//       dispatch(addTodo({ text, category, dueDate }));
//     }

//     setText("");
//     setDueDate("");
//     setError("");
//   };

//   const filteredTodos = todos.filter((todo) =>
//     todo.text.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className={`app ${theme}`}>
//       <h2>Todo App</h2>

//       <button onClick={() => dispatch(toggleTheme())}>
//         Toggle Theme
//       </button>

//       <input
//         placeholder="Search todos..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <div className="input-group">
//         <input
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//           placeholder="Enter todo"
//         />

//         <select onChange={(e) => setCategory(e.target.value)}>
//           <option>Work</option>
//           <option>Personal</option>
//           <option>Study</option>
//         </select>

//         <input
//           type="date"
//           value={dueDate}
//           onChange={(e) => setDueDate(e.target.value)}
//         />

//         <button onClick={submitHandler}>
//           {editId ? "Update" : "Add"}
//         </button>
//       </div>

//       {error && <p className="error">{error}</p>}

//       <button onClick={() => dispatch(markAllCompleted())}>
//         Mark All Completed
//       </button>

//       <ul>
//         {filteredTodos.map((todo) => (
//           <li key={todo.id} className={todo.completed ? "done" : ""}>
//             <span onClick={() => dispatch(toggleTodo(todo.id))}>
//               {todo.text} ({todo.category}) {todo.dueDate}
//             </span>

//             <button
//               onClick={() => {
//                 setEditId(todo.id);
//                 setText(todo.text);
//               }}
//             >
//               ✏️
//             </button>

//             <button
//               onClick={() => {
//                 if (window.confirm("Delete this todo?")) {
//                   dispatch(deleteTodo(todo.id));
//                 }
//               }}
//             >
//               ❌
//             </button>
//           </li>
//         ))}
//       </ul>

//       <button onClick={() => dispatch(deleteCompleted())}>
//         Delete Completed
//       </button>
//     </div>
//   );
// };

// export default App;

