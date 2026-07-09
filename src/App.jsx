import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

import Home from "@/pages/Home/Home";
import Dashboard from "@/components/dashboard/Dashboard";

import { ResumeProvider } from "@/context/ResumeContext";

function App() {
  return (
    <BrowserRouter>
      <ResumeProvider>
        <div className="min-h-screen bg-slate-950 text-white flex flex-col">

          <Navbar />

          <main className="flex-1">

            <Routes>

              <Route
                path="/"
                element={<Home />}
              />

              <Route
                path="/dashboard"
                element={<Dashboard />}
              />

            </Routes>

          </main>

          <Footer />

        </div>
      </ResumeProvider>
    </BrowserRouter>
  );
}

export default App;