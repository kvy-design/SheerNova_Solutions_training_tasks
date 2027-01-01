import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Step4 from "./Step4"
import Home from "./Home";

export default function StepRoutes() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/onboarding/step-1" element={<Step1 />} />
          <Route path="/onboarding/step-2" element={<Step2 />} />
          <Route path="/onboarding/step-3" element={<Step3 />} />
          <Route path="/onboarding/step-4" element={<Step4 />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
