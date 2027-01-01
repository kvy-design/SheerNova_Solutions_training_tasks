// import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import NavlinkActive from "./components/NavlinkActive";
// import ProductCatalog from "./components/2. ProductCatalog/ProductCatalog";
// import NestedDashboard from "./components/3. Nested Dashboard/NestedDashboard";
// import DashBoardLayout from "./components/3. Nested Dashboard/DashBoardLayout";
// import Products from "./components/4. Search page/Products";

// import HandleRoutes from "./components/5. protected routes/HandleRoutes";
// import HandleRoutes1 from "./components/7. tab based layout/HandleRoutes";
// import { AuthProvider } from "./components/5. protected routes/context/AuthProvider";
// import SearchPage from "./components/4. Search page/SearchPage";
// import Breadcrumb from "./components/6. breadcrumb/Breadcrumb";

// function App() {
//   return (
//     <BrowserRouter>
//       <AuthProvider>
//         <NavlinkActive />
//         <hr />

//         <ProductCatalog />
//         <hr />

//         <NestedDashboard />
//         <hr />

//         <Routes>
//           <Route path="/filterProducts" element={<SearchPage />} />
//           <HandleRoutes1 />
//         </Routes>
//         <hr />
//         <Breadcrumb />
//         <HandleRoutes />
//       </AuthProvider>
//     </BrowserRouter>
//   );
// }

// export default App;

import React from 'react'
import Breadcrumb from './components/6. breadcrumb/Breadcrumb'

export default function App() {
  return (
    <div>
      <Breadcrumb/>
    </div>
  )
}
