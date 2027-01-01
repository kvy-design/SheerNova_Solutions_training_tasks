import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import BreandCrumb from "./components/breadcrumb/Locations";
import TabLayout from "./components/tab-based layout/TabLayout";
import Header from "./components/404 error/Header";
import DynamicRouting from "./components/dynamic routing/DynamicRouting";
import LazyLoading from "./lazyLoading/LazyLoading";
import SaveForm from "./components/Blocker State/SaveForm";
import SaveRoutes from "./components/Blocker State/SaveRoutes";
import StepRoutes from "./components/step by step navigate/StepRoutes";
import Home from "./components/step by step navigate/Home";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BreandCrumb />
      <TabLayout/>
      <Header />
      <DynamicRouting/>
      <LazyLoading/>
      <SaveRoutes /> 
      <StepRoutes />
    
    </>
  );
}

export default App;
