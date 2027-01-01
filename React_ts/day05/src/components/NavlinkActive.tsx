// import React, { use } from "react";
// import {
//   BrowserRouter,
//   Link,
//   Route,
//   Routes,
//   useParams,
//   NavLink,
// } from "react-router-dom";

// import About from "./routes/About";
// import Home from "./routes/Home";
// import Contact from "./routes/Contact";

// function User() {
//   const { id } = useParams();
//   return <h1> User {id}</h1>;
// }
// export default function NavlinkActive() {
//   return (
//     <div>
//         <h1 className="text-xl text-center">ex 1 :Build a multi-page App Shell — Home, About, Contact with NavLink active highlighting</h1>
//         <div>
//           <nav className="flex gap-3">
//             <NavLink
//               className={(data) => (data.isActive ? "text-blue-500" : "")}
//               to="/"
//             >
//               Home
//             </NavLink>
//             <br />
//             <NavLink
//               className={(data) => (data.isActive ? "text-blue-500" : "")}
//               to="/about"
//             >
//               About
//             </NavLink>
//             <br />
//             <NavLink
//               className={(data) => (data.isActive ? "text-blue-500" : "")}
//               to="/contact"
//             >
//               Contact
//             </NavLink>
//             <NavLink
//               className={(data) => { if (data.isActive) {
//                 return'text-blue-500'
//               }
//             else if (data.isPending){
//                 return'text-red-500'
//             }
//             }}
//               to="/user/1"
//             >
//               User
//             </NavLink>
//           </nav>

//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/User/:id" element={<User />} />
//           </Routes>
//         </div>
//     </div>
//   );
// }



import { NavLink } from "react-router-dom";

export default function NavlinkActive() {
  return (
    <div>
      <h1 className="text-xl text-center">
        Exercise 1: Multi-page App
      </h1>

      <nav className="flex gap-5">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-blue-500" : ""
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "text-blue-500" : ""
          }
        >
          About
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "text-blue-500" : ""
          }
        >
          Contact
        </NavLink>

        <NavLink
          to="/user/1"
          className={({ isActive }) =>
            isActive ? "text-blue-500" : ""
          }
        >
          User
        </NavLink>
      </nav>
    </div>
  );
}
