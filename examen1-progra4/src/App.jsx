import { Outlet } from "@tanstack/react-router";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default App;