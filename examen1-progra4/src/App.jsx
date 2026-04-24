import { Outlet } from "@tanstack/react-router";
import Navbar from "./Components/Nabvar";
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